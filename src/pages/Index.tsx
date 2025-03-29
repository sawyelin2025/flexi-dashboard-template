
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, LayoutDashboard, ShoppingCart, Package, Users, Settings } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

const Index = () => {
  const templates = [
    {
      title: "Dashboard",
      description: "Admin dashboard with analytics and reports",
      icon: LayoutDashboard,
      path: "/template/dashboard",
      color: "bg-blue-500"
    },
    {
      title: "E-Commerce",
      description: "Online store with products, orders and customers",
      icon: ShoppingCart,
      path: "/template/ecommerce",
      color: "bg-green-500"
    },
    {
      title: "CMS",
      description: "Content management system with pages and posts",
      icon: Package,
      path: "/template/cms",
      color: "bg-purple-500"
    },
    {
      title: "User Management",
      description: "User management with roles and permissions",
      icon: Users,
      path: "/template/users",
      color: "bg-orange-500"
    },
    {
      title: "Settings",
      description: "Application settings and configurations",
      icon: Settings,
      path: "/template/settings",
      color: "bg-gray-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <header className="flex items-center justify-between mb-12">
          <h1 className="text-2xl md:text-3xl font-bold">DashFlow</h1>
          <ThemeToggle />
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                Dashboard Template Collection
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Production-ready dashboard templates for various use cases including admin panels, e-commerce, CMS, agency, and more.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
            {templates.map((template, index) => (
              <Card key={template.title} className="overflow-hidden border border-border/40 hover:border-primary/40 transition-all duration-300 animate-slide-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardHeader className="pb-0">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${template.color} text-white mb-4`}>
                    <template.icon className="w-6 h-6" />
                  </div>
                  <CardTitle>{template.title}</CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                  <Link to={template.path}>
                    <Button variant="outline" className="w-full group">
                      View Template
                      <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-card border border-border/50 rounded-lg p-8 text-center animate-fade-in">
            <h2 className="text-2xl font-semibold mb-4">Ready to Start Your Project?</h2>
            <p className="text-muted-foreground mb-6">
              Choose any template and customize it to fit your needs or create a new one from scratch.
            </p>
            <Link to="/template/dashboard">
              <Button size="lg" className="animate-pulse">
                Explore Templates
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
