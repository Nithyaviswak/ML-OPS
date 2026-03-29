import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Experiments from './pages/Experiments';
import Models from './pages/Models';
import Monitoring from './pages/Monitoring';
import Deployments from './pages/Deployments';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'experiments', Component: Experiments },
      { path: 'models', Component: Models },
      { path: 'monitoring', Component: Monitoring },
      { path: 'deployments', Component: Deployments },
      { path: '*', Component: NotFound },
    ],
  },
]);