
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './About/About'
import './App.css'
import Contact from './Contact/Contact'
import Footer from './Footer/Footer'
import Home from './Home/Home'
import Protofolio from './Protofolio/Protofolio'
import Layout from './layout/Layout'
import Notfound from './Notfound/Notfound'

function App() {
  let router = createBrowserRouter([
    {
      path: '', element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: 'Protofolio', element: <Protofolio /> },
        { path: 'About', element: <About /> },
        { path: 'Contact', element: <Contact /> },
        { path: '*', element: <Notfound /> }
      ]
    }
  ]

  )

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
