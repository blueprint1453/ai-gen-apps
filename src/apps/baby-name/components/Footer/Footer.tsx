import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.decoration}>
          <span className={styles.decorLine}></span>
          <span className={styles.decorIcon}>☯</span>
          <span className={styles.decorLine}></span>
        </div>
        <p className={styles.motto}>赐子千金 · 不如赐子好名</p>
        <p className={styles.copyright}>
          宝宝起名助手 · AI 赋能传统文化
        </p>
      </div>
    </footer>
  );
};

export default Footer;
