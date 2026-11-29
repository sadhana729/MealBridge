import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { FoodBoard } from './pages/FoodBoard';
import { FoodListingDetails } from './pages/FoodListingDetails';
import { ShareSurplus } from './pages/ShareSurplus';
import { CommunityPartners } from './pages/CommunityPartners';
import { BridgeTracker } from './pages/BridgeTracker';
import { FoodSafetyCentre } from './pages/FoodSafetyCentre';
import { CommunityImpact } from './pages/CommunityImpact';
import { FoodRescueSimulator } from './pages/FoodRescueSimulator';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'food-board', element: <FoodBoard /> },
      { path: 'food-board/:id', element: <FoodListingDetails /> },
      { path: 'share', element: <ShareSurplus /> },
      { path: 'partners', element: <CommunityPartners /> },
      { path: 'tracker', element: <BridgeTracker /> },
      { path: 'food-safety', element: <FoodSafetyCentre /> },
      { path: 'impact', element: <CommunityImpact /> },
      { path: 'simulator', element: <FoodRescueSimulator /> },
      { path: 'about', element: <About /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
