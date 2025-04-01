
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ChevronRight, 
  Calendar, 
  User, 
  Clock, 
  Search,
  Tag,
  TrendingUp,
  MessageSquare,
  ArrowRight
} from "lucide-react";
import { FrontendLayout } from "@/layouts/frontend-layout";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

// Mock data for the CMS
const featuredArticles = [
  {
    id: "1",
    title: "Understanding Modern Web Development Frameworks",
    summary: "An in-depth exploration of today's most popular web development frameworks and how they compare.",
    content: "Web development has evolved significantly over the past decade...",
    publishedAt: "2023-05-15T10:00:00Z",
    readTime: "8 min read",
    category: "Web Development",
    image: "/placeholder.svg",
    tags: ["JavaScript", "Frameworks", "React", "Vue"],
    author: {
      id: "author-1",
      name: "Alex Morgan",
      avatar: "/placeholder.svg",
      role: "Senior Developer"
    },
    featured: true,
    comments: 24,
  },
  {
    id: "2",
    title: "The Future of AI in Creative Industries",
    summary: "How artificial intelligence is transforming design, content creation, and artistic expression.",
    content: "Artificial intelligence is no longer just a tool for data analysis...",
    publishedAt: "2023-05-10T08:30:00Z",
    readTime: "6 min read",
    category: "Artificial Intelligence",
    image: "/placeholder.svg",
    tags: ["AI", "Design", "Creativity", "Technology"],
    author: {
      id: "author-2",
      name: "Jamie Smith",
      avatar: "/placeholder.svg",
      role: "AI Researcher"
    },
    featured: true,
    comments: 18,
  },
  {
    id: "3",
    title: "Sustainable Tech: Building Eco-Friendly Digital Products",
    summary: "Best practices for reducing the environmental impact of websites and applications.",
    content: "As climate concerns grow, the tech industry is increasingly focusing on its carbon footprint...",
    publishedAt: "2023-05-08T14:15:00Z",
    readTime: "5 min read",
    category: "Sustainability",
    image: "/placeholder.svg",
    tags: ["Green Tech", "Sustainability", "Best Practices"],
    author: {
      id: "author-3",
      name: "Pat Johnson",
      avatar: "/placeholder.svg",
      role: "Sustainability Advocate"
    },
    featured: true,
    comments: 12,
  },
];

const recentArticles = [
  {
    id: "4",
    title: "Getting Started with React Hooks",
    summary: "A comprehensive guide to React's hooks API and how to use it effectively.",
    publishedAt: "2023-05-07T10:00:00Z",
    readTime: "7 min read",
    category: "React",
    image: "/placeholder.svg",
    author: {
      id: "author-1",
      name: "Alex Morgan",
      avatar: "/placeholder.svg",
    },
    comments: 15,
  },
  {
    id: "5",
    title: "CSS Grid vs Flexbox: When to Use Which",
    summary: "Understanding the strengths and use cases for modern CSS layout techniques.",
    publishedAt: "2023-05-06T08:30:00Z",
    readTime: "5 min read",
    category: "CSS",
    image: "/placeholder.svg",
    author: {
      id: "author-4",
      name: "Riley Cooper",
      avatar: "/placeholder.svg",
    },
    comments: 9,
  },
  {
    id: "6",
    title: "TypeScript Best Practices in 2023",
    summary: "Latest strategies for making the most of TypeScript in your projects.",
    publishedAt: "2023-05-05T14:15:00Z",
    readTime: "9 min read",
    category: "TypeScript",
    image: "/placeholder.svg",
    author: {
      id: "author-5",
      name: "Taylor Wilson",
      avatar: "/placeholder.svg",
    },
    comments: 21,
  },
  {
    id: "7",
    title: "Building Accessible UIs with ARIA",
    summary: "How to use ARIA attributes to create truly inclusive web experiences.",
    publishedAt: "2023-05-04T11:45:00Z",
    readTime: "6 min read",
    category: "Accessibility",
    image: "/placeholder.svg",
    author: {
      id: "author-6",
      name: "Jordan Lee",
      avatar: "/placeholder.svg",
    },
    comments: 7,
  },
  {
    id: "8",
    title: "Optimizing React Performance",
    summary: "Techniques for identifying and fixing performance bottlenecks in React applications.",
    publishedAt: "2023-05-03T09:20:00Z",
    readTime: "8 min read",
    category: "React",
    image: "/placeholder.svg",
    author: {
      id: "author-7",
      name: "Casey Martin",
      avatar: "/placeholder.svg",
    },
    comments: 14,
  },
  {
    id: "9",
    title: "Introduction to Web Components",
    summary: "Understanding the basics of native web components and how they compare to framework components.",
    publishedAt: "2023-05-02T13:10:00Z",
    readTime: "7 min read",
    category: "Web Development",
    image: "/placeholder.svg",
    author: {
      id: "author-1",
      name: "Alex Morgan",
      avatar: "/placeholder.svg",
    },
    comments: 11,
  },
];

