import { createBrowserRouter } from 'react-router-dom';
import Layout from '@poker-master/components/Layout/Layout';
import Home from '@poker-master/pages/Home/Home';
import HandRanks from '@poker-master/pages/HandRanks/HandRanks';
import Glossary from '@poker-master/pages/Glossary/Glossary';
import Strategies from '@poker-master/pages/Strategies/Strategies';
import Probability from '@poker-master/pages/Probability/Probability';
import Calculator from '@poker-master/pages/Calculator/Calculator';
import Factors from '@poker-master/pages/Factors/Factors';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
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