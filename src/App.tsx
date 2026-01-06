import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ById from './pages/ById'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Login />
        },
        {
          path: 'dash',
          element: <Dashboard />
        },
        {
          path: 'byId/:id',
          element: <ById />
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router}  />
    </div>
  )
}

export default App