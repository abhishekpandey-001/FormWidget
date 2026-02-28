import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CreateForm from './pages/CreateForm'
import FormResponses from './pages/FormResponses'
import Analytics from './pages/Analytics'
import RootLayout from './components/RootLayout'
import EmbedCode from './components/EmbedCode'
import ResponsesHome from './pages/ResponsesHome'

function ProtectedRoute({ children }) {
  const { user, loading } = useContext(AuthContext)
  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>
  if (!user) return <Navigate to="/login" />
  return children
}

function PublicRoute({ children }) {
  const { user, loading } = useContext(AuthContext)
  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>
  if (user) return <Navigate to="/dashboard" />
  return children
}

const router = createBrowserRouter([
  {
    path: '/login',
    element: <PublicRoute><Login /></PublicRoute>
  },
  {
    path: '/register',
    element: <PublicRoute><Register /></PublicRoute>
  },
  {
    path: '/',
    element: <ProtectedRoute><RootLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="/dashboard" /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'createform', element: <CreateForm /> },

      { path: 'formresponses', element: <ResponsesHome /> },
      { path: 'formresponses/:formId', element: <FormResponses /> },

      { path: 'analytics', element: <Analytics /> },
      { path: 'embed/:formId', element: <EmbedCode /> }
    ]
  },
  { path: '*', element: <Navigate to="/dashboard" /> }
])

function App() {
  return <RouterProvider router={router} />
}

export default App