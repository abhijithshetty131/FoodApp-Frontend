import {
  dashboardPath,
  emptyPath,
  loginPath,
  profilePath,
  signupPath,
} from "../constants/routeUrlConst";
import Dashboard from "../pages/dashboard";
import Homepage from "../pages/homepage";
import Login from "../pages/login";
import Profile from "../pages/profile";
import Signup from "../pages/signup";

export const allRoutes = [
  { component: <Homepage />, path: emptyPath, protect: false },
  { component: <Login />, path: loginPath, protect: false },
  { component: <Signup />, path: signupPath, protect: false },
  { component: <Dashboard />, path: dashboardPath, protect: true },
  { component: <Profile />, path: profilePath, protect: true },
];
