
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  ChevronRight, 
  Star, 
  ShoppingCart, 
  Heart, 
  Eye, 
  TrendingUp, 
  Gift, 
  Truck, 
  Undo2,
  Check 
} from "lucide-react";
import { FrontendLayout } from "@/layouts/frontend-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Card, 
  CardContent, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

// Mock data for the store
const featuredProducts = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 249.99,
    comparePrice: 299.99,
    image: "/placeholder.svg",
    category: "Electronics",
    rating: 4.8,
    reviewCount: 156,
    isNew: true,
    badge: "New",
    colors: ["black", "white", "blue"],
  },
  {
    id: "2",
    name: "Designer Watch Collection",
    price: 199.99,
    comparePrice: 249.99,
    image: "/placeholder.svg",
    category: "Accessories",
    rating: 4.5,
    reviewCount: 89,
    isNew: false,
    badge: "Sale",
    colors: ["silver", "gold", "rose-gold"],
  },
  {
    id: "3",
    name: "Ultra Slim Laptop Pro",
    price: 1299.99,
    comparePrice: null,
    image: "/placeholder.svg",
    category: "Electronics",
    rating: 5.0,
    reviewCount: 42,
    isNew: true,
    badge: "New",
    colors: ["space-gray", "silver"],
  },
  {
    id: "4",
    name: "Premium Leather Wallet",
    price: 59.99,
    comparePrice: 79.99,
    image: "/placeholder.svg",
    category: "Accessories",
    rating: 4.3,
    reviewCount: 67,
    isNew: false,
    badge: "Sale",
    colors: ["brown", "black", "tan"],
  },
  {
    id: "5",
    name: "Smart Home Speaker",
    price: 129.99,
    comparePrice: 149.99,
    image: "/placeholder.svg",
    category: "Electronics",
    rating: 4.7,
    reviewCount: 123,
    isNew: false,
    badge: null,
    colors: ["black", "white", "gray"],
  },
  {
    id: "6",
    name: "Fitness Tracking Watch",
    price: 89.99,
    comparePrice: null,
    image: "/placeholder.svg",
    category: "Fitness",
    rating: 4.6,
    reviewCount: 114,
    isNew: false,
    badge: null,
    colors: ["black", "blue", "red"],
  },
  {
    id: "7",
    name: "Designer Sunglasses",
    price: 159.99,
    comparePrice: 199.99,
    image: "/placeholder.svg",
    category: "Accessories",
    rating: 4.4,
    reviewCount: 98,
    isNew: false,
    badge: "Sale",
    colors: ["black", "tortoise", "clear"],
  },
  {
    id: "8",
    name: "Noise-Cancelling Earbuds",
    price: 149.99,
    comparePrice: null,
    image: "/placeholder.svg",
    category: "Electronics",
    rating: 4.9,
    reviewCount: 76,
    isNew: true,
    badge: "New",
    colors: ["black", "white", "green"],
  },
];

const categories = [
  {
    id: "electronics",
    name: "Electronics",
    image: "/placeholder.svg",
    productCount: 128,
  },
  {
    id: "clothing",
    name: "Clothing",
    image: "/placeholder.svg",
    productCount: 256,
  },
  {
    id: "home-garden",
    name: "Home & Garden",
    image: "/placeholder.svg",
    productCount: 189,
  },
  {
    id: "beauty",
    name: "Beauty",
    image: "/placeholder.svg",
    productCount: 145,
  },
  {
    id: "sports",
    name: "Sports",
    image: "/placeholder.svg",
    productCount: 112,
  },
  {
    id: "toys",
    name: "Toys & Games",
    image: "/placeholder.svg",
    productCount: 98,
  },
];

const brands = [
  { id: "1", name: "Brand One", logo: "/placeholder.svg" },
  { id: "2", name: "Brand Two", logo: "/placeholder.svg" },
  { id: "3", name: "Brand Three", logo: "/placeholder.svg" },
  { id: "4", name: "Brand Four", logo: "/placeholder.svg" },
  { id: "5", name: "Brand Five", logo: "/placeholder.svg" },
  { id: "6", name: "Brand Six", logo: "/placeholder.svg" },
];

