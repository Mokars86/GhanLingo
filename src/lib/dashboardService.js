import { supabase } from './supabase';

/**
 * Fetches the dashboard data for the currently logged in user, or a fallback guest.
 * 
 * @returns {Promise<Object>} The combined dashboard data
 */
export const fetchDashboardData = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();

    // Guest short-circuit: don't hit the DB at all
    if (!session?.user) {
      return {
        isGuest: true,
        profile: { full_name: 'Guest', avatar_url: '', streak_count: 0 },
        progress: { lingo_completion_percentage: 0, history_completion_percentage: 0, civics_completion_percentage: 0, total_xp: 0, current_level: 1 },
        daily: { lesson_title: 'Explore GhanaLingo', lesson_subtitle: 'Sign up to track progress & earn XP', proverb_text: '', proverb_meaning: '' }
      };
    }

    const profileId = session.user.id;
    const authUser = session.user;

    // 1. Fetch User Profile
    let { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, full_name, avatar_url, streak_count')
      .eq('id', profileId)
      .single();

    // If profile doesn't exist but auth user does, create the profile automatically
    if (profileError && profileError.code === 'PGRST116' && authUser) {
      const newProfile = {
        id: authUser.id,
        user_id: authUser.id,
        full_name: authUser.user_metadata?.full_name || 'New User',
        avatar_url: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=250',
        streak_count: 0
      };
      await supabase.from('profiles').insert([newProfile]);
      profile = newProfile;
      profileError = null;

      // Initialize progress
      await supabase.from('user_progress').insert([{ 
        profile_id: authUser.id, 
        lingo_completion_percentage: 0,
        history_completion_percentage: 0,
        civics_completion_percentage: 0,
        total_xp: 0,
        current_level: 1
      }]);
    } else if (profileError) {
      throw profileError;
    }

    // 2. Fetch User Progress
    let { data: progress, error: progressError } = await supabase
      .from('user_progress')
      .select('*')
      .eq('profile_id', profileId)
      .limit(1)
      .maybeSingle();

    if (progressError) {
        throw progressError;
    }

    // 3. Fetch Today's Daily Content
    const { data: dailyContent, error: dailyError } = await supabase
      .from('daily_content')
      .select('*')
      .order('content_date', { ascending: false })
      .limit(1)
      .single();

    if (dailyError && dailyError.code !== 'PGRST116') throw dailyError;

    return {
      isGuest: false,
      profile: profile || { full_name: 'New User', avatar_url: '', streak_count: 0 },
      progress: progress || { lingo_completion_percentage: 0, history_completion_percentage: 0, civics_completion_percentage: 0, total_xp: 0, current_level: 1 },
      daily: dailyContent || {
        lesson_title: "Welcome to GhanaLingo",
        lesson_subtitle: "Start your first lesson",
      }
    };
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    // Clean error fallback — no mock numbers
    return {
      isGuest: false,
      profile: { full_name: 'User', avatar_url: '', streak_count: 0 },
      progress: { lingo_completion_percentage: 0, history_completion_percentage: 0, civics_completion_percentage: 0, total_xp: 0, current_level: 1 },
      daily: { lesson_title: "Could not load", lesson_subtitle: "Check your connection" }
    };
  }
};

/**
 * Uploads a new avatar image to the Supabase storage bucket and updates the profile.
 * 
 * @param {File} file - The image file object
 * @returns {Promise<string>} The new public URL of the uploaded image
 */
export const uploadAvatar = async (file) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const profileId = session?.user ? session.user.id : '11111111-1111-1111-1111-111111111111';

    const fileExt = file.name.split('.').pop();
    const fileName = `${profileId}-${Math.random()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    // Upload the file to the "GhanLingo" bucket
    const { error: uploadError } = await supabase.storage
      .from('GhanLingo')
      .upload(filePath, file, { upsert: true });

    if (uploadError) throw uploadError;

    // Get the public URL
    const { data } = supabase.storage
      .from('GhanLingo')
      .getPublicUrl(filePath);

    const publicUrl = data.publicUrl;

    // Update the profile table with the new URL
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ avatar_url: publicUrl })
      .eq('id', profileId);

    if (updateError) throw updateError;

    return publicUrl;
  } catch (error) {
    console.error('Error uploading avatar:', error);
    throw error;
  }
};

/**
 * Updates the user's Lingo Hub progress in the database.
 * 
 * @param {number} xpGained - The amount of XP earned
 * @param {number} completionGained - The percentage increase in completion
 * @returns {Promise<boolean>} Success status
 */
export const updateUserProgress = async (xpGained = 0, completionGained = 0) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const profileId = session?.user ? session.user.id : '11111111-1111-1111-1111-111111111111';

    // 1. Fetch current progress safely
    const { data: progress, error: fetchError } = await supabase
      .from('user_progress')
      .select('*')
      .eq('profile_id', profileId)
      .limit(1)
      .maybeSingle();

    if (fetchError) {
      alert("Database Fetch Error: " + fetchError.message);
      return false;
    }

    // 2. If progress row doesn't exist, INSERT it instead of updating
    if (!progress) {
      const { error: insertError } = await supabase
        .from('user_progress')
        .insert([{
          profile_id: profileId,
          total_xp: xpGained,
          lingo_completion_percentage: completionGained > 100 ? 100 : completionGained
        }]);

      if (insertError) {
        alert("Database Insert Error: " + insertError.message);
        return false;
      }
      return true;
    }

    // 3. Row exists, calculate new values
    const newXp = (progress.total_xp || 0) + xpGained;
    let newCompletion = (progress.lingo_completion_percentage || 0) + completionGained;
    if (newCompletion > 100) newCompletion = 100;

    // 3. Update database with .select() to catch silent RLS failures
    const { data: updatedRows, error: updateError } = await supabase
      .from('user_progress')
      .update({ 
        total_xp: newXp,
        lingo_completion_percentage: newCompletion
      })
      .eq('profile_id', profileId)
      .select();

    if (updateError) {
      alert("Database Error: " + updateError.message);
      throw updateError;
    }

    if (!updatedRows || updatedRows.length === 0) {
      alert("Save failed! Supabase blocked the update because Row Level Security (RLS) is still enabled. Please run the SQL script.");
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error updating progress:", error);
    return false;
  }
};
