
import React from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Calendar, Clock, Share2, Bookmark, Heart, MessageSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { FrontendLayout } from "@/layouts/frontend-layout";

// Mock article data
const article = {
  id: 1,
  title: "The Ultimate Guide to Modern Web Design Trends in 2023",
  content: [
    "In the ever-evolving world of web design, staying current with the latest trends isn't just about aesthetics—it's about creating functional, engaging, and accessible digital experiences. As we move through 2023, several design trends have emerged that blend innovation with usability, pushing the boundaries of what's possible on the web.",
    "Minimalism continues to dominate, but with a twist. Designers are now incorporating more personality through subtle animations, micro-interactions, and thoughtful typography choices. The focus remains on clean layouts and intuitive navigation, but with elements that create memorable experiences.",
    "Dark mode is no longer just an alternative option—it's becoming a standard feature. Not only does it reduce eye strain and conserve battery life on mobile devices, but it also provides opportunities for creative contrast and visual hierarchy.",
    "3D elements and immersive experiences are making websites more engaging than ever. With improvements in browser capabilities and internet speeds, designers can now incorporate sophisticated 3D models, animations, and even augmented reality features without sacrificing performance.",
    "Accessibility is finally getting the attention it deserves. Inclusive design practices ensure that websites are usable by people of all abilities. This includes considerations for color contrast, keyboard navigation, screen reader compatibility, and more.",
    "Responsive design has evolved beyond just adapting to different screen sizes. Today's responsive websites provide contextually relevant experiences based on user behavior, location, and device capabilities.",
    "Sustainability in web design is an emerging concern. As awareness of the internet's environmental impact grows, designers are finding ways to create more energy-efficient websites through optimized images, efficient code, and thoughtful use of video and animation.",
    "As you plan your next web project, consider how these trends align with your brand values and user needs. Remember that the most effective designs are those that balance innovation with usability, creating experiences that are both cutting-edge and intuitive.",
  ],
  image: "https://images.unsplash.com/photo-1481487196290-c152efe083f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
  category: "Design",
  date: "June 12, 2023",
  author: {
    name: "Alex Morgan",
    bio: "Alex is a senior UX designer with over 10 years of experience working with tech startups and enterprise clients.",
    avatar: "https://i.pravatar.cc/150?img=11"
  },
  readTime: "8 min read",
  tags: ["Web Design", "UI/UX", "Design Trends", "Technology"],
  relatedArticles: [
    {
      id: 8,
      title: "Color Psychology: How to Choose the Right Palette for Your Website",
      excerpt: "Learn how color choices affect user perception and engagement on your website.",
      image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
      category: "Design",
      date: "May 30, 2023"
    },
    {
      id: 9,
      title: "Optimizing Website Performance: A Technical Guide",
      excerpt: "Practical strategies to improve loading times and overall website performance.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      category: "Technology",
      date: "June 5, 2023"
    },
    {
      id: 10,
      title: "The Rise of No-Code Design Tools",
      excerpt: "How no-code platforms are changing the way websites and applications are built.",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      category: "Technology",
      date: "June 8, 2023"
    }
  ]
};

export default function ArticleDetail() {
  const { id } = useParams();
  
  return (
    <FrontendLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center mb-6 text-sm">
          <Link to="/template/frontend/cms" className="text-muted-foreground hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
          <Link to="/template/frontend/cms/articles" className="text-muted-foreground hover:text-foreground">
            Articles
          </Link>
          <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
          <Link 
            to={`/template/frontend/cms/category/${article.category.toLowerCase()}`} 
            className="text-muted-foreground hover:text-foreground"
          >
            {article.category}
          </Link>
          <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
          <span className="font-medium">{article.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <article className="bg-card rounded-lg border border-border overflow-hidden">
              {/* Featured Image */}
              <div className="aspect-video overflow-hidden bg-muted">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6 sm:p-8">
                {/* Article Header */}
                <div className="mb-6">
                  <Badge variant="outline" className="mb-3">{article.category}</Badge>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                    {article.title}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={article.author.avatar} alt={article.author.name} />
                        <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span>{article.author.name}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="mr-1 h-4 w-4" />
                      {article.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1 h-4 w-4" />
                      {article.readTime}
                    </div>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                {/* Article Content */}
                <div className="prose prose-lg max-w-none">
                  {article.content.map((paragraph, index) => (
                    <p key={index} className="mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                {/* Tags */}
                <div className="mt-8">
                  <h3 className="font-medium mb-2">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>
                
                {/* Article Actions */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm">
                      <Heart className="mr-1 h-4 w-4" />
                      Like
                    </Button>
                    <Button variant="outline" size="sm">
                      <Bookmark className="mr-1 h-4 w-4" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="mr-1 h-4 w-4" />
                      Share
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MessageSquare className="mr-1 h-4 w-4" />
                    Comments (0)
                  </Button>
                </div>
              </div>
            </article>
            
            {/* Author Bio */}
            <div className="mt-8 p-6 bg-card rounded-lg border border-border">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={article.author.avatar} alt={article.author.name} />
                  <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">About {article.author.name}</h3>
                  <p className="text-muted-foreground mt-1">{article.author.bio}</p>
                  <Button variant="outline" size="sm" className="mt-3">
                    View all articles
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Related Articles */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {article.relatedArticles.map((related) => (
                    <Link 
                      key={related.id} 
                      to={`/template/frontend/cms/article/${related.id}`}
                      className="group"
                    >
                      <Card className="transition-all duration-200 hover:border-primary/30">
                        <div className="flex gap-3">
                          <div className="w-1/3 aspect-square overflow-hidden rounded-l-lg">
                            <img 
                              src={related.image} 
                              alt={related.title} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <CardContent className="p-3 w-2/3">
                            <Badge variant="outline" className="mb-1 text-xs">{related.category}</Badge>
                            <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
                              {related.title}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">{related.date}</p>
                          </CardContent>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
              
              {/* Newsletter */}
              <div className="mt-8 p-5 bg-muted rounded-lg border border-border">
                <h3 className="font-semibold text-lg mb-2">Subscribe to Our Newsletter</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get the latest articles and resources sent to your inbox.
                </p>
                <div className="space-y-2">
                  <Input placeholder="Your email address" />
                  <Button className="w-full">Subscribe</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FrontendLayout>
  );
}
