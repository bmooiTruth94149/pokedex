import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import './index.scss'
import { Home,Pokedetail } from './pages'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/:pokeId',
    element: <Pokedetail />,
  },
])

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router} />
)
