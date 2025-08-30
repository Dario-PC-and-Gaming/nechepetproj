import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Layout from './layout/Layout'
import HomePage from './pages/HomePage'
import SignInPage from './pages/SignInPage'

function App(): React.JSX.Element {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sign-in" element={<SignInPage />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  )
}

export default App 