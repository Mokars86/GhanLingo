import React, { useState, useEffect } from 'react';
import { Download, Trash2, HardDrive, WifiOff, Wifi, Info, Database, CheckCircle, Loader2 } from 'lucide-react';
import { LANGUAGE_MODULES, SUPPORTED_LANGUAGES } from '../../lib/lingoData';

// Real packages derived from actual app data
const buildPackages = () =>
  SUPPORTED_LANGUAGES.map((lang) => {
    const modules = LANGUAGE_MODULES[lang.id] || [];
    const wordCount = modules.reduce((acc, m) => acc + m.words.length, 0);
    // Estimate size: each word ~2KB of data + audio metadata
    const estimatedKB = wordCount * 2 + modules.length * 10;
    return {
      id: lang.id,
      name: `${lang.name} Language Pack`,
      desc: `${lang.region} • ${modules.length} modules • ${wordCount} words`,
      flag: lang.flag,
      sizeKB: estimatedKB,
      modules: modules.length,
    };
  });

const formatSize = (kb) => {
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
};

const formatBytes = (bytes) => {
  if (!bytes) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

export default function DownloadsManager() {
  const [offlineMode, setOfflineMode] = useState(
    () => localStorage.getItem('offlineMode') === 'true'
  );
  const [downloading, setDownloading] = useState(null);
  const [downloaded, setDownloaded] = useState(
    () => JSON.parse(localStorage.getItem('downloadedPacks') || '[]')
  );
  const [storageInfo, setStorageInfo] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const packages = buildPackages();

  // Real device storage via StorageManager API
  useEffect(() => {
    const fetchStorage = async () => {
      if ('storage' in navigator && 'estimate' in navigator.storage) {
        try {
          const estimate = await navigator.storage.estimate();
          setStorageInfo({
            used: estimate.usage || 0,
            quota: estimate.quota || 0,
          });
        } catch (e) {
          setStorageInfo(null);
        }
      }
    };
    fetchStorage();

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleOfflineMode = () => {
    const next = !offlineMode;
    setOfflineMode(next);
    localStorage.setItem('offlineMode', String(next));
  };

  const handleDownload = async (pkg) => {
    if (downloading) return;
    setDownloading(pkg.id);

    // Simulate caching: store the pack's module data in localStorage
    await new Promise((res) => setTimeout(res, 1500));

    const langModules = LANGUAGE_MODULES[pkg.id] || [];
    localStorage.setItem(`pack_${pkg.id}`, JSON.stringify(langModules));

    const next = [...downloaded, pkg.id];
    setDownloaded(next);
    localStorage.setItem('downloadedPacks', JSON.stringify(next));
    setDownloading(null);
  };

  const handleDelete = (pkg) => {
    localStorage.removeItem(`pack_${pkg.id}`);
    const next = downloaded.filter((id) => id !== pkg.id);
    setDownloaded(next);
    localStorage.setItem('downloadedPacks', JSON.stringify(next));
  };

  const totalDownloadedKB = packages
    .filter((p) => downloaded.includes(p.id))
    .reduce((acc, p) => acc + p.sizeKB, 0);

  const usedPercent = storageInfo
    ? Math.min((storageInfo.used / storageInfo.quota) * 100, 100)
    : 0;

  const appPercent = storageInfo
    ? Math.min((totalDownloadedKB * 1024) / storageInfo.quota * 100, 10)
    : 0;

  return (
    <div style={{ paddingBottom: '80px' }}>
      <div className="flex-between mb-lg">
        <div>
          <h2 className="heading-2" style={{ marginBottom: '4px' }}>Offline</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
            {isOnline ? '🟢 Connected' : '🔴 No Internet'}
          </p>
        </div>
      </div>

      {/* 1. Offline Mode Toggle */}
      <div
        className="glass-panel mb-lg"
        style={{
          padding: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: offlineMode
            ? 'linear-gradient(135deg, var(--secondary) 0%, #10b981 100%)'
            : 'var(--card-bg)',
          color: offlineMode ? '#fff' : 'inherit',
          border: offlineMode ? 'none' : '1px solid var(--card-border)',
          transition: 'all 0.3s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {offlineMode ? <WifiOff size={24} color="#fff" /> : <Wifi size={24} color="var(--primary)" />}
          <div>
            <h3 style={{ fontWeight: '600', fontSize: '1.1rem' }}>Offline Mode</h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Use only downloaded content</p>
          </div>
        </div>
        <div
          onClick={toggleOfflineMode}
          style={{
            width: '50px', height: '28px',
            background: offlineMode ? 'rgba(255,255,255,0.3)' : 'var(--card-border)',
            borderRadius: '14px', position: 'relative', cursor: 'pointer', transition: 'all 0.3s',
          }}
        >
          <div style={{
            width: '24px', height: '24px', background: '#fff', borderRadius: '50%',
            position: 'absolute', top: '2px', left: offlineMode ? '24px' : '2px',
            transition: 'all 0.3s', boxShadow: 'var(--shadow-sm)',
          }} />
        </div>
      </div>

      {/* 2. Real Storage Breakdown */}
      <div className="glass-panel mb-lg" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <HardDrive size={20} color="var(--primary)" />
          <h3 style={{ fontWeight: '600' }}>Device Storage</h3>
        </div>

        {storageInfo ? (
          <>
            <div style={{ height: '24px', display: 'flex', borderRadius: '12px', overflow: 'hidden', marginBottom: '12px', background: 'var(--card-border)' }}>
              <div
                style={{ width: `${Math.min(usedPercent - appPercent, 100)}%`, background: 'var(--card-border)', minWidth: usedPercent > 2 ? '4px' : 0 }}
                title="Other apps"
              />
              <div
                style={{ width: `${appPercent}%`, background: 'var(--primary)', minWidth: downloaded.length > 0 ? '4px' : 0 }}
                title={`GhanaLingo (${formatSize(totalDownloadedKB)})`}
              />
              <div style={{ flex: 1, background: 'var(--bg)' }} title="Free space" />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', background: 'var(--card-border)', borderRadius: '50%' }} />
                Other ({formatBytes(storageInfo.used)})
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', color: 'var(--text)' }}>
                <span style={{ width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '50%' }} />
                GhanaLingo ({formatSize(totalDownloadedKB)})
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', background: 'var(--bg)', border: '1px solid var(--card-border)', borderRadius: '50%' }} />
                Free ({formatBytes(storageInfo.quota - storageInfo.used)})
              </div>
            </div>
          </>
        ) : (
          <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', textAlign: 'center', padding: '16px 0' }}>
            Storage info unavailable on this device.
          </p>
        )}
      </div>

      {/* 3. Info Banner */}
      <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '12px', padding: '16px', marginBottom: '24px', display: 'flex', gap: '12px' }}>
        <Info size={24} color="#3b82f6" style={{ flexShrink: 0 }} />
        <div>
          <h4 style={{ fontWeight: '600', color: '#3b82f6', marginBottom: '4px' }}>How Offline Works</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', lineHeight: '1.5' }}>
            Downloading a language pack caches all its vocabulary, modules, and quiz data to your device. You can then learn anytime — no internet needed.
          </p>
        </div>
      </div>

      {/* 4. Real Language Packs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <Database size={20} color="var(--tertiary)" />
        <h3 style={{ fontWeight: '600' }}>Language Packs</h3>
      </div>
      <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: '16px' }}>
        {downloaded.length} of {packages.length} packs downloaded
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {packages.map((pkg) => {
          const isDownloaded = downloaded.includes(pkg.id);
          const isDownloading = downloading === pkg.id;

          return (
            <div key={pkg.id} className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', borderLeft: isDownloaded ? '4px solid var(--secondary)' : '4px solid var(--card-border)' }}>
              <span style={{ fontSize: '2rem', flexShrink: 0 }}>{pkg.flag}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 style={{ fontWeight: '600', fontSize: '0.95rem', color: isDownloaded ? 'var(--secondary)' : 'var(--text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {isDownloaded && <CheckCircle size={14} color="var(--secondary)" />}
                  {pkg.name}
                </h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '2px' }}>{pkg.desc}</p>
                <p style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--primary)', marginTop: '4px' }}>
                  ~{formatSize(pkg.sizeKB)}
                </p>
              </div>

              <button
                onClick={() => isDownloaded ? handleDelete(pkg) : handleDownload(pkg)}
                disabled={isDownloading}
                className="btn hover-scale"
                style={{
                  background: isDownloaded ? 'rgba(232, 26, 42, 0.1)' : 'var(--primary)',
                  color: isDownloaded ? 'var(--tertiary)' : '#fff',
                  padding: '8px 12px',
                  fontSize: '0.85rem',
                  minWidth: '90px',
                  flexShrink: 0,
                  opacity: isDownloading ? 0.7 : 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                {isDownloading ? (
                  <><Loader2 size={14} className="spin" /> Saving…</>
                ) : isDownloaded ? (
                  <><Trash2 size={14} /> Delete</>
                ) : (
                  <><Download size={14} /> Get Pack</>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
