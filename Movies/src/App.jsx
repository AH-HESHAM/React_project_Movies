import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/layout";
import HomePage from "./pages/homePage";
import AboutPage from "./pages/aboutPage";
import AddMoviePage from "./pages/addMoviePage";
import UpdateMoviePage from "./pages/updateMoviePage";
import NotFound from "./pages/NotFound";

const loadMovies = async () => {
  const res = await fetch("http://localhost:3001/movies");
  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
};

const loadMovie = async ({ params }) => {
  const res = await fetch(`http://localhost:3001/movies/${params.id}`);
  if (!res.ok) throw new Error("Movie not found");
  return res.json();
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <HomePage />, loader: loadMovies },
      { path: "/about", element: <AboutPage /> },
      { path: "/add", element: <AddMoviePage /> },
      { path: "/update/:id?", element: <UpdateMoviePage />, loader: loadMovie },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
