import styles from './PhoneMockup.module.css';

/**
 * PhoneMockup – dekoratives Mockup einer mobilen App-Ansicht.
 * Inhalt bewusst fiktiv (Max Mustermann) als Illustration der Kautionsansicht.
 * Keine echten Daten. Siehe CLAIMS_REGISTER.md.
 */
export function PhoneMockup() {
  return (
    <div className={styles.wrap} data-cursor="view">
      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className={styles.status}>
            <span>9:41</span>
            <span>●●●●● 5G</span>
          </div>
          <div className={styles.greeting}>
            Guten Morgen<small>Max Mustermann</small>
          </div>

          <div className={styles.card}>
            <div className={styles.label}>Depot-Wert</div>
            <div className={styles.value}>€ 2.748</div>
            <div className={styles.change}>▲ +12,4 % · Kaution € 2.400</div>
            <div className={styles.chart}>
              <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="phoneChart" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2a9d72" stopOpacity=".35" />
                    <stop offset="100%" stopColor="#2a9d72" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,48 C25,42 40,46 60,38 C85,28 110,32 130,22 C155,12 175,18 200,8 L200,60 L0,60 Z"
                  fill="url(#phoneChart)"
                />
                <path
                  d="M0,48 C25,42 40,46 60,38 C85,28 110,32 130,22 C155,12 175,18 200,8"
                  fill="none"
                  stroke="#1d7a58"
                  strokeWidth="1.6"
                />
              </svg>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.label}>Kautionsstatus</div>
            <div className={styles.address}>Schillerstr. 4, Berlin</div>
            <div className={styles.pillRow}>
              <span className={styles.pill}>
                <span className={styles.dot} /> Aktiv
              </span>
            </div>
          </div>

          <div className={styles.miniRow}>
            <div className={styles.mini}>
              Quartals-Update
              <strong>+4,3 %</strong>
            </div>
            <div className={styles.mini}>
              Dokumente
              <strong>4</strong>
            </div>
            <div className={styles.mini}>
              Vermieter
              <strong>1</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}