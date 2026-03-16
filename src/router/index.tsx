import { createBrowserRouter } from 'react-router-dom';
import AppSelector from '@/components/AppSelector/AppSelector';

// Color Art 导入
import ColorArtLayout from '@color-art/components/Layout/Layout';
import ColorArtHome from '@color-art/pages/Home/Home';
import ColorConverter from '@color-art/pages/ColorConverter/ColorConverter';
import ColorPalette from '@color-art/pages/ColorPalette/ColorPalette';
import Gradients from '@color-art/pages/Gradients/Gradients';
import Shadows from '@color-art/pages/Shadows/Shadows';
import Favorites from '@color-art/pages/Favorites/Favorites';
import History from '@color-art/pages/History/History';

// Baby Name 导入
import BabyNameLayout from '@baby-name/components/Layout/Layout';
import BabyNameHome from '@baby-name/pages/Home/Home';
import BabyNameResult from '@baby-name/pages/Result/Result';
import BabyNameFavorites from '@baby-name/pages/Favorites/Favorites';
import BabyNameCompare from '@baby-name/pages/Compare/Compare';
import BabyNameHistory from '@baby-name/pages/History/History';
import BabyNameChat from '@baby-name/pages/Chat/Chat';

// Poker Master 导入
import PokerLayout from '@poker-master/components/Layout/Layout';
import PokerHome from '@poker-master/pages/Home/Home';
import HandRanks from '@poker-master/pages/HandRanks/HandRanks';
import Glossary from '@poker-master/pages/Glossary/Glossary';
import Strategies from '@poker-master/pages/Strategies/Strategies';
import Probability from '@poker-master/pages/Probability/Probability';
import Calculator from '@poker-master/pages/Calculator/Calculator';
import Factors from '@poker-master/pages/Factors/Factors';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppSelector />,
  },
  {
    path: '/color-art',
    element: <ColorArtLayout />,
    children: [
      {
        index: true,
        element: <ColorArtHome />,
      },
      {
        path: 'converter',
        element: <ColorConverter />,
      },
      {
        path: 'colors',
        element: <ColorPalette />,
      },
      {
        path: 'gradients',
        element: <Gradients />,
      },
      {
        path: 'shadows',
        element: <Shadows />,
      },
      {
        path: 'favorites',
        element: <Favorites />,
      },
      {
        path: 'history',
        element: <History />,
      },
    ],
  },
  {
    path: '/baby-name',
    element: <BabyNameLayout />,
    children: [
      {
        index: true,
        element: <BabyNameHome />,
      },
      {
        path: 'result',
        element: <BabyNameResult />,
      },
      {
        path: 'favorites',
        element: <BabyNameFavorites />,
      },
      {
        path: 'compare',
        element: <BabyNameCompare />,
      },
      {
        path: 'history',
        element: <BabyNameHistory />,
      },
      {
        path: 'chat',
        element: <BabyNameChat />,
      },
    ],
  },
  {
    path: '/poker-master',
    element: <PokerLayout />,
    children: [
      {
        index: true,
        element: <PokerHome />,
      },
      {
        path: 'hand-ranks',
        element: <HandRanks />,
      },
      {
        path: 'glossary',
        element: <Glossary />,
      },
      {
        path: 'strategies',
        element: <Strategies />,
      },
      {
        path: 'probability',
        element: <Probability />,
      },
      {
        path: 'calculator',
        element: <Calculator />,
      },
      {
        path: 'factors',
        element: <Factors />,
      },
    ],
  },
]);
