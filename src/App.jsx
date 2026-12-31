import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Message from './pages/Message.jsx'
import NotFound from './components/notFound.jsx'

import './App.css'

const routes = createBrowserRouter([
  {
    path : "/Instagram-Clone/",
    element : <Home />,
    errorElement: <NotFound />
  },
  {
    path : "/Instagram-Clone/home",
    element : <Home />
  },
  {
    path : "/Instagram-Clone/message",
    element : <Message />
  }
]);

function App() {

  return (
    <>
      <RouterProvider router={routes} />
    </>
  )
}

export default App
