"use client"

import { useAuth } from "../context/AuthContext"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { LogOut, User, Settings, Clock } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export default function ProfileDropdown() {
  const { user, logout, showProfile, setShowProfile } = useAuth()

  if (!user) return null

  return (
    <>
      {/* Profile Button */}
      <div className="relative">
        <Button
          variant="ghost"
          className="flex items-center gap-3 p-2 hover:bg-white/20"
          onClick={() => setShowProfile(!showProfile)}
        >
          <Avatar className="w-8 h-8">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-left">
            <p className="text-sm font-semibold text-black">{user.name}</p>
            <p className="text-xs text-gray-600 capitalize">{user.role}</p>
          </div>
        </Button>

        {/* Profile Dropdown */}
        {showProfile && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setShowProfile(false)}
            />
            
            {/* Dropdown Content */}
            <Card className="absolute right-0 top-full mt-2 w-80 z-50 shadow-lg">
              <CardContent className="p-0">
                {/* Profile Header */}
                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="text-lg">{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-gray-900">{user.name}</h3>
                      <p className="text-sm text-gray-600 capitalize">{user.role}</p>
                      {user.email && (
                        <p className="text-xs text-gray-500">{user.email}</p>
                      )}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Profile Info */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Username:</span>
                    <span className="font-mono">{user.username}</span>
                  </div>
                  
                  {user.lastLogin && (
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">Last login:</span>
                      <span className="text-gray-700">
                        {formatDistanceToNow(new Date(user.lastLogin), { addSuffix: true })}
                      </span>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Actions */}
                <div className="p-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={logout}
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </>
  )
}
