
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
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MobileNavProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export function MobileNav({ isOpen, setIsOpen }: MobileNavProps) {
  const navItems: NavItem[] = [
    { title: "Dashboard", href: "/template/dashboard", icon: LayoutDashboard },
    { title: "Analytics", href: "/template/analytics", icon: BarChart3 },
    { title: "E-Commerce", href: "/template/ecommerce", icon: ShoppingCart },
    { title: "CMS", href: "/template/cms", icon: Package },
    { title: "Project Management", href: "/template/project-management", icon: Trello },
    { title: "Users", href: "/template/users", icon: Users },
    { title: "Calendar", href: "/template/calendar", icon: CalendarDays },
    { title: "Inbox", href: "/template/inbox", icon: Mail },
    { title: "Billing", href: "/template/billing", icon: CreditCard },
    { title: "Settings", href: "/template/settings", icon: Settings },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex md:hidden">
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={() => setIsOpen(false)}
      />
      <div className="relative flex w-4/5 max-w-xs flex-1 flex-col bg-sidebar animate-slide-in-left">
        <div className="flex items-center justify-between border-b border-sidebar-border p-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">DashFlow</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <X className="h-5 w-5" />
            <span className="sr-only">Close</span>
          </Button>
        </div>
        <ScrollArea className="flex-1 py-6">
          <nav className="grid gap-2 px-4">
            {navItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
                    isActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "text-sidebar-foreground"
                  }`
                }
              >
                <item.icon className="h-5 w-5" />
                {item.title}
              </NavLink>
            ))}
          </nav>
        </ScrollArea>
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-sidebar-accent w-8 h-8 flex items-center justify-center text-sidebar-accent-foreground font-medium text-sm">
                AD
              </div>
              <div>
                <p className="font-medium text-sm">Admin User</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
