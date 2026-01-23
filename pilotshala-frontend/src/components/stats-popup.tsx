"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Users, BookOpen, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getLiveStatsApi } from "@/apis/analytics";
import { STATS_POPUP_KEY } from "@/utils/constants";
import { HiMiniUsers } from "react-icons/hi2";
import { motion } from "framer-motion";

export function StatsPopup() {
  const [isOpen, setIsOpen] = useState(
    localStorage.getItem(STATS_POPUP_KEY) ? false : true
  );

  const onClose = () => {
    setIsOpen(false);
    localStorage.setItem(STATS_POPUP_KEY, "closed");
  };

  const stats = useQuery({
    queryKey: ["live-stats"],
    queryFn: getLiveStatsApi,
    refetchInterval: 10000,
  });

  if (!isOpen)
    return (
      <div
        className="fixed bottom-4 left-4 z-100 h-9 w-20 rounded-full bg-green-100 shadow-sm border border-green-600 flex items-center justify-start p-1 select-none cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="size-7 relative bg-green-600 rounded-full text-white font-mono font-bold flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 0.7,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "mirror",
            }}
            className="bg-sky-600 size-2 rounded-full absolute top-0 right-0 border border-white"
          ></motion.div>
          <HiMiniUsers />
        </div>

        <div className="font-mono font-bold text-green-600 flex-1 text-center">
          {Math.abs(stats?.data?.currentUsers || 0)}
        </div>
      </div>
    );

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <Card
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md mx-auto shadow-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white"
      >
        <CardHeader className="relative pb-4">
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2 h-8 w-8 rounded-full hover:bg-blue-100"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-2">
            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            <CardTitle className="text-xl font-bold text-blue-900">
              Live Statistics
            </CardTitle>
          </div>
          <p className="text-sm text-gray-600">Real-time platform activity</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Exam Users in Last 24 Hours */}
          <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-full">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Exam Attempts
                </p>
                <p className="text-xs text-gray-500">Till Now</p>
              </div>
            </div>
            <div className="text-right">
              <div
                className={`text-2xl font-bold text-blue-600 transition-all duration-300`}
              >
                {Math.abs(stats?.data?.examCount)}
              </div>
              <Badge
                variant="secondary"
                className="text-xs bg-green-100 text-green-700 hidden"
              >
                <TrendingUp className="h-3 w-3 mr-1" />
                +12%
              </Badge>
            </div>
          </div>

          {/* Currently Active Users */}
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-full">
                <Users className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Active Users
                </p>
                <p className="text-xs text-gray-500">Right now</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600 transition-all duration-300">
                {Math.abs(stats?.data?.currentUsers)}
              </div>
              <div className="flex items-center space-x-1">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">Online</span>
              </div>
            </div>
          </div>

          {/* Additional Stats */}
          <div className="hidden -grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-orange-50 rounded-lg border border-orange-200">
              <div className="text-lg font-bold text-orange-600">98.7%</div>
              <div className="text-xs text-gray-600">Success Rate</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-lg font-bold text-purple-600">4.9★</div>
              <div className="text-xs text-gray-600">User Rating</div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center pt-2">
            <p className="text-sm text-gray-600 mb-3">
              Join thousands of pilots preparing for success!
            </p>
            <Button
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={onClose}
            >
              Start Your Practice Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
