"use client";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
import React, { useState, useEffect } from "react";

const TempAuthContext = React.createContext({});

// const credentials = {
//   username: "admin",
//   password: "Password@9900$",
// };

interface AuthProviderProps {
  children: React.ReactNode;
}

export const TempAuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // const [userName, setUserName] = useState("");
  // const [password, setPassword] = useState("");

  // const handleLogin = () => {
  //   if (
  //     userName === credentials.username &&
  //     password === credentials.password
  //   ) {
  //     setIsAuthenticated(true);
  //     localStorage.setItem("localAuthToken", "localAuthToken");
  //   } else {
  //     alert("Invalid credentials");
  //   }
  // };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("localAuthToken");
    if (token) setIsAuthenticated(true);
    setLoading(false);
  }, []);

  return (
    <TempAuthContext.Provider value={{}}>
      {loading
        ? children
        : isAuthenticated
        ? children
        : children
          // <div className="w-full h-screen flex items-center justify-center flex-col gap-2 p-4">
          //   <Card className="w-full max-w-sm p-4">
          //     <h2 className="font-medium text-center">
          //       Please log in to continue
          //     </h2>

          //     <Input
          //       value={userName}
          //       onChange={(e) => setUserName(e.target.value)}
          //       placeholder="Username"
          //     />
          //     <Input
          //       type="password"
          //       value={password}
          //       onChange={(e) => setPassword(e.target.value)}
          //       placeholder="Password"
          //     />
          //     <Button onClick={handleLogin}>Login</Button>
          //   </Card>
          // </div>
      }
    </TempAuthContext.Provider>
  );
};
