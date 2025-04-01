
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  ShoppingCart, 
  Menu, 
  X, 
  Search, 
  User, 
  Heart, 
  ChevronDown,
  Sun,
  Moon,
  Phone,
  MapPin,
  Mail
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/hooks/use-theme";

interface FrontendLayoutProps {
  children: React.ReactNode;
}

export function FrontendLayout({ children }: FrontendLayoutProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();

  // Handle scroll events for header visibility and styling
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 150) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      // Hide header when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const mainNavItems = [
    { title: "Home", href: "/template/frontend/ecommerce" },
    { 
      title: "Shop", 
      href: "/template/frontend/ecommerce/products",
      dropdown: [
        { title: "All Products", href: "/template/frontend/ecommerce/products" },
        { title: "New Arrivals", href: "/template/frontend/ecommerce/new-arrivals" },
        { title: "Best Sellers", href: "/template/frontend/ecommerce/best-sellers" },
        { title: "Sale", href: "/template/frontend/ecommerce/sale" },
      ]
    },
    { 
      title: "Categories", 
      href: "/template/frontend/ecommerce/categories",
      dropdown: [
        { title: "Electronics", href: "/template/frontend/ecommerce/categories/electronics" },
        { title: "Clothing", href: "/template/frontend/ecommerce/categories/clothing" },
        { title: "Home & Garden", href: "/template/frontend/ecommerce/categories/home" },
        { title: "Beauty", href: "/template/frontend/ecommerce/categories/beauty" },
      ]
    },
    { title: "Blog", href: "/template/frontend/cms" },
    { title: "About", href: "/template/frontend/about" },
    { title: "Contact", href: "/template/frontend/contact" },
  ];

  // Determine if a nav item is active
  const isActiveRoute = (href: string) => {
    if (href === "/template/frontend/ecommerce" && location.pathname === href) {
      return true;
    }
    return location.pathname.startsWith(href) && href !== "/template/frontend/ecommerce";
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar - Only visible on larger screens */}
      <div className="hidden md:block py-2 px-4 bg-muted dark:bg-muted/20 text-xs animate-fade-in">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <Phone className="h-3 w-3 mr-1" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-3 w-3 mr-1" />
              <span>support@example.com</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-3 w-3 mr-1" />
              <span>123 Main St, City, Country</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary transition-colors duration-200">Shipping</a>
            <a href="#" className="hover:text-primary transition-colors duration-200">FAQ</a>
            <a href="#" className="hover:text-primary transition-colors duration-200">Track Order</a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header 
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          isHeaderVisible ? "translate-y-0" : "-translate-y-full",
          isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-background"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 md:h-20 items-center justify-between">
            {/* Logo & Main Navigation */}
            <div className="flex items-center gap-6">
              <Link 
                to="/template/frontend/ecommerce" 
                className="font-bold text-xl md:text-2xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent transition-transform duration-300 hover:scale-105"
              >
                StoreFront
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-1">
                {mainNavItems.map((item) => !item.dropdown ? (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 hover:bg-muted",
                      isActiveRoute(item.href) && "text-primary"
                    )}
                  >
                    {item.title}
                  </Link>
                ) : (
                  <DropdownMenu key={item.href}>
                    <DropdownMenuTrigger asChild>
                      <button 
                        className={cn(
                          "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 hover:bg-muted",
                          isActiveRoute(item.href) && "text-primary"
                        )}
                      >
                        {item.title}
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 animate-fade-in">
                      {item.dropdown.map((subItem) => (
                        <DropdownMenuItem key={subItem.href} asChild>
                          <Link 
                            to={subItem.href}
                            className="cursor-pointer hover:bg-muted transition-colors w-full"
                          >
                            {subItem.title}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ))}
              </nav>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex rounded-full transition-all duration-300 hover:bg-muted"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Account */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full transition-all duration-300 hover:bg-muted"
              >
                <User className="h-5 w-5" />
                <span className="sr-only">Account</span>
              </Button>

              {/* Favorites */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="hidden sm:flex rounded-full transition-all duration-300 hover:bg-muted"
              >
                <Heart className="h-5 w-5" />
                <span className="sr-only">Favorites</span>
              </Button>

              {/* Cart */}
              <Button 
                variant="ghost" 
                size="icon"
                className="rounded-full transition-all duration-300 hover:bg-muted"
              >
                <div className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full flex items-center justify-center p-0 text-[10px]">
                    3
                  </Badge>
                </div>
                <span className="sr-only">Cart</span>
              </Button>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="lg:hidden rounded-full transition-all duration-300 hover:bg-muted"
                  >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full max-w-md">
                  <div className="h-full flex flex-col">
                    <div className="border-b py-4 flex items-center justify-between">
                      <Link 
                        to="/template/frontend/ecommerce" 
                        className="font-bold text-xl bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
                      >
                        StoreFront
                      </Link>
                      <ThemeToggle />
                    </div>
                    <nav className="flex-1 overflow-auto py-6">
                      <div className="relative mb-6">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search..." className="pl-10" />
                      </div>
                      <div className="space-y-1 px-1">
                        {mainNavItems.map((item) => (
                          <div key={item.href} className="mb-4">
                            <Link
                              to={item.href}
                              className={cn(
                                "flex items-center justify-between py-2 text-base font-medium transition-colors",
                                isActiveRoute(item.href) ? "text-primary" : "hover:text-primary"
                              )}
                            >
                              {item.title}
                              {item.dropdown && <ChevronDown className="h-4 w-4" />}
                            </Link>
                            
                            {item.dropdown && (
                              <div className="ml-4 mt-1 border-l-2 border-muted pl-4 space-y-1">
                                {item.dropdown.map((subItem) => (
                                  <Link
                                    key={subItem.href}
                                    to={subItem.href}
                                    className="block py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                                  >
                                    {subItem.title}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </nav>
                    <div className="border-t py-6">
                      <div className="space-y-3">
                        <Button asChild className="w-full" variant="outline">
                          <Link to="/template/frontend/account/login">
                            Sign In
                          </Link>
                        </Button>
                        <Button asChild className="w-full">
                          <Link to="/template/frontend/account/register">
                            Create Account
                          </Link>
                        </Button>
                      </div>
                      <div className="mt-6">
                        <div className="flex items-center justify-center gap-6 text-muted-foreground">
                          <a href="#" className="hover:text-primary transition-colors">
                            <Phone className="h-5 w-5" />
                          </a>
                          <a href="#" className="hover:text-primary transition-colors">
                            <Mail className="h-5 w-5" />
                          </a>
                          <a href="#" className="hover:text-primary transition-colors">
                            <MapPin className="h-5 w-5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className={cn(
            "py-4 border-t border-border transition-all duration-300 overflow-hidden",
            isSearchOpen ? "h-auto opacity-100" : "h-0 opacity-0"
          )}
        >
          <div className="container mx-auto px-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search for products, categories, or articles..."
                className="pl-10 pr-10"
                autoFocus={isSearchOpen}
              />
              <X
                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsSearchOpen(false)}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <p className="text-sm text-muted-foreground mr-2">Popular:</p>
              <Badge variant="secondary" className="cursor-pointer hover:bg-muted transition-colors">Summer Collection</Badge>
              <Badge variant="secondary" className="cursor-pointer hover:bg-muted transition-colors">New Arrivals</Badge>
              <Badge variant="secondary" className="cursor-pointer hover:bg-muted transition-colors">Sale Items</Badge>
              <Badge variant="secondary" className="cursor-pointer hover:bg-muted transition-colors">Accessories</Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 animate-fade-in">
        {children}
      </main>

      {/* Newsletter */}
      <section className="py-12 px-4 bg-muted/50 dark:bg-muted/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Join Our Newsletter</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Subscribe to get special offers, free giveaways, and exclusive deals.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <Input placeholder="Your email address" className="flex-1" />
            <Button className="transition-transform hover:scale-105">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background dark:bg-background/50">
        <div className="container mx-auto px-4 pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
              <h3 className="font-bold text-lg mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                StoreFront
              </h3>
              <p className="text-muted-foreground mb-4">
                Your one-stop shop for quality products and great deals.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full transition-transform hover:scale-110">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full transition-transform hover:scale-110">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full transition-transform hover:scale-110">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </Button>
              </div>
            </div>
            <div className="animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
              <h3 className="font-medium mb-4">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/template/frontend/ecommerce/products" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/ecommerce/categories" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/ecommerce/new-arrivals" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/ecommerce/sale" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Sale
                  </Link>
                </li>
              </ul>
            </div>
            <div className="animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/template/frontend/about" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/cms" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/careers" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/contact" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
              <h3 className="font-medium mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/template/frontend/help" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/shipping" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Shipping & Returns
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/account" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link to="/template/frontend/track-order" className="text-muted-foreground hover:text-primary transition-colors hover-link">
                    Track Your Order
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2023 StoreFront. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/template/frontend/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/template/frontend/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link to="/template/frontend/cookies" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
