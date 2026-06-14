export const PRESIDENTS_DATA = [
  {
    id: 'nkrumah',
    name: 'Dr. Kwame Nkrumah',
    role: '1st President of the 1st Republic',
    term: '1960 - 1966',
    bio: 'The first Prime Minister and President of Ghana. A prominent Pan-Africanist who led the country to independence from British colonial rule. He was a founding member of the Organization of African Unity (OAU) and a champion of African liberation.',
    achievements: [
      'Led Ghana to independence in 1957',
      'Constructed the Akosombo Dam to provide hydroelectric power',
      'Built the Tema Harbour and the motorway',
      'Established free basic education'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Kwame_Nkrumah_%28cropped%29.jpg/220px-Kwame_Nkrumah_%28cropped%29.jpg',
    quiz: {
      question: 'Which major infrastructure project was built under Dr. Kwame Nkrumah to generate electricity?',
      options: ['The Bui Dam', 'The Akosombo Dam', 'The Pwalugu Dam'],
      correctAnswer: 'The Akosombo Dam'
    }
  },
  {
    id: 'ankrah',
    name: 'Lt. Gen. Joseph Arthur Ankrah',
    role: 'Military Head of State (NLC)',
    term: '1966 - 1969',
    bio: 'He became the head of state after the military coup that overthrew Kwame Nkrumah. As the chairman of the National Liberation Council (NLC), his administration focused on stabilizing the economy and repairing international relations.',
    achievements: [
      'Stabilized the post-coup economy',
      'Restored relations with Western countries',
      'Paved the way for the return to civilian rule'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Joseph_Arthur_Ankrah.jpg/220px-Joseph_Arthur_Ankrah.jpg',
    quiz: {
      question: 'Which military council did Ankrah chair after the overthrow of Nkrumah?',
      options: ['The AFRC', 'The PNDC', 'The NLC'],
      correctAnswer: 'The NLC'
    }
  },
  {
    id: 'afrifa',
    name: 'Brig. Akwasi Afrifa',
    role: 'Military Head of State (NLC)',
    term: '1969 - 1970',
    bio: 'One of the principal authors of the 1966 coup. He took over from Ankrah as chairman of the NLC and successfully managed the transition of Ghana back to civilian rule for the Second Republic.',
    achievements: [
      'Oversaw the drafting of the 1969 Constitution',
      'Handed over power to a democratically elected government'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Akwasi_Afrifa.jpg/220px-Akwasi_Afrifa.jpg',
    quiz: {
      question: 'What was Afrifa\'s main achievement as Head of State?',
      options: ['Winning a war', 'Handing over power to a civilian government', 'Building the Tema Harbour'],
      correctAnswer: 'Handing over power to a civilian government'
    }
  },
  {
    id: 'akufo-addo-sr',
    name: 'Edward Akufo-Addo',
    role: 'Ceremonial President of the 2nd Republic',
    term: '1970 - 1972',
    bio: 'One of the "Big Six" leaders of the UGCC who fought for Ghana\'s independence. During the Second Republic, he served as a ceremonial President while Dr. Kofi Abrefa Busia served as the Prime Minister and head of government.',
    achievements: [
      'Served as Chief Justice (1966-1970)',
      'Played a key role in drafting the 1969 Constitution',
      'Member of the famed "Big Six"'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Edward_Akufo-Addo.jpg/220px-Edward_Akufo-Addo.jpg',
    quiz: {
      question: 'Edward Akufo-Addo was famously part of which historic group?',
      options: ['The Big Six', 'The NLC', 'The Ashanti Royalty'],
      correctAnswer: 'The Big Six'
    }
  },
  {
    id: 'acheampong',
    name: 'Gen. Ignatius Kutu Acheampong',
    role: 'Military Head of State (NRC/SMC)',
    term: '1972 - 1978',
    bio: 'Led the bloodless coup that overthrew the democratically elected government of the Second Republic. His regime is remembered for the "Operation Feed Yourself" agricultural program.',
    achievements: [
      'Launched the successful "Operation Feed Yourself" agricultural initiative',
      'Changed Ghana from right-hand to left-hand driving',
      'Introduced the metric system'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Ignatius_Kutu_Acheampong.jpg/220px-Ignatius_Kutu_Acheampong.jpg',
    quiz: {
      question: 'Which famous agricultural policy did Acheampong introduce?',
      options: ['Operation Grow More', 'Operation Feed Yourself', 'Planting for Food and Jobs'],
      correctAnswer: 'Operation Feed Yourself'
    }
  },
  {
    id: 'akuffo',
    name: 'Lt. Gen. Fred Akuffo',
    role: 'Military Head of State (SMC II)',
    term: '1978 - 1979',
    bio: 'He led a palace coup to remove Acheampong from power, promising to return the country to civilian rule. His brief tenure was cut short by the June 4th uprising led by Jerry John Rawlings.',
    achievements: [
      'Lifted the ban on political parties',
      'Began preparations for democratic elections'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/1a/Fred_Akuffo.jpg/220px-Fred_Akuffo.jpg',
    quiz: {
      question: 'Whose uprising cut short Fred Akuffo\'s tenure in 1979?',
      options: ['Kwame Nkrumah', 'Jerry John Rawlings', 'Akwasi Afrifa'],
      correctAnswer: 'Jerry John Rawlings'
    }
  },
  {
    id: 'limann',
    name: 'Dr. Hilla Limann',
    role: 'President of the 3rd Republic',
    term: '1979 - 1981',
    bio: 'A diplomat and scholar who became the only President of the brief Third Republic. His administration faced severe economic challenges and was overthrown in a coup after just 27 months in office.',
    achievements: [
      'Restored constitutional rule briefly after years of military dictatorships',
      'Attempted to stabilize a heavily inflated economy'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e0/Dr_Hilla_Limann.jpg/220px-Dr_Hilla_Limann.jpg',
    quiz: {
      question: 'Dr. Hilla Limann was the only President of which Republic?',
      options: ['The First Republic', 'The Second Republic', 'The Third Republic'],
      correctAnswer: 'The Third Republic'
    }
  },
  {
    id: 'rawlings',
    name: 'Flt. Lt. Jerry John Rawlings',
    role: 'Military Head (AFRC/PNDC) & 1st President of the 4th Republic',
    term: '1981 - 2001',
    bio: 'He led two military coups before eventually resigning from the military to found the National Democratic Congress (NDC). He won democratic elections in 1992 and 1996, effectively ushering in the stable Fourth Republic.',
    achievements: [
      'Transitioned Ghana into the stable Fourth Republic',
      'Expanded rural electrification significantly',
      'Established the University for Development Studies (UDS)'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Jerry_Rawlings_1994.jpg/220px-Jerry_Rawlings_1994.jpg',
    quiz: {
      question: 'Which political party did Jerry John Rawlings found?',
      options: ['New Patriotic Party (NPP)', 'Convention People\'s Party (CPP)', 'National Democratic Congress (NDC)'],
      correctAnswer: 'National Democratic Congress (NDC)'
    }
  },
  {
    id: 'kufuor',
    name: 'John Agyekum Kufuor',
    role: '2nd President of the 4th Republic',
    term: '2001 - 2009',
    bio: 'His election marked the first peaceful democratic transition of power in Ghana\'s history. His tenure was noted for significant economic growth, the discovery of commercial quantities of oil, and major social interventions.',
    achievements: [
      'Introduced the National Health Insurance Scheme (NHIS)',
      'Introduced the Livelihood Empowerment Against Poverty (LEAP) program',
      'Overseen the discovery of oil in commercial quantities in 2007'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/John_Agyekum_Kufuor_2007.jpg/220px-John_Agyekum_Kufuor_2007.jpg',
    quiz: {
      question: 'Which major healthcare policy was introduced during Kufuor\'s presidency?',
      options: ['Free SHS', 'The National Health Insurance Scheme (NHIS)', 'Operation Feed Yourself'],
      correctAnswer: 'The National Health Insurance Scheme (NHIS)'
    }
  },
  {
    id: 'mills',
    name: 'Prof. John Evans Atta Mills',
    role: '3rd President of the 4th Republic',
    term: '2009 - 2012',
    bio: 'A former law professor and Vice President known affectionately as "Asomdweehene" (King of Peace). His administration focused on expanding infrastructure and the economy. He sadly passed away while in office in 2012.',
    achievements: [
      'Oversaw the commencement of oil production in Ghana',
      'Achieved a record economic growth rate of 14% in 2011',
      'Expanded educational infrastructure and eliminated many "schools under trees"'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/John_Atta_Mills.jpg/220px-John_Atta_Mills.jpg',
    quiz: {
      question: 'What affectionate title was often used for President Atta Mills?',
      options: ['Osagyefo', 'Asomdweehene (King of Peace)', 'Gentle Giant'],
      correctAnswer: 'Asomdweehene (King of Peace)'
    }
  },
  {
    id: 'mahama',
    name: 'John Dramani Mahama',
    role: '4th President of the 4th Republic',
    term: '2012 - 2017',
    bio: 'He assumed the presidency following the death of President Mills and subsequently won the 2012 election. His administration invested heavily in massive infrastructure projects across the country.',
    achievements: [
      'Constructed the Kwame Nkrumah Interchange and numerous road networks',
      'Expanded the capacity of the Ridge Hospital and University of Ghana Medical Centre',
      'Built Community Day Senior High Schools'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/John_Dramani_Mahama_2014.jpg/220px-John_Dramani_Mahama_2014.jpg',
    quiz: {
      question: 'Mahama\'s administration is most heavily associated with massive investments in what sector?',
      options: ['Infrastructure and public works', 'Agriculture', 'Military expansion'],
      correctAnswer: 'Infrastructure and public works'
    }
  },
  {
    id: 'akufo-addo',
    name: 'Nana Addo Dankwa Akufo-Addo',
    role: '5th President of the 4th Republic',
    term: '2017 - Present',
    bio: 'A seasoned human rights lawyer and politician. His administration has focused on educational reform, industrialization, and digitization of the Ghanaian economy.',
    achievements: [
      'Implemented the Free Senior High School (Free SHS) policy',
      'Launched the "One District, One Factory" (1D1F) industrialization initiative',
      'Spearheaded the "Year of Return" tourism campaign in 2019'
    ],
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Nana_Akufo-Addo_2018.jpg/220px-Nana_Akufo-Addo_2018.jpg',
    quiz: {
      question: 'Which landmark education policy did Akufo-Addo implement in 2017?',
      options: ['Free University Education', 'Free Senior High School (Free SHS)', 'The Capitation Grant'],
      correctAnswer: 'Free Senior High School (Free SHS)'
    }
  }
];
