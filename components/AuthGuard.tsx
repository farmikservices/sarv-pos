"use client"

import { useAuth } from "../context/AuthContext"
import { POSProvider, usePOS } from "../context/POSContext"
import Layout from "./Layout"
import Dashboard from "./Dashboard"
import Products from "./Products"
import Kitchen from "./Kitchen"
import History from "./History"
import Report from "./Report"
import SupplierManagement from "./SupplierManagement"
import LoginModal from "./LoginModal"
import { Loader2 } from "lucide-react"

function POSApp() {
  const { currentPage } = usePOS()

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />
      case "products":
        return <Products />
      case "kitchen":
        return <Kitchen />
      case "history":
        return <History />
      case "report":
        return <Report />
      case "suppliers":
        return <SupplierManagement />
      default:
        return <Dashboard />
    }
  }

  return <Layout>{renderPage()}</Layout>
}

export default function AuthGuard() {
  const { isAuthenticated, isLoading, showLogin } = useAuth()

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // If not authenticated, show login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto">
          {/* Logo/Header */}
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-white">S</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">SARV POS</h1>
            <p className="text-gray-600">Point of Sale Management System</p>
          </div>

          {/* Login Form */}
          <LoginModal />
        </div>
      </div>
    )
  }

  // If authenticated, show the main application
  return (
    <POSProvider>
      <POSApp />
    </POSProvider>
  )
}