// Product rating component
const ProductRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
  return (
    <div className="flex items-center">
      <div className="flex mr-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${
              i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            } ${i === Math.floor(rating) && rating % 1 > 0 ? "half-filled" : ""}`}
          />
        ))}
      </div>
      <span className="text-xs text-muted-foreground">({reviewCount})</span>
    </div>
  );
};

// Product card component with hover effects
const ProductCard = ({ product }: { product: typeof featuredProducts[0] }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Card 
      className="overflow-hidden group transition-all duration-300 hover:shadow-lg border border-border/50 h-full flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden pt-[100%]">
        {product.badge && (
          <Badge 
            className="absolute top-2 left-2 z-10" 
            variant={product.badge === "Sale" ? "destructive" : "default"}
          >
            {product.badge}
          </Badge>
        )}
        
        <img
          src={product.image}
          alt={product.name}
          className="absolute top-0 left-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex gap-2">
            <Button 
              size="icon" 
              variant="secondary" 
              className="h-9 w-9 rounded-full bg-white/90 text-black hover:bg-primary hover:text-primary-foreground transition-transform hover:scale-110"
              title="Quick view"
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="h-9 w-9 rounded-full bg-white/90 text-black hover:bg-primary hover:text-primary-foreground transition-transform hover:scale-110"
              title="Add to wishlist"
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="h-9 w-9 rounded-full bg-white/90 text-black hover:bg-primary hover:text-primary-foreground transition-transform hover:scale-110"
              title="Add to cart"
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <CardContent className="flex-grow pt-4">
        <div className="text-sm text-muted-foreground mb-1">{product.category}</div>
        <Link to={`/template/frontend/ecommerce/products/${product.id}`}>
          <h3 className="font-medium line-clamp-2 hover:text-primary transition-colors duration-200 group-hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2">
          <ProductRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>
      </CardContent>
      
      <CardFooter className="flex items-center justify-between pt-0">
        <div className="flex items-baseline gap-2">
          <span className="font-semibold">${product.price.toFixed(2)}</span>
          {product.comparePrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.comparePrice.toFixed(2)}
            </span>
          )}
        </div>
        
        <div className="flex">
          {product.colors.map((color) => (
            <div
              key={color}
              title={color}
              className="h-4 w-4 rounded-full border border-border/50 ml-1 hover:scale-125 transition-transform cursor-pointer"
              style={{ 
                backgroundColor: color === 'gold' ? '#FFD700' : 
                              color === 'rose-gold' ? '#B76E79' : 
                              color === 'space-gray' ? '#535353' : 
                              color === 'tortoise' ? '#704214' : 
                              color === 'clear' ? 'transparent' : 
                              color === 'tan' ? '#D2B48C' : color 
              }}
            />
          ))}
        </div>
      </CardFooter>
    </Card>
  );
};

// Category card component with hover effect
const CategoryCard = ({ category }: { category: typeof categories[0] }) => {
  return (
    <Link to={`/template/frontend/ecommerce/categories/${category.id}`}>
      <Card className="overflow-hidden group transition-all duration-300 hover:shadow-md border border-border/50 h-full">
        <div className="relative overflow-hidden pt-[75%]">
          <img
            src={category.image}
            alt={category.name}
            className="absolute top-0 left-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
            <div className="text-white">
              <h3 className="font-medium text-lg group-hover:text-primary transition-colors">{category.name}</h3>
              <p className="text-white/80 text-sm">{category.productCount} products</p>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

// Brand logo component
const BrandLogo = ({ brand }: { brand: typeof brands[0] }) => {
  return (
    <div className="p-4 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110">
      <img src={brand.logo} alt={brand.name} className="h-12 object-contain" />
    </div>
  );
};

// Main component
const EcommerceFrontend = () => {
  return (
    <FrontendLayout>
      {/* Hero Banner */}
      <section className="relative overflow-hidden">
        <div className="h-[60vh] md:h-[70vh] flex items-center bg-gradient-to-r from-gray-900 to-gray-800">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="/placeholder.svg"
              alt="Hero Background"
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-xl animate-slide-in-up">
              <Badge className="mb-4">New Collection</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
                Discover Premium Quality Products
              </h1>
              <p className="text-lg text-white/80 mb-8">
                Shop the latest trends with free shipping and returns on all orders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="transition-transform hover:scale-105">
                  Shop Now
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 transition-transform hover:scale-105">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center gap-4 p-4 transition-transform hover:translate-y-[-5px]">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Truck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">On all orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 transition-transform hover:translate-y-[-5px]">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Undo2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium">Easy Returns</h3>
                <p className="text-sm text-muted-foreground">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 transition-transform hover:translate-y-[-5px]">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Check className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium">Quality Guarantee</h3>
                <p className="text-sm text-muted-foreground">Premium products only</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 transition-transform hover:translate-y-[-5px]">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Gift className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-medium">Special Offers</h3>
                <p className="text-sm text-muted-foreground">Exclusive deals & discounts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div className="animate-fade-in">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Handpicked premium products for you</p>
            </div>
            <Button 
              variant="outline" 
              className="mt-4 md:mt-0 flex items-center gap-2 group transition-premium"
              asChild
            >
              <Link to="/template/frontend/ecommerce/products">
                View All Products
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product, index) => (
              <div 
                key={product.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-lg group h-[300px]">
              <div className="absolute inset-0">
                <img 
                  src="/placeholder.svg" 
                  alt="New Arrivals" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center p-8">
                  <div className="max-w-xs animate-slide-in-left">
                    <Badge className="mb-2">New Collection</Badge>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Summer Essentials</h3>
                    <p className="text-white/80 mb-4">Discover our latest arrivals perfect for the sunny days ahead.</p>
                    <Button className="transition-premium">
                      Shop New Arrivals
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative overflow-hidden rounded-lg group h-[300px]">
              <div className="absolute inset-0">
                <img 
                  src="/placeholder.svg" 
                  alt="Special Offer" 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center p-8">
                  <div className="max-w-xs animate-slide-in-right">
                    <Badge variant="destructive" className="mb-2">Limited Time</Badge>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Sale Up To 50% Off</h3>
                    <p className="text-white/80 mb-4">Special offers on selected items this week only. Don't miss out!</p>
                    <Button className="transition-premium">
                      Shop The Sale
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Top Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Shop by Category</h2>
              <p className="text-muted-foreground">Explore our wide range of categories</p>
            </div>
            <Button 
              variant="outline" 
              className="mt-4 md:mt-0 flex items-center gap-2 group transition-premium"
              asChild
            >
              <Link to="/template/frontend/ecommerce/categories">
                View All Categories
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {categories.slice(0, 6).map((category, index) => (
              <div 
                key={category.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CategoryCard category={category} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Trending Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold">Trending Now</h2>
          </div>
          
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredProducts.slice(0, 6).map((product) => (
                <CarouselItem key={product.id} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-end gap-2 mt-6">
              <CarouselPrevious className="relative inset-0 translate-y-0 h-9 w-9" />
              <CarouselNext className="relative inset-0 translate-y-0 h-9 w-9" />
            </div>
          </Carousel>
        </div>
      </section>
      
      {/* Brands Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Our Brands</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              We partner with the best brands to bring you premium products
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {brands.map((brand) => (
              <BrandLogo key={brand.id} brand={brand} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">What Our Customers Say</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Read testimonials from our satisfied customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="glass hover:shadow-lg transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="mb-6 italic">
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. 
                    Praesent eget metus in nisi feugiat tincidunt a in eros."
                  </p>
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-primary/20 mr-3"></div>
                    <div>
                      <p className="font-medium">Customer Name</p>
                      <p className="text-xs text-muted-foreground">Verified Buyer</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Instagram Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Follow Us on Instagram</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              @storefrontshop • Tag us in your photos for a chance to be featured
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className="relative aspect-square overflow-hidden group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <img 
                  src="/placeholder.svg" 
                  alt="Instagram post" 
                  className="object-cover h-full w-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link to="#" className="text-white hover:text-primary">
                    <Eye className="h-6 w-6" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FrontendLayout>
  );
};

export default EcommerceFrontend;
