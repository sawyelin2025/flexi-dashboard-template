
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  BarChart3,
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  Mail,
  Package,
  Settings,
  ShoppingCart,
  Users,
  X,
  Trello
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  className?: string;
}

interface SidebarNavItem {
  title: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  submenu?: { title: string; href: string }[];
  category?: string;
}

export function Sidebar({ isOpen, setIsOpen, className }: SidebarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (category: string) => {
    setActiveDropdown(activeDropdown === category ? null : category);
  };

  const sidebarNavItems: SidebarNavItem[] = [
    {
      title: "Dashboard",
      href: "/template/dashboard",
      icon: LayoutDashboard,
      category: "main"
    },
    {
      title: "Analytics",
      href: "/template/analytics",
      icon: BarChart3,
      category: "main"
    },
    {
      title: "E-Commerce",
      href: "/template/ecommerce",
      icon: ShoppingCart,
      category: "apps",
      submenu: [
        { title: "Products", href: "/template/ecommerce/products" },
        { title: "Orders", href: "/template/ecommerce/orders" },
        { title: "Customers", href: "/template/ecommerce/customers" },
      ]
    },
    {
      title: "CMS",
      href: "/template/cms",
      icon: Package,
      category: "apps",
      submenu: [
        { title: "Pages", href: "/template/cms/pages" },
        { title: "Posts", href: "/template/cms/posts" },
        { title: "Media", href: "/template/cms/media" },
      ]
    },
    {
      title: "Project Management",
      href: "/template/project-management",
      icon: Trello,
      category: "apps"
    },
    {
      title: "Users",
      href: "/template/users",
      icon: Users,
      category: "management"
    },
    {
      title: "Calendar",
      href: "/template/calendar",
      icon: CalendarDays,
      category: "management"
    },
    {
      title: "Inbox",
      href: "/template/inbox",
      icon: Mail,
      category: "management"
    },
    {
      title: "Billing",
      href: "/template/billing",
      icon: CreditCard,
      category: "management"
    },
    {
      title: "Settings",
      href: "/template/settings",
      icon: Settings,
      category: "system"
    },
  ];

  // Group items by category
  const categories = sidebarNavItems.reduce((acc, item) => {
    if (!item.category) return acc;
    
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, SidebarNavItem[]>);

  const categoryLabels: Record<string, string> = {
    main: "Main",
    apps: "Applications",
    management: "Management",
    system: "System"
  };

  return (
    <div className={cn(
      "fixed z-50 flex h-screen flex-col bg-sidebar transition-all duration-300 ease-in-out", 
      isOpen ? "w-[280px]" : "w-[80px]",
      className
    )}>
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <span className={cn("font-bold text-lg transition-opacity", 
          isOpen ? "opacity-100" : "opacity-0"
        )}>
          DashFlow
        </span>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="hidden md:flex" 
          onClick={() => setIsOpen(!isOpen)}
        >
          <X className="h-5 w-5" />
          <span className="sr-only">Close sidebar</span>
        </Button>
      </div>

      <div className="flex-1 overflow-auto py-4">
        <nav className="flex flex-col gap-2 px-2">
          {Object.keys(categories).map((category) => (
            <div key={category} className="mb-4">
              <h4 className={cn(
                "mb-2 px-4 text-xs font-medium uppercase text-sidebar-foreground/60 transition-all",
                isOpen ? "" : "text-center"
              )}>
                {isOpen ? categoryLabels[category] : "··"}
              </h4>
              
              {categories[category].map((item) => (
                <div key={item.title}>
                  {item.submenu ? (
                    <button
                      onClick={() => toggleDropdown(item.title)}
                      className={cn(
                        "w-full flex items-center p-3 mb-1 rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all",
                        !isOpen && "justify-center",
                        activeDropdown === item.title && "bg-sidebar-accent"
                      )}
                    >
                      <item.icon className="h-5 w-5 mr-2 flex-shrink-0" />
                      {isOpen && (
                        <span className="flex-grow text-left">{item.title}</span>
                      )}
                    </button>
                  ) : (
                    <NavLink
                      to={item.href}
                      className={({ isActive }) => cn(
                        "flex items-center p-3 mb-1 rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all",
                        !isOpen && "justify-center",
                        isActive && "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      )}
                    >
                      <item.icon className="h-5 w-5 mr-2 flex-shrink-0" />
                      {isOpen && <span>{item.title}</span>}
                    </NavLink>
                  )}
                  
                  {/* Submenu */}
                  {item.submenu && isOpen && activeDropdown === item.title && (
                    <div className="ml-9 border-l pl-2 mt-1 animate-fade-in">
                      {item.submenu.map((subItem) => (
                        <NavLink
                          key={subItem.title}
                          to={subItem.href}
                          className={({ isActive }) => cn(
                            "flex items-center py-2 px-3 rounded-md text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                            isActive && "text-sidebar-accent-foreground font-medium"
                          )}
                        >
                          {subItem.title}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-sidebar-border p-4">
        <div className={cn(
          "flex items-center gap-3",
          !isOpen && "justify-center"
        )}>
          <div className="rounded-full bg-sidebar-accent w-10 h-10 flex items-center justify-center text-sidebar-accent-foreground font-medium">
            AD
          </div>
          {isOpen && (
            <div>
              <p className="font-medium text-sm">Admin User</p>
              <p className="text-xs text-sidebar-foreground/70">admin@example.com</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
