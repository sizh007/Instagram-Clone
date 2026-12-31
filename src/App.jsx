import { createHashRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Message from './pages/Message.jsx'
import NotFound from './components/notFound.jsx'

import './App.css'

const router = createHashRouter([
  { path: "/", element: <Home />, errorElement: <NotFound /> },
  { path: "/home", element: <Home />, errorElement: <NotFound /> },
  { path: "/message", element: <Message />, errorElement: <NotFound /> },
])

function App() {
  return <RouterProvider router={router} />
}

export default App