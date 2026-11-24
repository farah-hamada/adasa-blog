import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import MainLayout from "./Components/MainLayout/MainLayout";
import Home from "./Components/Home/Home";
import AllBlogs from "./Components/AllBlogs/AllBlogs";
import About from "./Components/About/About";
import PostDetails from "./Components/PostDetails/PostDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "blog", element: <AllBlogs /> },
      { path: "blog/:slug", element: <PostDetails /> },
      { path: "about", element: <About /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;