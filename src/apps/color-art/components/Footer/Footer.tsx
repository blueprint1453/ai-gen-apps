import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <p className={styles.footerText}>
            Made with <span className={styles.heart}>♥</span> by Color Art Team
          </p>
          <p className={styles.footerText}>
            © {currentYear} Color Art. All rights reserved.
          </p>
          <div className={styles.footerLinks}>
            <a href="#" className={styles.footerLink}>关于</a>
            <a href="#" className={styles.footerLink}>隐私政策</a>
            <a href="#" className={styles.footerLink}>使用条款</a>
            <a href="#" className={styles.footerLink}>联系我们</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
