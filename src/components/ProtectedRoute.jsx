import { Navigate } from "react-router-dom"

import { useAuth } from "../context/AuthContext"

export default function ProtectedRoute({ adminOnly = false, children }) {
  const { isConfigured, isAuthenticated, isAdmin, loading } = useAuth()

  if (loading) {
    return (
      <div className="section section--paper">
        <div className="page-shell">
          <div className="card">
            <h2 className="subsection-title">Loading access...</h2>
          </div>
        </div>
      </div>
    )
  }

  if (!isConfigured) {
    return <Navigate replace to="/auth" />
  }

  if (!isAuthenticated) {
    return <Navigate replace to="/auth" />
  }

  if (adminOnly && !isAdmin) {
    return <Navigate replace to="/documents" />
  }

  return children
}
