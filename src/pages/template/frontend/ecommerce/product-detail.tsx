
import React, { useState } from "react";
import { FrontendLayout } from "@/layouts/frontend-layout";
import { Link, useParams } from "react-router-dom";
import { 
  Star, 
  ChevronLeft, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Heart, 
  Share2, 
  Check, 
  Truck,
  ShieldCheck,
  Undo2,
  Info
} from "lucide-react";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { MotionDiv } from "@/components/ui/motion";

// Types for related products
type RelatedProduct = {
  id: string;
  name: string;
  price: number;
  comparePrice: number | null;
  image: string;
  rating: number;
  reviewCount: number;
};

// Types for reviews
type Review = {
  id: string;
  user: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
  avatar: string;
};

// Types for product color
type ProductColor = {
  name: string;
  value: string;
  inStock: boolean;
};

// Type for the entire product
type ProductType = {
  id: string;
  name: string;
  description: string;
  price: number;
  comparePrice: number | null;
  discountPercentage: number;
  stockStatus: string;
  sku: string;
  brand: string;
  category: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  images: string[];
  colors: ProductColor[];
  features: string[];
  specifications: Record<string, string>;
  relatedProducts: RelatedProduct[];
  reviews: Review[];
};

// Mock product data
const product: ProductType = {
  id: "1",
  name: "Premium Wireless Headphones",
  description: "High-quality wireless headphones with noise-cancellation technology. Experience crystal-clear sound and ultimate comfort with these premium headphones.",
  price: 249.99,
  comparePrice: 299.99,
  discountPercentage: 17,
  stockStatus: "In Stock",
  sku: "WH-PREMIUM-001",
  brand: "AudioTech",
  category: "Electronics",
  tags: ["headphones", "wireless", "noise-cancellation", "bluetooth"],
  rating: 4.8,
  reviewCount: 156,
  images: [
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
  ],
  colors: [
    { name: "Black", value: "#000000", inStock: true },
    { name: "White", value: "#FFFFFF", inStock: true },
    { name: "Blue", value: "#0000FF", inStock: false },
  ],
  features: [
    "Active Noise Cancellation",
    "40-hour Battery Life",
    "Bluetooth 5.0 Technology",
    "Built-in Microphone",
    "Cushioned Ear Cups",
    "Foldable Design"
  ],
  specifications: {
    "Bluetooth Version": "5.0",
    "Battery Life": "Up to 40 hours",
    "Charging Time": "2 hours",
    "Driver Size": "40mm",
    "Frequency Response": "20Hz - 20kHz",
    "Impedance": "32 Ohms",
    "Weight": "250g",
    "Warranty": "2 Years"
  },
  relatedProducts: [
    {
      id: "2",
      name: "Wireless Earbuds Pro",
      price: 129.99,
      comparePrice: 149.99,
      image: "/placeholder.svg",
      rating: 4.5,
      reviewCount: 89,
    },
    {
      id: "3",
      name: "Premium Bluetooth Speaker",
      price: 199.99,
      comparePrice: null,
      image: "/placeholder.svg",
      rating: 4.7,
      reviewCount: 112,
    },
    {
      id: "4",
      name: "Audio Dock Station",
      price: 79.99,
      comparePrice: 99.99,
      image: "/placeholder.svg",
      rating: 4.3,
      reviewCount: 67,
    },
    {
      id: "5",
      name: "Studio-Quality Microphone",
      price: 149.99,
      comparePrice: null,
      image: "/placeholder.svg",
      rating: 4.9,
      reviewCount: 42,
    }
  ],
  reviews: [
    {
      id: "1",
      user: "John D.",
      date: "2023-04-15",
      rating: 5,
      title: "Exceptional sound quality",
      comment: "These headphones exceeded my expectations. The sound is crisp and clear, and the noise cancellation works perfectly in loud environments. Battery life is impressive too!",
      avatar: "/placeholder.svg"
    },
    {
      id: "2",
      user: "Sarah M.",
      date: "2023-03-22",
      rating: 4,
      title: "Great headphones, but a bit heavy",
      comment: "The sound quality is amazing and I love the battery life. My only complaint is that they get a bit uncomfortable after wearing them for several hours.",
      avatar: "/placeholder.svg"
    },
    {
      id: "3",
      user: "Robert J.",
      date: "2023-03-10",
      rating: 5,
      title: "Best headphones I've ever owned",
      comment: "The noise cancellation is incredible. I use these for work calls and listening to music, and they perform flawlessly in both scenarios. Worth every penny!",
      avatar: "/placeholder.svg"
    }
  ]
};

// Product rating component
const ProductRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
  return (
    <div className="flex items-center">
      <div className="flex mr-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
        {rating.toFixed(1)} ({reviewCount} reviews)
      </span>
    </div>
  );
};

