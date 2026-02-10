import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '@color-art/components/Layout/Layout';
import Home from '@color-art/pages/Home/Home';
import ColorConverter from '@color-art/pages/ColorConverter/ColorConverter';
import ColorPalette from '@color-art/pages/ColorPalette/ColorPalette';
import Gradients from '@color-art/pages/Gradients/Gradients';
import Shadows from '@color-art/pages/Shadows/Shadows';
import Favorites from '@color-art/pages/Favorites/Favorites';
import History from '@color-art/pages/History/History';

const App = () => {
  return (
    <Router>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/converter" element={<ColorConverter />} />
            <Route path="/colors" element={<ColorPalette />} />
            <Route path="/gradients" element={<Gradients />} />
            <Route path="/shadows" element={<Shadows />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </Layout>
      </motion.div>
    </Router>
  );
};

export default App;
