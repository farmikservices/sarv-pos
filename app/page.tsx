"use client"

import { AuthProvider } from "../context/AuthContext"
import AuthGuard from "../components/AuthGuard"

export default function Page() {
  return (
    <AuthProvider>
      <AuthGuard />
    </AuthProvider>
  )
}