// Related product card
const RelatedProductCard = ({ product }: { product: RelatedProduct }) => {
  return (
    <Card className="hover:shadow-md transition-all duration-300 group">
      <CardContent className="p-4">
        <div className="relative overflow-hidden aspect-square mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <div className="mt-1 mb-2 flex text-xs">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${
                i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
              }`}
            />
          ))}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-semibold">${product.price.toFixed(2)}</span>
          {product.comparePrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.comparePrice.toFixed(2)}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const [activeColor, setActiveColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Handle quantity change
  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <FrontendLayout>
      <div className="bg-muted/30 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm">
            <Link to="/template/frontend/ecommerce" className="text-muted-foreground hover:text-foreground">
              Home
            </Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <Link to="/template/frontend/ecommerce/products" className="text-muted-foreground hover:text-foreground">
              Products
            </Link>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-foreground">Premium Wireless Headphones</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6 animate-fade-in">
          <Button 
            variant="ghost" 
            size="sm" 
            className="group transition-all duration-300 hover:-translate-x-1"
            asChild
          >
            <Link to="/template/frontend/ecommerce">
              <ChevronLeft className="mr-1 h-4 w-4 transition-transform group-hover:scale-125" />
              <span>Back to Products</span>
            </Link>
          </Button>
        </div>
        
        {/* Product Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          {/* Product Images */}
          <div className="animate-fade-in">
            <div className="sticky top-24">
              <div className="relative aspect-square mb-4 overflow-hidden rounded-lg border border-border/50">
                <img
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {product.comparePrice && (
                  <Badge variant="destructive" className="absolute top-4 left-4">
                    Save {product.discountPercentage}%
                  </Badge>
                )}
              </div>
              
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`aspect-square overflow-hidden rounded-md border ${
                      activeImage === index 
                        ? "border-primary ring-2 ring-primary/20" 
                        : "border-border/50 hover:border-primary/50"
                    } transition-all duration-200`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${product.name} - Image ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Product Info */}
          <div>
            <MotionDiv type="slideInFromRight">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                    {product.brand}
                  </Badge>
                  <Badge variant="outline" className="bg-muted">
                    {product.category}
                  </Badge>
                  <Badge className={product.stockStatus === "In Stock" ? "bg-green-500" : "bg-amber-500"}>
                    {product.stockStatus}
                  </Badge>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold mb-3">
                  {product.name}
                </h1>
                
                <div className="mb-4">
                  <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
                </div>
                
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
                  {product.comparePrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ${product.comparePrice.toFixed(2)}
                    </span>
                  )}
                </div>
                
                <p className="text-muted-foreground mb-6">{product.description}</p>
                
                <Separator className="my-6" />
                
                {/* Color Selection */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Color: <span className="text-primary">{activeColor.name}</span></h3>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <TooltipProvider key={color.name}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 ${
                                activeColor.name === color.name 
                                  ? "border-primary ring-2 ring-primary/30" 
                                  : "border-border"
                              } ${!color.inStock ? "opacity-50 cursor-not-allowed" : ""}`}
                              style={{ backgroundColor: color.value }}
                              onClick={() => color.inStock && setActiveColor(color)}
                              disabled={!color.inStock}
                            >
                              {activeColor.name === color.name && (
                                <Check className={`h-5 w-5 m-auto ${color.name === 'White' ? 'text-black' : 'text-white'}`} />
                              )}
                            </button>
                          </TooltipTrigger>
                          <TooltipContent>
                            {color.name} {!color.inStock && "- Out of Stock"}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ))}
                  </div>
                </div>
                
                {/* Quantity Selector */}
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Quantity:</h3>
                  <div className="flex items-center">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 rounded-l-md rounded-r-none"
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <div className="h-9 px-4 border-y flex items-center justify-center min-w-[3rem]">
                      {quantity}
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-9 w-9 rounded-r-md rounded-l-none"
                      onClick={incrementQuantity}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <Button 
                    size="lg" 
                    className="flex-1 gap-2 transition-transform hover:scale-105"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="gap-2 transition-transform hover:scale-105"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                    {isWishlisted ? "Added to Wishlist" : "Add to Wishlist"}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="transition-transform hover:scale-105 rounded-full"
                  >
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
                
                {/* Product Meta */}
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>SKU: <span className="text-foreground">{product.sku}</span></div>
                  <div>Brand: <span className="text-foreground">{product.brand}</span></div>
                  <div>
                    Category: <Link to={`/template/frontend/ecommerce/categories`} className="text-primary hover:underline">{product.category}</Link>
                  </div>
                  <div>
                    Tags: {product.tags.map((tag, i) => (
                      <React.Fragment key={tag}>
                        <Link to={`/template/frontend/ecommerce/products?tag=${tag}`} className="text-primary hover:underline">
                          {tag}
                        </Link>
                        {i < product.tags.length - 1 && ", "}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </MotionDiv>
            
            {/* Shipping & Returns */}
            <MotionDiv type="fadeIn" delay={0.3}>
              <div className="mt-8 space-y-4">
                <div className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                  <Truck className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium">Free Shipping</p>
                    <p className="text-sm text-muted-foreground">Free standard shipping on orders over $50</p>
                  </div>
                </div>
                
                <div className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                  <Undo2 className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium">Easy Returns</p>
                    <p className="text-sm text-muted-foreground">30-day hassle-free returns</p>
                  </div>
                </div>
                
                <div className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <p className="font-medium">Secure Payments</p>
                    <p className="text-sm text-muted-foreground">All payments are secured and encrypted</p>
                  </div>
                </div>
              </div>
            </MotionDiv>
          </div>
        </div>
        
        {/* Product Tabs */}
        <MotionDiv type="fadeIn">
          <div className="mb-16">
            <Tabs defaultValue="features">
              <TabsList className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex h-auto p-0 bg-transparent">
                <TabsTrigger 
                  value="features" 
                  className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none data-[state=active]:shadow-none px-4 py-2 data-[state=active]:font-medium"
                >
                  Features
                </TabsTrigger>
                <TabsTrigger 
                  value="specifications" 
                  className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none data-[state=active]:shadow-none px-4 py-2 data-[state=active]:font-medium"
                >
                  Specifications
                </TabsTrigger>
                <TabsTrigger 
                  value="reviews" 
                  className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none data-[state=active]:shadow-none px-4 py-2 data-[state=active]:font-medium"
                >
                  Reviews ({product.reviews.length})
                </TabsTrigger>
              </TabsList>
              <Separator className="mt-0 mb-6" />
              
              <TabsContent value="features" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Key Features</h3>
                    <ul className="space-y-2">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="aspect-video rounded-lg overflow-hidden">
                    <img 
                      src="/placeholder.svg" 
                      alt="Product Features" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="specifications" className="mt-6">
                <h3 className="text-xl font-bold mb-4">Technical Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                  {Object.entries(product.specifications).map(([key, value], index) => (
                    <div 
                      key={key}
                      className="py-3 border-b border-border/50 flex justify-between items-center"
                    >
                      <span className="font-medium">{key}</span>
                      <span className="text-muted-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <div className="bg-muted/50 p-6 rounded-lg">
                      <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-5 w-5 ${
                                  i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="font-bold">{product.rating.toFixed(1)}/5</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">Based on {product.reviewCount} reviews</p>
                        
                        <div className="space-y-2">
                          {[5, 4, 3, 2, 1].map((star) => {
                            const percentage = (
                              product.reviews.filter((r) => Math.floor(r.rating) === star).length / 
                              product.reviews.length
                            ) * 100;
                            
                            return (
                              <div key={star} className="flex items-center gap-2">
                                <div className="flex items-center w-12">
                                  <span>{star}</span>
                                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400 ml-1" />
                                </div>
                                <div className="h-2 bg-muted flex-1 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-yellow-400 rounded-full" 
                                    style={{ width: `${percentage}%` }}
                                  ></div>
                                </div>
                                <span className="text-xs w-8 text-right">{Math.round(percentage)}%</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      
                      <Button className="w-full transition-transform hover:scale-105">Write a Review</Button>
                    </div>
                  </div>
                  
                  <div className="md:col-span-2 space-y-4">
                    {product.reviews.map((review) => (
                      <Card key={review.id} className="hover:shadow-md transition-all duration-300">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full overflow-hidden bg-muted">
                                <img 
                                  src={review.avatar} 
                                  alt={review.user} 
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-medium">{review.user}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(review.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </p>
                              </div>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          
                          <h4 className="font-medium mb-2">{review.title}</h4>
                          <p className="text-muted-foreground">{review.comment}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </MotionDiv>
        
        {/* FAQs */}
        <MotionDiv type="fadeIn" delay={0.2}>
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              Frequently Asked Questions
            </h2>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="hover:text-primary transition-colors text-left">
                  How long is the battery life?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  The battery lasts up to 40 hours on a single charge. With quick charging, you can get 4 hours of playback with just 10 minutes of charging.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger className="hover:text-primary transition-colors text-left">
                  Is the noise cancellation adjustable?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes, the noise cancellation has three modes: High, Low, and Transparency mode. You can adjust it through the app or using the button on the headphones.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger className="hover:text-primary transition-colors text-left">
                  Can I connect to multiple devices at once?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes, these headphones support multi-point connection, allowing you to connect to two devices simultaneously and switch between them seamlessly.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4">
                <AccordionTrigger className="hover:text-primary transition-colors text-left">
                  Are spare parts available for purchase?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Yes, we offer replacement ear cushions, cables, and other accessories on our website. All parts come with a 6-month warranty.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-5">
                <AccordionTrigger className="hover:text-primary transition-colors text-left">
                  What's included in the box?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  The package includes the headphones, a carrying case, a USB-C charging cable, a 3.5mm audio cable for wired connection, and a user manual.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </MotionDiv>
        
        {/* Related Products */}
        <MotionDiv type="fadeIn" delay={0.3}>
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {product.relatedProducts.map((relatedProduct) => (
                  <CarouselItem key={relatedProduct.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/4 p-1">
                    <Link to={`/template/frontend/ecommerce/products/${relatedProduct.id}`}>
                      <RelatedProductCard product={relatedProduct} />
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-end gap-2 mt-6">
                <CarouselPrevious className="relative inset-0 translate-y-0 h-9 w-9" />
                <CarouselNext className="relative inset-0 translate-y-0 h-9 w-9" />
              </div>
            </Carousel>
          </div>
        </MotionDiv>
      </div>
    </FrontendLayout>
  );
};

export default ProductDetail;
