"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Providers } from "../components/providers";
import ThemeToggle from "../components/ThemeToggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AuthLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const isLogin = pathname.includes("login");

  // ✅ Redirect if token exists
  useEffect(() => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("token")
        : null;

    if (token) {
      router.replace("/"); // redirect to home page
    }
  }, []);

  return (
    <Providers>
      <div className="min-h-screen flex items-center justify-center bg-background px-6 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-0 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse delay-1000" />
        </div>

        <Card className="w-full max-w-md border-border/50 bg-card/80 backdrop-blur-sm shadow-2xl">
          <CardHeader className="space-y-6 text-center pt-10 pb-8 relative">
            <div className="absolute right-6 top-6">
              <ThemeToggle />
            </div>

            <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <div className="w-10 h-10 rounded-xl bg-primary" />
            </div>

            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold tracking-tight">
                {isLogin ? "Welcome back" : "Join us today"}
              </CardTitle>
              <p className="text-muted-foreground text-base">
                {isLogin
                  ? "Log in to continue to your account"
                  : "Create an account and get started in seconds"}
              </p>
            </div>
          </CardHeader>

          <CardContent className="px-8 pb-12">{children}</CardContent>
        </Card>
      </div>
    </Providers>
  );
}
