"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/auth";
import { X, Shield, Users, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

export const ManagerTeamPopup = () => {
  const { user, token } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if user is logged in and is manager or team member
    if (token && user && (user.isManager || user.isTeam) && !hasShown) {
      // Show popup after a short delay
      const timer = setTimeout(() => {
        setIsVisible(true);
        setHasShown(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [token, user, hasShown]);

  const handleClose = () => {
    setIsVisible(false);
  };

  const getRoleInfo = () => {
    if (user?.isManager) {
      return {
        title: "Manager Dashboard",
        description: "You have manager privileges to oversee platform operations.",
        icon: Shield,
        badge: "Manager",
        color: "bg-blue-500",
        textColor: "text-blue-600"
      };
    } else if (user?.isTeam) {
      return {
        title: "Team Access",
        description: "You have team member access to assist with platform management.",
        icon: Users,
        badge: "Team",
        color: "bg-green-500",
        textColor: "text-green-600"
      };
    }
    return null;
  };

  const roleInfo = getRoleInfo();

  if (!isVisible || !roleInfo) return null;

  const IconComponent = roleInfo.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed bottom-4 right-4 z-50"
      >
        <Card className="w-80 shadow-2xl border-2 border-gray-200 bg-gradient-to-br from-white to-gray-50">
          <CardHeader className="relative pb-3">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 h-6 w-6 rounded-full hover:bg-gray-100"
              onClick={handleClose}
            >
              <X className="h-3 w-3" />
            </Button>
            
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${roleInfo.color} bg-opacity-10`}>
                <IconComponent className={`h-5 w-5 ${roleInfo.textColor}`} />
              </div>
              <div className="flex-1">
                <CardTitle className="text-lg font-semibold text-gray-900">
                  {roleInfo.title}
                </CardTitle>
                <Badge variant="secondary" className={`mt-1 ${roleInfo.textColor} bg-opacity-10`}>
                  {roleInfo.badge}
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600 leading-relaxed">
              {roleInfo.description}
            </p>
            
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Settings className="h-3 w-3" />
              <span>Access admin panel and manage platform</span>
            </div>

            <div className="flex gap-2 pt-2">
              <Button 
                size="sm" 
                className="flex-1"
                onClick={() => window.location.href = "/admin"}
              >
                Go to Admin
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={handleClose}
              >
                Dismiss
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}; 