import { Outlet } from 'react-router-dom';
import { ThemeProvider } from '@poker-master/contexts/ThemeContext';
import Header from './Header';
import Navigation from './Navigation';
import './Layout.css';

const Layout = () => {
  return (
    <ThemeProvider>
      <div className="layout">
        <Header />
        <Navigation />
        <main className="main-content">
          <div className="container">
            <Outlet />
          </div>
        </main>
        <footer className="footer">
          <div className="container">
            <p>&copy; 2026 Poker Master. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default Layout;