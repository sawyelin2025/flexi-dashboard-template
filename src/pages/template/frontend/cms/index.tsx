
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search, Calendar, Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FrontendLayout } from "@/layouts/frontend-layout";

const featuredArticles = [
  {
    id: 1,
    title: "The Ultimate Guide to Modern Web Design Trends in 2023",
    excerpt: "Discover the latest web design trends that are shaping the digital landscape this year.",
    image: "https://images.unsplash.com/photo-1481487196290-c152efe083f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Design",
    date: "June 12, 2023",
    author: {
      name: "Alex Morgan",
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    readTime: "8 min read",
    featured: true
  },
  {
    id: 2,
    title: "How AI is Transforming Content Creation and Marketing",
    excerpt: "Artificial Intelligence tools are revolutionizing the way brands create and distribute content. Here's what you need to know.",
    image: "https://images.unsplash.com/photo-1685094488368-3fb0bec19ac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Technology",
    date: "May 28, 2023",
    author: {
      name: "Sophia Chen",
      avatar: "https://i.pravatar.cc/150?img=5"
    },
    readTime: "6 min read",
    featured: true
  },
  {
    id: 3,
    title: "Sustainable Business Practices: A Guide for Small Businesses",
    excerpt: "Implementing eco-friendly practices isn't just good for the planet—it's good for business too.",
    image: "https://images.unsplash.com/photo-1538356111053-58910cc9170e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Business",
    date: "June 5, 2023",
    author: {
      name: "Miguel Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=68"
    },
    readTime: "10 min read",
    featured: true
  }
];

const recentArticles = [
  {
    id: 4,
    title: "10 Productivity Tools Every Remote Team Should Use",
    excerpt: "Boost your team's efficiency with these essential productivity tools designed for remote work.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Productivity",
    date: "June 18, 2023",
    author: {
      name: "Jordan Lee",
      avatar: "https://i.pravatar.cc/150?img=33"
    },
    readTime: "7 min read"
  },
  {
    id: 5,
    title: "The Psychology of Color in Marketing and Branding",
    excerpt: "How different colors affect consumer behavior and how to use this knowledge in your branding strategy.",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
    category: "Marketing",
    date: "June 15, 2023",
    author: {
      name: "Emma Wilson",
      avatar: "https://i.pravatar.cc/150?img=16"
    },
    readTime: "9 min read"
  },
  {
    id: 6,
    title: "Getting Started with Sustainable Investing: A Beginner's Guide",
    excerpt: "Learn how to align your investments with your values and make a positive impact while growing your wealth.",
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Finance",
    date: "June 10, 2023",
    author: {
      name: "David Chang",
      avatar: "https://i.pravatar.cc/150?img=12"
    },
    readTime: "8 min read"
  },
  {
    id: 7,
    title: "The Future of E-commerce: Trends to Watch in 2023 and Beyond",
    excerpt: "Stay ahead of the curve with these emerging e-commerce trends that are shaping the future of online retail.",
    image: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1332&q=80",
    category: "E-commerce",
    date: "June 8, 2023",
    author: {
      name: "Lisa Johnson",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    readTime: "11 min read"
  }
];

const categories = [
  { name: "All Articles", value: "all" },
  { name: "Technology", value: "technology" },
  { name: "Design", value: "design" },
  { name: "Business", value: "business" },
  { name: "Marketing", value: "marketing" },
  { name: "Finance", value: "finance" }
];

export default function CMSFrontend() {
  return (
    <FrontendLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Insights & Inspiration
            </h1>
            <p className="text-muted-foreground text-lg mb-6 max-w-2xl mx-auto">
              The latest articles, insights, and resources to help you build and grow in today's digital world.
            </p>
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search articles, topics, or authors" 
                className="pl-10"
              />
            </div>
          </div>
        </div>
        
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <Button 
              key={category.value} 
              variant={category.value === "all" ? "default" : "outline"} 
              size="sm"
              className="mb-2"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Featured Articles */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <Link 
                key={article.id} 
                to={`/template/frontend/cms/article/${article.id}`}
                className="group"
              >
                <Card className="overflow-hidden h-full transition-all duration-200 hover:shadow-md hover:border-primary/30">
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-5">
                    <Badge variant="outline" className="mb-2">{article.category}</Badge>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-2 mb-4">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={article.author.avatar} alt={article.author.name} />
                          <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{article.author.name}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        {article.date}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Articles */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Recent Articles</h2>
            <Link to="/template/frontend/cms/articles">
              <Button variant="ghost" className="group">
                View All <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentArticles.map((article) => (
              <Link 
                key={article.id} 
                to={`/template/frontend/cms/article/${article.id}`}
                className="group"
              >
                <Card className="flex flex-col sm:flex-row h-full overflow-hidden transition-all duration-200 hover:shadow-md hover:border-primary/30">
                  <div className="sm:w-1/3 aspect-video sm:aspect-square overflow-hidden bg-muted">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:w-2/3 p-5 flex flex-col">
                    <Badge variant="outline" className="w-fit mb-2">{article.category}</Badge>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-2 mb-3 flex-grow">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7">
                          <AvatarImage src={article.author.avatar} alt={article.author.name} />
                          <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{article.author.name}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Eye className="h-3 w-3 mr-1" />
                        {article.readTime}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="rounded-lg bg-muted p-8 text-center mb-8">
          <h2 className="text-2xl font-semibold mb-2">Join Our Newsletter</h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Get the latest articles, resources and insights directly to your inbox every week.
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
