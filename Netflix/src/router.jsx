import { createBrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import Signup from "./pages/Singup.jsx";
import Dashboard from "./components/Dashboard.jsx";
import MovieDetails from "./dashboard_pages/MovieDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/movie/:id",
    element: <MovieDetails />,
  },
]);

export default router;