const categories = [
  { name: "Web Development", count: 24 },
  { name: "JavaScript", count: 18 },
  { name: "React", count: 15 },
  { name: "CSS", count: 12 },
  { name: "TypeScript", count: 9 },
  { name: "Accessibility", count: 7 },
  { name: "Performance", count: 6 },
  { name: "Artificial Intelligence", count: 5 },
];

const tags = [
  { name: "JavaScript", count: 28 },
  { name: "React", count: 23 },
  { name: "CSS", count: 19 },
  { name: "TypeScript", count: 16 },
  { name: "Frameworks", count: 15 },
  { name: "Best Practices", count: 14 },
  { name: "Vue", count: 10 },
  { name: "Angular", count: 8 },
  { name: "Performance", count: 7 },
  { name: "Accessibility", count: 6 },
  { name: "AI", count: 5 },
  { name: "Design", count: 4 },
];

const authors = [
  {
    id: "author-1",
    name: "Alex Morgan",
    avatar: "/placeholder.svg",
    role: "Senior Developer",
    bio: "Full-stack developer with 10+ years of experience, specializing in React and Node.js.",
    articles: 12,
  },
  {
    id: "author-2",
    name: "Jamie Smith",
    avatar: "/placeholder.svg",
    role: "AI Researcher",
    bio: "Researcher focused on the intersection of AI and creative technologies.",
    articles: 8,
  },
  {
    id: "author-3",
    name: "Pat Johnson",
    avatar: "/placeholder.svg",
    role: "Sustainability Advocate",
    bio: "Passionate about creating environmentally sustainable digital solutions.",
    articles: 6,
  },
  {
    id: "author-4",
    name: "Riley Cooper",
    avatar: "/placeholder.svg",
    role: "UX Engineer",
    bio: "Specializing in user experience design and frontend implementation.",
    articles: 9,
  },
];

