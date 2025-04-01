
import React, { useState } from "react";
import { FrontendLayout } from "@/layouts/frontend-layout";
import { useParams } from "react-router-dom";
import { 
  ChevronLeft, 
  Heart, 
  MessageCircle, 
  Share2, 
  Calendar, 
  User, 
  Clock, 
  BookOpen,
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Added missing import
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

// Mock article data
const article = {
  id: "1",
  title: "Understanding Modern Web Development Frameworks",
  summary: "An in-depth exploration of today's most popular web development frameworks and how they compare.",
  content: `
    <p>Web development has evolved significantly over the past decade. The days of creating websites with just HTML, CSS, and vanilla JavaScript are largely behind us. Modern web applications demand more sophisticated tools and frameworks to handle complex user interfaces, state management, and performance optimization.</p>
    
    <h2>The Rise of Component-Based Architectures</h2>
    
    <p>One of the most significant shifts in modern web development has been the move toward component-based architectures. Frameworks like React, Vue, and Angular have popularized this approach, allowing developers to build encapsulated, reusable UI elements.</p>
    
    <p>Components make it easier to:</p>
    
    <ul>
      <li>Maintain and update code</li>
      <li>Share UI elements across different parts of an application</li>
      <li>Test individual parts of the interface</li>
      <li>Collaborate across larger development teams</li>
    </ul>
    
    <p>This paradigm shift has fundamentally changed how we think about building for the web.</p>
    
    <h2>State Management Solutions</h2>
    
    <p>As applications grow in complexity, managing state becomes increasingly challenging. Various solutions have emerged to address this problem:</p>
    
    <ul>
      <li><strong>Redux</strong>: Offers a predictable state container with a strict unidirectional data flow</li>
      <li><strong>MobX</strong>: Provides a more flexible, reactive approach to state management</li>
      <li><strong>Context API</strong>: React's built-in solution for passing data through the component tree</li>
      <li><strong>Zustand</strong>: A minimalistic state management solution gaining popularity</li>
    </ul>
    
    <p>Each approach has its strengths and ideal use cases, with the best choice depending on the specific requirements of your project.</p>
    
    <h2>Build Tools and Developer Experience</h2>
    
    <p>The tooling around web development has also evolved substantially. Modern developers rely on:</p>
    
    <ul>
      <li>Bundlers like Webpack, Rollup, and increasingly Vite</li>
      <li>Transpilers such as Babel to use next-generation JavaScript features</li>
      <li>TypeScript for type safety</li>
      <li>ESLint and Prettier for code quality and formatting</li>
    </ul>
    
    <p>These tools have significantly improved developer experience, allowing teams to focus more on building features rather than configuration and setup.</p>
    
    <h2>Looking Forward</h2>
    
    <p>The web development landscape continues to evolve rapidly. Areas to watch include:</p>
    
    <ul>
      <li>Server components and partial hydration techniques</li>
      <li>Edge computing and distributed rendering</li>
      <li>WebAssembly for performance-critical applications</li>
      <li>AI-assisted coding and development</li>
    </ul>
    
    <p>As these technologies mature, they'll shape the next generation of web applications and development practices.</p>
  `,
  publishedAt: "2023-05-15T10:00:00Z",
  readTime: "8 min read",
  category: "Web Development",
  tags: ["JavaScript", "Frameworks", "React", "Vue", "Frontend"],
  author: {
    id: "author-1",
    name: "Alex Morgan",
    avatar: "/placeholder.svg",
    bio: "Senior Frontend Developer with 10+ years of experience building modern web applications."
  },
  featuredImage: "/placeholder.svg",
  comments: 24,
  likes: 156
};

// Mock related articles
const relatedArticles = [
  {
    id: "2",
    title: "Getting Started with React Hooks",
    summary: "A comprehensive guide to React's hooks API and how to use it effectively.",
    featuredImage: "/placeholder.svg",
    publishedAt: "2023-05-10T08:30:00Z",
    author: {
      name: "Jamie Smith",
      avatar: "/placeholder.svg"
    }
  },
  {
    id: "3",
    title: "CSS Grid vs Flexbox: When to Use Which",
    summary: "Understanding the strengths and use cases for modern CSS layout techniques.",
    featuredImage: "/placeholder.svg",
    publishedAt: "2023-05-08T14:15:00Z",
    author: {
      name: "Pat Johnson",
      avatar: "/placeholder.svg"
    }
  },
  {
    id: "4",
    title: "TypeScript Best Practices in 2023",
    summary: "Latest strategies for making the most of TypeScript in your projects.",
    featuredImage: "/placeholder.svg",
    publishedAt: "2023-05-05T11:45:00Z",
    author: {
      name: "Taylor Wilson",
      avatar: "/placeholder.svg"
    }
  }
];

const ArticleDetail = () => {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <FrontendLayout>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center animate-fade-in">
          <Button variant="ghost" size="sm" className="group transition-all duration-300 hover:-translate-x-1">
            <ChevronLeft className="mr-1 h-4 w-4 transition-transform group-hover:scale-125" />
            <span>Back to Articles</span>
          </Button>
        </div>

        {/* Article Header */}
        <div className="mb-8 animate-slide-in-up">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary/90 to-primary/80 bg-clip-text text-transparent">{article.title}</h1>
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
            <div className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center">
              <Clock className="mr-2 h-4 w-4" />
              <span>{article.readTime}</span>
            </div>
            <div className="flex items-center">
              <BookOpen className="mr-2 h-4 w-4" />
              <span>{article.category}</span>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 animate-fade-in">
            <div className="relative aspect-[16/9] mb-8 overflow-hidden rounded-xl">
              <img
                src={article.featuredImage}
                alt={article.title}
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Author info */}
            <div className="flex items-center mb-8 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-300">
              <Avatar className="h-12 w-12 mr-4 border-2 border-primary/20">
                <AvatarImage src={article.author.avatar} alt={article.author.name} />
                <AvatarFallback>{article.author.name.substring(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">{article.author.name}</div>
                <div className="text-sm text-muted-foreground">{article.author.bio}</div>
              </div>
            </div>
            
            {/* Article Text */}
            <div 
              className="prose prose-lg max-w-none dark:prose-invert mb-8 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
            
            {/* Tags */}
            <div className="mb-8">
              <h3 className="text-lg font-medium mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {article.tags.map(tag => (
                  <Button key={tag} variant="outline" size="sm" className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                    {tag}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center gap-4 my-8">
              <Button 
                variant="outline" 
                size="sm"
                className={`rounded-full flex gap-2 transition-all duration-300 hover:scale-105 ${isLiked ? 'text-red-500 hover:text-red-600' : ''}`}
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-red-500' : ''} transition-transform hover:scale-125`} />
                <span>{isLiked ? article.likes + 1 : article.likes} Likes</span>
              </Button>
              <Button variant="outline" size="sm" className="rounded-full flex gap-2 transition-all duration-300 hover:scale-105">
                <MessageCircle className="h-4 w-4 transition-transform hover:scale-125" />
                <span>{article.comments} Comments</span>
              </Button>
              <Button variant="outline" size="sm" className="rounded-full flex gap-2 transition-all duration-300 hover:scale-105">
                <Share2 className="h-4 w-4 transition-transform hover:scale-125" />
                <span>Share</span>
              </Button>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8 animate-slide-in-right">
            {/* Search */}
            <Card className="hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle>Search Articles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." className="pl-9" />
                </div>
              </CardContent>
            </Card>
            
            {/* Related Articles */}
            <Card className="hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle>Related Articles</CardTitle>
                <CardDescription>You might also like these</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {relatedArticles.map(article => (
                  <div key={article.id} className="group">
                    <h3 className="font-medium mb-1 group-hover:text-primary transition-colors duration-300">
                      {article.title}
                    </h3>
                    <div className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={article.author.avatar} alt={article.author.name} />
                        <AvatarFallback>{article.author.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <span>{article.author.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{article.summary}</p>
                    <Separator className="my-4" />
                  </div>
                ))}
                <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                  View All Articles
                </Button>
              </CardContent>
            </Card>
            
            {/* Newsletter */}
            <Card className="hover:shadow-md transition-shadow duration-300">
              <CardHeader>
                <CardTitle>Subscribe</CardTitle>
                <CardDescription>Get the latest articles in your inbox</CardDescription>
              </CardHeader>
              <CardContent>
                <Input placeholder="Your email" className="mb-3" />
                <Button className="w-full transition-transform hover:scale-105">Subscribe</Button>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Comments Section - Just placeholder for now */}
        <div className="mt-12 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6">Comments</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <MessageCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">Join the Conversation</h3>
                <p className="text-muted-foreground mb-4">
                  Be the first to comment on this article
                </p>
                <Button className="transition-transform hover:scale-105">
                  Add a Comment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </FrontendLayout>
  );
};

export default ArticleDetail;
