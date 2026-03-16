import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import ApiSettings from '../ApiSettings/ApiSettings';
import '../../styles/global.css';
import styles from './Layout.module.css';

const Layout = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className={styles.layout}>
      <Header onOpenSettings={() => setSettingsOpen(true)} />
      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>
      <Footer />
      {settingsOpen && (
        <ApiSettings onClose={() => setSettingsOpen(false)} />
      )}
    </div>
  );
};

export default Layout;
