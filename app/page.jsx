"use client";

import { useState, useEffect } from "react";
import { 
  CheckCircle2, 
  Clock, 
  ListTodo, 
  TrendingUp, 
  Calendar, 
  ArrowRight,
  Sparkles,
  Target,
  Zap,
  BarChart3
} from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const [username, setUsername] = useState("User");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const name = localStorage.getItem("username") || "User";
    setUsername(name);

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    return currentTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="min-h-full">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-border p-8 md:p-12 mb-8 shadow-xl">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/3 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          {/* Welcome Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">Welcome Back, {username}!</span>
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary to-primary/60 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              Task Manager
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
              {getGreeting()}! Manage your tasks efficiently, boost productivity, and achieve your goals one task at a time.
            </p>

            {/* Time and Date Display */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <div className="flex items-center gap-2 px-5 py-2.5 bg-card/50 backdrop-blur-sm rounded-full border border-border/50 shadow-lg">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-lg font-bold tabular-nums">{formatTime()}</span>
              </div>
              <div className="flex items-center gap-2 px-5 py-2.5 bg-card/50 backdrop-blur-sm rounded-full border border-border/50 shadow-lg">
                <Calendar className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold">{formatDate()}</span>
              </div>
            </div>

            {/* CTA Button */}
            <Link href="/tasks">
              <Button className="group px-8 py-6 text-lg font-bold rounded-2xl shadow-2xl shadow-primary/30 hover:shadow-primary/50 hover:scale-105 transition-all duration-300 animate-in fade-in zoom-in duration-700 delay-500">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tasks', value: '24', icon: Target, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-500/10', textColor: 'text-blue-500' },
          { label: 'Completed', value: '18', icon: CheckCircle2, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-500/10', textColor: 'text-green-500' },
          { label: 'In Progress', value: '4', icon: Zap, color: 'from-orange-500 to-amber-500', bgColor: 'bg-orange-500/10', textColor: 'text-orange-500' },
          { label: 'Productivity', value: '85%', icon: BarChart3, color: 'from-purple-500 to-pink-500', bgColor: 'bg-purple-500/10', textColor: 'text-purple-500' },
        ].map((stat, index) => (
          <div 
            key={stat.label}
            className="group relative overflow-hidden bg-card border border-border rounded-2xl p-5 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-in fade-in slide-in-from-bottom duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity" 
                 style={{ background: `linear-gradient(to bottom right, var(--primary), transparent)` }} />
            
            <div className="relative z-10">
              <div className={`${stat.bgColor} ${stat.textColor} p-2.5 rounded-xl w-fit mb-3`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value}
              </div>
              <p className="text-sm font-semibold text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Features Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">Key Features</h2>
            <p className="text-muted-foreground">Everything you need to stay organized and productive</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ListTodo,
              title: "Task Management",
              description: "Create, organize, and track your tasks with ease. Stay on top of everything.",
              color: "blue",
              gradient: "from-blue-500 to-cyan-500",
              bgColor: "bg-blue-500/10",
              borderColor: "border-blue-500/20",
              textColor: "text-blue-500"
            },
            {
              icon: CheckCircle2,
              title: "Progress Tracking",
              description: "Monitor your progress in real-time and celebrate completed milestones.",
              color: "green",
              gradient: "from-green-500 to-emerald-500",
              bgColor: "bg-green-500/10",
              borderColor: "border-green-500/20",
              textColor: "text-green-500"
            },
            {
              icon: Clock,
              title: "Time Management",
              description: "Stay organized with due dates, reminders, and smart priority levels.",
              color: "orange",
              gradient: "from-orange-500 to-amber-500",
              bgColor: "bg-orange-500/10",
              borderColor: "border-orange-500/20",
              textColor: "text-orange-500"
            },
            {
              icon: TrendingUp,
              title: "Analytics",
              description: "Get detailed insights into your productivity patterns and performance.",
              color: "purple",
              gradient: "from-purple-500 to-pink-500",
              bgColor: "bg-purple-500/10",
              borderColor: "border-purple-500/20",
              textColor: "text-purple-500"
            }
          ].map((feature, index) => (
            <div 
              key={feature.title}
              className="group relative overflow-hidden bg-card border border-border rounded-2xl p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-in fade-in slide-in-from-bottom duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Hover Effect Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              {/* Animated Border on Hover */}
              <div className={`absolute inset-0 rounded-2xl border-2 ${feature.borderColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`${feature.bgColor} ${feature.textColor} p-3.5 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {feature.description}
                </p>

                {/* Learn More Link */}
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-border p-8 md:p-12 text-center animate-in fade-in slide-in-from-bottom duration-700">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Ready to boost your productivity?</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start Managing Your Tasks Today
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Join thousands of users who have transformed their productivity with our powerful task management system.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tasks">
              <Button size="lg" className="px-8 py-6 text-lg font-bold rounded-xl shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:scale-105 transition-all">
                View All Tasks
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline" 
              className="px-8 py-6 text-lg font-bold rounded-xl border-2 hover:bg-primary/5 hover:scale-105 transition-all"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}