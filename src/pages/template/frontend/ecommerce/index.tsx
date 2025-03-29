
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search, ShoppingCart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FrontendLayout } from "@/layouts/frontend-layout";

const products = [
  {
    id: 1,
    name: "Leather Backpack",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
    category: "Accessories",
    featured: true,
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80",
    category: "Electronics",
    featured: true,
  },
  {
    id: 3,
    name: "Wireless Earbuds",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Electronics",
    featured: true,
  },
  {
    id: 4,
    name: "Summer T-Shirt",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
    category: "Clothing",
    featured: false,
  },
  {
    id: 5,
    name: "Designer Sunglasses",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
    category: "Accessories",
    featured: true,
  },
  {
    id: 6,
    name: "Denim Jacket",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
    category: "Clothing",
    featured: false,
  },
];

const categories = [
  { name: "All Categories", value: "all" },
  { name: "Electronics", value: "electronics" },
  { name: "Clothing", value: "clothing" },
  { name: "Accessories", value: "accessories" },
  { name: "Home & Living", value: "home" },
];

export default function EcommerceFrontend() {
  return (
    <FrontendLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-primary/90 to-primary mb-10">
          <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,#fff)]"></div>
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-12">
            <div className="max-w-xl">
              <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                Summer Collection 2023
              </h1>
              <p className="text-white/90 text-lg mb-6">
                Discover our latest products with up to 40% discount
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Shop Now
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  View Collection
                </Button>
              </div>
            </div>
            <div className="hidden md:block w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1523381294911-8d3cead13475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                alt="Summer Collection" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search products" 
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button 
                key={category.value} 
                variant={category.value === "all" ? "default" : "outline"} 
                size="sm"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Featured Products</h2>
            <Link to="/template/frontend/ecommerce/products">
              <Button variant="ghost" className="group">
                View All <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.filter(p => p.featured).map((product) => (
              <Link 
                key={product.id} 
                to={`/template/frontend/ecommerce/products/${product.id}`}
                className="group"
              >
                <Card className="overflow-hidden h-full transition-all duration-200 hover:shadow-md hover:border-primary/30">
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <Badge variant="outline" className="mb-2">{product.category}</Badge>
                        <h3 className="font-medium">{product.name}</h3>
                        <p className="text-primary font-semibold mt-1">${product.price.toFixed(2)}</p>
                      </div>
                      <Button size="icon" variant="ghost" className="rounded-full">
                        <ShoppingCart className="h-5 w-5" />
                        <span className="sr-only">Add to cart</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Categories Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.slice(1).map((category, index) => (
              <div 
                key={category.value}
                className="group relative h-60 overflow-hidden rounded-lg bg-muted"
              >
                <img 
                  src={`https://source.unsplash.com/random/300x400?${category.value}`} 
                  alt={category.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
                    <Link to={`/template/frontend/ecommerce/category/${category.value}`}>
                      <Button variant="outline" className="text-white border-white hover:bg-white/20">
                        Shop Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="rounded-lg bg-muted p-8 text-center mb-8">
          <h2 className="text-2xl font-semibold mb-2">Subscribe to Our Newsletter</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Get the latest updates, deals and exclusive offers directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <Input placeholder="Your email address" className="flex-1" />
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
    </FrontendLayout>
  );
}
