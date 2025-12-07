import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import IndexPage from '@/pages/index';
import Signup from './pages/auth/Signup';
import Signin from './pages/auth/Signin';
import { Provider } from './provider';

const routes = createBrowserRouter([
  {
    path: '/',
    element: (
      <Provider>
        <Outlet />
      </Provider>
    ),
    children: [
      {
        path: '/signup',
        element: <Signup />,
      },
      {
        path: '/signin',
        element: <Signin />,
      },
      {
        path: '/',
        element: <IndexPage />,
      },
    ],
  },
]);

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={routes} />;
    </QueryClientProvider>
  );
}

export default App;
