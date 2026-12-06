import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Company from './pages/Company.jsx';
import NewProject from './pages/NewProject.jsx';
import Contact from './pages/Contatc.jsx';
import App from './App.jsx';
import Project from './pages/Project.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "projects", element: <Projects /> },
      { path: "newproject", element: <NewProject /> },
      { path: "company", element: <Company /> },
      { path: "contact", element: <Contact /> },
      { path: "project/:id", element: <Project /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)