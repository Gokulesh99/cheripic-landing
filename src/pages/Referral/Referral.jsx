import { useEffect, useState } from 'react';
import { Container, Footer, Header } from '@components/layout';
import { referral, site } from '@data/content';
import styles from './Referral.module.css';

/** Codes are upper-case letters and digits (backend migration 072). */
const clean = (raw) => (raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);

/** Play Store link that carries the code as an install referrer (read by the app later, if ever). */
const playUrl = (code) =>
  code ? `${referral.playStoreUrl}&referrer=${encodeURIComponent(`utm_source=referral&utm_content=${code}`)}` : referral.playStoreUrl;

/**
 * Referral landing page (#/r/<CODE>, also #/referrals). Shared from the app's
 * Invite & Earn screen. Shows the friend's code to copy and the two store
 * buttons only — the code is typed in the app on "Have a referral code?"
 * right after the email sign-in.
 */
export default function Referral({ code: rawCode }) {
  const code = clean(rawCode);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${referral.title} — ${site.name}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <a className="skip-link" href="#referral-main">
        Skip to content
      </a>

      <Header />

      <main id="referral-main" className={styles.page}>
        <Container>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>{code ? referral.invitedEyebrow : referral.eyebrow}</p>
            <h1 className={styles.title}>{referral.title}</h1>
            <p className={styles.subtitle}>{referral.subtitle}</p>

            {code ? (
              <div className={styles.codeCard}>
                <span className={styles.codeLabel}>{referral.codeLabel}</span>
                <div className={styles.codeRow}>
                  <span className={styles.code} aria-label={`Referral code ${code.split('').join(' ')}`}>
                    {code}
                  </span>
                  <button type="button" className={styles.copy} onClick={copy}>
                    {copied ? 'Copied ✓' : 'Copy code'}
                  </button>
                </div>
                <span className={styles.codeHint}>{referral.codeHint}</span>
              </div>
            ) : null}

            <div className={styles.stores}>
              {referral.appStoreUrl ? (
                <a className={styles.store} href={referral.appStoreUrl} rel="noopener">
                  <AppleMark />
                  <span>
                    <small>Download on the</small>
                    App Store
                  </span>
                </a>
              ) : (
                <span className={`${styles.store} ${styles.storeSoon}`} aria-disabled="true">
                  <AppleMark />
                  <span>
                    <small>Coming soon on the</small>
                    App Store
                  </span>
                </span>
              )}
              <a className={styles.store} href={playUrl(code)} rel="noopener">
                <PlayMark />
                <span>
                  <small>Get it on</small>
                  Google Play
                </span>
              </a>
            </div>

            <ol className={styles.steps}>
              {referral.steps.map((step, i) => (
                <li key={step.title} className={styles.step}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <span>
                    <strong>{step.title}</strong>
                    {step.body}
                  </span>
                </li>
              ))}
            </ol>

            <ul className={styles.pillars}>
              {referral.pillars.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <p className={styles.fine}>
              {referral.fine}{' '}
              <a href={site.termsUrl}>Terms of Service</a> · <a href={site.privacyUrl}>Privacy Policy</a>
            </p>
          </div>
        </Container>
      </main>

      <Footer />
    </>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="currentColor">
      <path d="M16.37 12.62c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.23.88-1.28 1.24-2.52 1.26-2.59-.03-.01-2.41-.93-2.4-3.68ZM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.28Z" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
      <path d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.7-9.7L3.6 2.3Zm10.6 9.6 2.7-2.7L5.3 2.6l8.9 9.3Zm0 .2-8.9 9.3 11.6-6.6-2.7-2.7Zm3.9-2.2-2.9 2.1 2.9 2.1 3.3-1.9c.9-.5.9-1.3 0-1.8l-3.3-.5Z" />
    </svg>
  );
}
