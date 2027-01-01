import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Message from './pages/Message.jsx'
import Reels from './pages/Reels.jsx'
import Search from './pages/Search.jsx'
import NotFound from './components/notFound.jsx'

import './App.css'


const routes = createBrowserRouter(
  [
    { path: "/", element: <Home />, errorElement: <NotFound /> },
    { path: "/home", element: <Home />, errorElement: <NotFound /> },
    { path: "/message", element: <Message />, errorElement: <NotFound /> },
    { path: "/reels", element: <Reels />, errorElement: <NotFound /> },
    { path: "/search", element: <Search />, errorElement: <NotFound /> },
  ],
  { basename: import.meta.env.BASE_URL }
);

function App() {

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App
