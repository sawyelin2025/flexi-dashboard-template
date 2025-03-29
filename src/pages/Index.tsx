
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, LayoutDashboard, ShoppingCart, Package, Users, Settings, Monitor, PanelLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const adminTemplates = [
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

  const frontendTemplates = [
    {
      title: "E-Commerce Store",
      description: "User-facing online store with product listings and checkout",
      icon: ShoppingCart,
      path: "/template/frontend/ecommerce",
      color: "bg-emerald-500"
    },
    {
      title: "Blog/CMS",
      description: "Public-facing blog with articles and categories",
      icon: Package,
      path: "/template/frontend/cms",
      color: "bg-indigo-500"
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
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                Complete Template Collection
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Production-ready templates for both admin panels and user-facing frontends. Build complete solutions with matching admin and frontend interfaces.
            </p>
          </div>

          <Tabs defaultValue="admin" className="mb-12">
            <div className="flex justify-center mb-6">
              <TabsList>
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <PanelLeft className="h-4 w-4" />
                  Admin Panels
                </TabsTrigger>
                <TabsTrigger value="frontend" className="flex items-center gap-2">
                  <Monitor className="h-4 w-4" />
                  Frontend UX
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="admin">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {adminTemplates.map((template, index) => (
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
            </TabsContent>
            
            <TabsContent value="frontend">
              <div className="grid gap-6 md:grid-cols-2">
                {frontendTemplates.map((template, index) => (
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
            </TabsContent>
          </Tabs>

          <div className="bg-card border border-border/50 rounded-lg p-8 text-center animate-fade-in">
            <h2 className="text-2xl font-semibold mb-4">Ready to Start Your Project?</h2>
            <p className="text-muted-foreground mb-6">
              Choose any template and customize it to fit your needs or create a new one from scratch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/template/dashboard">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Admin Templates
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/template/frontend/ecommerce">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Explore Frontend Templates
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-12 border-t border-border/50 pt-8 text-center text-muted-foreground">
            <p className="mb-2">
              Need to connect these templates to real data? Check out our documentation:
            </p>
            <Link to="/docs/TEMPLATE_USAGE.md" className="text-primary hover:underline">
              View Template Usage Guide
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
