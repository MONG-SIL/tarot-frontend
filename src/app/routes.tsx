import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import TarotDaily from './pages/TarotDaily';
import TarotConsultation from './pages/TarotConsultation';
import CardSelection from './pages/CardSelection';
import TarotResult from './pages/TarotResult';
import CelebrityHub from './pages/CelebrityHub';
import CelebrityList from './pages/CelebrityList';
import CelebrityDetail from './pages/CelebrityDetail';
import CelebrityCompare from './pages/CelebrityCompare';
import CelebrityResult from './pages/CelebrityResult';
import CompatibilityResult from './pages/CompatibilityResult';
import History from './pages/History';
import Loading from './pages/Loading';
import Error from './pages/Error';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  // Tarot Routes
  {
    path: '/tarot/daily',
    element: <TarotDaily />,
  },
  {
    path: '/tarot/consultation',
    element: <TarotConsultation />,
  },
  {
    path: '/tarot/card-selection',
    element: <CardSelection />,
  },
  {
    path: '/tarot/result',
    element: <TarotResult />,
  },
  // Celebrity Routes
  {
    path: '/celebrity',
    element: <CelebrityHub />,
  },
  {
    path: '/celebrity/stars',
    element: <CelebrityList />,
  },
  {
    path: '/celebrity/stars/:id',
    element: <CelebrityDetail />,
  },
  {
    path: '/celebrity/star-match',
    element: <CelebrityCompare />,
  },
  {
    path: '/celebrity/fortune-result',
    element: <CelebrityResult />,
  },
  {
    path: '/celebrity/compatibility-result',
    element: <CompatibilityResult />,
  },
  // Common Routes
  {
    path: '/history',
    element: <History />,
  },
  {
    path: '/loading',
    element: <Loading />,
  },
  {
    path: '/error',
    element: <Error />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);