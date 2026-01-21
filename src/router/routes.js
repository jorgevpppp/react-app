import Home from '../pages/Home';
import Login from '../pages/Login';

export const routes = [
  {
    path: '/',
    element: Home,
    name: 'Home'
  },
  {
    path: '/login',
    element: Login,
    name: 'Login'
  }
];
