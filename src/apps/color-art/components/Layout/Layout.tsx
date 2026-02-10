import { Outlet } from 'react-router-dom';
import Header from '@color-art/components/Header/Header';
import Footer from '@color-art/components/Footer/Footer';
import styles from './Layout.module.css';

const Layout = () => {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <div className="container">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
