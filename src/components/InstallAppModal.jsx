import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Smartphone, Share, MoreVertical, Download, CheckCircle2 } from 'lucide-react';

export default function InstallAppModal({
  deferredPrompt,
  isInstalled,
  onTriggerNativeInstall,
  onClose
}) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isIOS = /iPad|iPhone|iPod/.test(ua);
  const isLocalHttp =
    typeof window !== 'undefined' &&
    window.location.protocol === 'http:' &&
    !window.location.hostname.includes('localhost') &&
    window.location.hostname !== '127.0.0.1';

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label="Install bookheart on your phone"
    >
      <motion.div
        className="modal-card modal-card--compact"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="modal-header" style={{ marginBottom: 14 }}>
          <div>
            <p className="modal-eyebrow">
              <Smartphone size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
              Free Mobile App (PWA)
            </p>
            <h2 className="modal-title" style={{ fontSize: '1.42rem' }}>
              Install bookheart.
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close install guide"
          >
            <X size={18} />
          </button>
        </div>

        {isInstalled ? (
          <div className="install-success-box">
            <CheckCircle2 size={22} />
            <p><strong>bookheart.</strong> is already installed as an app on this device!</p>
          </div>
        ) : deferredPrompt ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
              Your browser is ready to install <strong>bookheart.</strong> right onto your home screen—full-screen, offline-ready, and completely free.
            </p>
            <button
              type="button"
              className="pill-btn pill-btn--sage"
              onClick={onTriggerNativeInstall}
            >
              <Download size={15} />
              Install App Now
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {isLocalHttp && (
              <div className="install-http-note">
                <strong>Why no automatic popup yet?</strong> Phones only show the native <em>Install app</em> prompt over a secure <strong>https://</strong> URL (not plain <code>http://</code> local Wi-Fi). Deploy this folder free on <strong>Vercel</strong>, <strong>Netlify</strong>, or <strong>GitHub Pages</strong> to enable one-tap installation!
              </div>
            )}

            <div className="install-steps-card">
              <h4>
                {isIOS ? <Share size={14} /> : <MoreVertical size={14} />}
                On {isIOS ? 'iPhone (Safari)' : 'Android (Chrome / Edge)'}
              </h4>
              {isIOS ? (
                <ol>
                  <li>Open your hosted <strong>https://</strong> link in <strong>Safari</strong>.</li>
                  <li>Tap the <strong>Share</strong> icon (square with upward arrow).</li>
                  <li>Tap <strong>“Add to Home Screen”</strong> → <strong>Add</strong>.</li>
                </ol>
              ) : (
                <ol>
                  <li>Open your hosted <strong>https://</strong> link in <strong>Chrome</strong>.</li>
                  <li>Tap the <strong>⋮ menu</strong> in the top-right corner.</li>
                  <li>Tap <strong>“Install app”</strong> or <strong>“Add to Home screen”</strong>.</li>
                </ol>
              )}
            </div>

            {!isIOS && (
              <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', lineHeight: 1.48 }}>
                <strong>iPhone Safari:</strong> Tap <em>Share → Add to Home Screen</em>.
              </p>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
