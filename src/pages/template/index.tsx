
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  BarChart3, 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  CalendarDays,
  Mail,
  CreditCard,
  Settings,
  Trello
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TemplateCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  onClick: (path: string) => void;
}

const TemplateCard = ({ title, description, icon, path, onClick }: TemplateCardProps) => (
  <Card 
    className="relative overflow-hidden transition-all duration-300 hover:shadow-lg cursor-pointer"
    onClick={() => onClick(path)}
  >
    <CardHeader className="pb-0">
      <CardTitle className="flex items-center gap-2">
        {icon}
        <span>{title}</span>
      </CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="pt-4">
      <Button variant="secondary" size="sm" className="w-full">
        Open Template
      </Button>
    </CardContent>
  </Card>
);

const TemplatesPage = () => {
  const navigate = useNavigate();
  
  const templates = [
    {
      title: "Dashboard",
      description: "Overview of key metrics and activities",
      icon: <LayoutDashboard className="h-5 w-5" />,
      path: "/template/dashboard"
    },
    {
      title: "Analytics",
      description: "Detailed data analysis and reporting",
      icon: <BarChart3 className="h-5 w-5" />,
      path: "/template/analytics"
    },
    {
      title: "E-Commerce",
      description: "Products, orders, and customer management",
      icon: <ShoppingCart className="h-5 w-5" />,
      path: "/template/ecommerce"
    },
    {
      title: "CMS",
      description: "Content management system for websites",
      icon: <Package className="h-5 w-5" />,
      path: "/template/cms"
    },
    {
      title: "Project Management",
      description: "Track projects, tasks, and team progress",
      icon: <Trello className="h-5 w-5" />,
      path: "/template/project-management"
    },
    {
      title: "User Management",
      description: "User profiles and account settings",
      icon: <Users className="h-5 w-5" />,
      path: "/template/users"
    },
    {
      title: "Calendar",
      description: "Schedule events and appointments",
      icon: <CalendarDays className="h-5 w-5" />,
      path: "/template/calendar"
    },
    {
      title: "Inbox",
      description: "Messaging and communication",
      icon: <Mail className="h-5 w-5" />,
      path: "/template/inbox"
    },
    {
      title: "Billing",
      description: "Invoices and payment management",
      icon: <CreditCard className="h-5 w-5" />,
      path: "/template/billing"
    },
    {
      title: "Settings",
      description: "Application configuration",
      icon: <Settings className="h-5 w-5" />,
      path: "/template/settings"
    }
  ];

  const handleCardClick = (path: string) => {
    navigate(path);
  };

  return (
    <ScrollArea className="h-full animate-fade-in">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Templates</h1>
          <p className="text-muted-foreground">
            Choose a template to get started with your application
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <TemplateCard 
              key={template.title}
              title={template.title}
              description={template.description}
              icon={template.icon}
              path={template.path}
              onClick={handleCardClick}
            />
          ))}
        </div>
      </div>
    </ScrollArea>
  );
};

export default TemplatesPage;