// Featured Article Card
const FeaturedArticleCard = ({ article }: { article: typeof featuredArticles[0] }) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  return (
    <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-lg group border border-border/50">
      <div className="relative">
        <div className="aspect-[16/9] overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary">{article.category}</Badge>
        </div>
      </div>
      
      <CardContent className="pt-6">
        <Link to={`/template/frontend/cms/article/${article.id}`}>
          <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {article.summary}
        </p>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center">
            <Calendar className="mr-1 h-4 w-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center">
            <Clock className="mr-1 h-4 w-4" />
            <span>{article.readTime}</span>
          </div>
          <div className="flex items-center">
            <MessageSquare className="mr-1 h-4 w-4" />
            <span>{article.comments} comments</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border border-primary/20">
            <AvatarImage src={article.author.avatar} alt={article.author.name} />
            <AvatarFallback>{article.author.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium leading-none">{article.author.name}</p>
            <p className="text-sm text-muted-foreground">{article.author.role}</p>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0">
        <Button 
          variant="outline" 
          className="w-full mt-2 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          asChild
        >
          <Link to={`/template/frontend/cms/article/${article.id}`}>
            Read Article
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

// Article Card
const ArticleCard = ({ article }: { article: typeof recentArticles[0] }) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  return (
    <Card className="overflow-hidden flex flex-col md:flex-row h-full transition-all duration-300 hover:shadow-md group border border-border/50">
      <div className="md:w-1/3 relative">
        <div className="aspect-[4/3] md:h-full overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="absolute top-2 left-2">
          <Badge className="bg-primary/80 text-xs">{article.category}</Badge>
        </div>
      </div>
      
      <div className="md:w-2/3 p-5 flex flex-col">
        <div className="mb-2 flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center">
            <Calendar className="mr-1 h-3 w-3" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center">
            <Clock className="mr-1 h-3 w-3" />
            <span>{article.readTime}</span>
          </div>
        </div>
        
        <Link to={`/template/frontend/cms/article/${article.id}`}>
          <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        
        <p className="text-muted-foreground mb-3 line-clamp-2 text-sm flex-grow">
          {article.summary}
        </p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarImage src={article.author.avatar} alt={article.author.name} />
              <AvatarFallback>{article.author.name.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <span className="text-sm">{article.author.name}</span>
          </div>
          
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MessageSquare className="h-3 w-3" />
            <span>{article.comments}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

// Author Card
const AuthorCard = ({ author }: { author: typeof authors[0] }) => {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-md group border border-border/50">
      <CardContent className="pt-6 text-center">
        <Avatar className="h-20 w-20 mx-auto mb-4 border-2 border-primary/20">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.name.substring(0, 2)}</AvatarFallback>
        </Avatar>
        
        <h3 className="font-bold mb-1 group-hover:text-primary transition-colors">
          {author.name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3">{author.role}</p>
        
        <p className="text-sm text-center mb-4">{author.bio}</p>
        
        <div className="text-sm text-muted-foreground mb-4">
          {author.articles} articles published
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          asChild
        >
          <Link to={`/template/frontend/cms/author/${author.id}`}>
            View Profile
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

// Main component
const CMSFrontend = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  return (
    <FrontendLayout>
      {/* Hero Section */}
      <section className="py-16 md:py-24 relative overflow-hidden bg-muted/30 dark:bg-muted/10">
        <div className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent" />
          <div className="h-full w-full flex items-center justify-center">
            <div className="h-96 w-96 rounded-full bg-primary/10 filter blur-[100px] transform translate-x-1/4" />
            <div className="h-96 w-96 rounded-full bg-primary/5 filter blur-[120px] absolute -bottom-20 -left-20" />
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">
              Insights on Web Development & Technology
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Expert articles, guides, and tutorials to help you master modern web development.
            </p>
            
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search articles, topics, or keywords..." 
                className="pl-10 h-12 rounded-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button 
                className="absolute right-1 top-1/2 transform -translate-y-1/2 rounded-full px-4 transition-transform hover:scale-105"
                size="sm"
              >
                Search
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              <span className="text-sm text-muted-foreground">Popular:</span>
              {tags.slice(0, 5).map((tag) => (
                <Badge 
                  key={tag.name} 
                  variant="secondary" 
                  className="hover:bg-primary/10 cursor-pointer transition-colors"
                >
                  {tag.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Articles */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div className="animate-fade-in">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 flex items-center gap-2">
                <span className="bg-primary/10 text-primary h-8 w-8 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-4 w-4" />
                </span>
                Featured Articles
              </h2>
              <p className="text-muted-foreground">Handpicked content by our editors</p>
            </div>
            
            <Button 
              variant="outline" 
              className="mt-4 md:mt-0 flex items-center gap-2 group transition-premium"
              asChild
            >
              <Link to="/template/frontend/cms">
                View All Articles
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article, index) => (
              <div 
                key={article.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FeaturedArticleCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Latest Articles & Sidebar */}
      <section className="py-16 bg-muted/30 dark:bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-8 animate-fade-in">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Latest Articles</h2>
                
                <div className="space-y-6">
                  {recentArticles.slice(0, 5).map((article, index) => (
                    <div 
                      key={article.id} 
                      className="animate-fade-in" 
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <ArticleCard article={article} />
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-center mt-8">
                  <Button 
                    variant="outline" 
                    className="group transition-premium"
                    asChild
                  >
                    <Link to="/template/frontend/cms">
                      Load More Articles
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="space-y-8 animate-slide-in-right">
              {/* About Blog */}
              <Card className="hover:shadow-md transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>About This Blog</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Our blog is dedicated to exploring the latest trends, best practices, and innovative 
                    techniques in web development and technology.
                  </p>
                  <p className="text-muted-foreground">
                    Join our community of developers, designers, and tech enthusiasts to stay 
                    up-to-date with the rapidly evolving digital landscape.
                  </p>
                </CardContent>
              </Card>
              
              {/* Categories */}
              <Card className="hover:shadow-md transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Tag className="h-5 w-5 text-primary" />
                    Categories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {categories.map((category) => (
                      <div key={category.name} className="flex justify-between items-center group">
                        <Link 
                          to={`/template/frontend/cms/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                          className="flex-1 py-2 hover:text-primary transition-colors hover-link"
                        >
                          {category.name}
                        </Link>
                        <Badge variant="outline" className="bg-muted/50">
                          {category.count}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              {/* Tags Cloud */}
              <Card className="hover:shadow-md transition-shadow duration-300">
                <CardHeader>
                  <CardTitle>Popular Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Link 
                        key={tag.name} 
                        to={`/template/frontend/cms/tag/${tag.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <Badge 
                          variant="outline" 
                          className="bg-muted/50 hover:bg-primary/10 transition-colors cursor-pointer"
                        >
                          {tag.name} ({tag.count})
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              {/* Newsletter */}
              <Card className="hover:shadow-md transition-shadow duration-300 bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5">
                <CardHeader>
                  <CardTitle>Subscribe to Our Newsletter</CardTitle>
                  <CardDescription>Get the latest articles straight to your inbox</CardDescription>
                </CardHeader>
                <CardContent>
                  <Input placeholder="Your email address" className="mb-3" />
                  <Button className="w-full transition-transform hover:scale-105">Subscribe</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Browse by Category */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our curated collection of articles organized by topic
            </p>
          </div>
          
          <Tabs defaultValue="web-development" className="animate-fade-in">
            <TabsList className="w-full flex overflow-x-auto scrollbar-hide mb-8 h-auto p-1 bg-transparent space-x-2 flex-nowrap justify-start sm:justify-center">
              {categories.slice(0, 6).map((category) => (
                <TabsTrigger 
                  key={category.name} 
                  value={category.name.toLowerCase().replace(/\s+/g, '-')}
                  className="flex-shrink-0 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4 py-2 transition-all"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {categories.slice(0, 6).map((category) => (
              <TabsContent 
                key={category.name} 
                value={category.name.toLowerCase().replace(/\s+/g, '-')}
                className="animate-fade-in"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recentArticles.slice(0, 3).map((article) => (
                    <FeaturedArticleCard 
                      key={article.id} 
                      article={{
                        ...article,
                        category: category.name,
                        author: {
                          ...article.author,
                          role: authors.find(a => a.id === article.author.id)?.role || "Author"
                        },
                        featured: true,
                      }} 
                    />
                  ))}
                </div>
                <div className="text-center mt-8">
                  <Button 
                    variant="outline" 
                    className="group"
                    asChild
                  >
                    <Link to={`/template/frontend/cms/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      See All {category.name} Articles
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
      
      {/* Meet Our Authors */}
      <section className="py-16 bg-muted/30 dark:bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Meet Our Authors</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Expert writers sharing their knowledge and insights
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {authors.map((author, index) => (
              <div 
                key={author.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AuthorCard author={author} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden bg-gradient-to-r from-primary/10 via-primary/5 to-transparent hover:shadow-lg transition-all duration-300">
            <CardContent className="p-8 md:p-12">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Want to Contribute?</h2>
                <p className="text-muted-foreground mb-8">
                  Share your expertise with our growing community. We're always looking for talented writers to join our team.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Button size="lg" className="transition-premium animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    Become a Writer
                  </Button>
                  <Button variant="outline" size="lg" className="transition-premium animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    Learn More
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </FrontendLayout>
  );
};

export default CMSFrontend;
