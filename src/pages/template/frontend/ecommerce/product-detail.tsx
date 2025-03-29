
import React from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronRight, Minus, Plus, ShoppingCart, Heart, Share2, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { FrontendLayout } from "@/layouts/frontend-layout";

// Mock product data
const product = {
  id: 1,
  name: "Leather Backpack",
  price: 129.99,
  ratings: 4.5,
  reviewCount: 127,
  description: "Premium quality leather backpack with multiple compartments. Perfect for daily use, work, school or travel. Made with genuine leather and high-quality zippers for durability.",
  features: [
    "Made with genuine leather",
    "Water-resistant finish",
    "Multiple compartments",
    "Padded laptop sleeve",
    "Adjustable shoulder straps",
    "1 year warranty"
  ],
  specifications: {
    "Material": "Genuine Leather",
    "Dimensions": "16.5 x 11.8 x 5.9 inches",
    "Weight": "2.2 pounds",
    "Color": "Brown",
    "Capacity": "22 liters",
    "Warranty": "1 year limited warranty"
  },
  images: [
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80",
    "https://images.unsplash.com/photo-1622560480654-d96214fdc887?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1176&q=80",
    "https://images.unsplash.com/photo-1622560481156-01fc7e1693e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1176&q=80",
  ],
  stock: 15,
  category: "Accessories",
};

// Similar products
const similarProducts = [
  {
    id: 5,
    name: "Designer Sunglasses",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
    category: "Accessories",
  },
  {
    id: 7,
    name: "Leather Wallet",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80",
    category: "Accessories",
  },
  {
    id: 8,
    name: "Canvas Tote Bag",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1622560481156-01fc7e1693e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1176&q=80",
    category: "Accessories",
  },
];

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = React.useState(1);
  const [selectedImage, setSelectedImage] = React.useState(0);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <FrontendLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center mb-6 text-sm">
          <Link to="/template/frontend/ecommerce" className="text-muted-foreground hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
          <Link to="/template/frontend/ecommerce/products" className="text-muted-foreground hover:text-foreground">
            Products
          </Link>
          <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
          <Link to={`/template/frontend/ecommerce/category/${product.category.toLowerCase()}`} className="text-muted-foreground hover:text-foreground">
            {product.category}
          </Link>
          <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
          <span className="font-medium">{product.name}</span>
        </div>

        {/* Product Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg bg-muted">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name} 
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex gap-4 overflow-auto pb-1">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden ${selectedImage === index ? 'ring-2 ring-primary' : 'ring-1 ring-border'}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} ${index + 1}`} 
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="outline" className="mb-2">{product.category}</Badge>
              <h1 className="text-3xl font-bold">{product.name}</h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.ratings)
                          ? "fill-yellow-400 text-yellow-400"
                          : i < product.ratings
                          ? "fill-yellow-400/50 text-yellow-400"
                          : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.ratings} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</div>
            
            <p className="text-muted-foreground">{product.description}</p>

            <Separator />

            {/* Quantity Selector */}
            <div>
              <h3 className="font-medium mb-2">Quantity:</h3>
              <div className="flex items-center">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleIncrement}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <span className="ml-4 text-sm text-muted-foreground">
                  {product.stock} available
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1" size="lg">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="mr-2 h-5 w-5" />
                Wishlist
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Share2 className="h-5 w-5" />
                <span className="sr-only">Share</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="features" className="mb-12">
          <TabsList className="mb-4 w-full sm:w-auto">
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="features" className="space-y-4">
            <h3 className="text-lg font-semibold">Product Features</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <div className="mr-2 mt-1 h-2 w-2 rounded-full bg-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="specifications">
            <h3 className="text-lg font-semibold mb-4">Product Specifications</h3>
            <div className="space-y-2">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-2 border-b">
                  <div className="font-medium">{key}</div>
                  <div className="sm:col-span-2">{value}</div>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="reviews">
            <h3 className="text-lg font-semibold mb-4">Customer Reviews</h3>
            <p className="text-muted-foreground">This is a template for product reviews.</p>
          </TabsContent>
        </Tabs>

        {/* Similar Products */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Similar Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {similarProducts.map((product) => (
              <Link 
                key={product.id} 
                to={`/template/frontend/ecommerce/products/${product.id}`}
                className="group"
              >
                <div className="border rounded-lg overflow-hidden h-full transition-all duration-200 hover:shadow-md hover:border-primary/30">
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="text-primary font-semibold mt-1">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </FrontendLayout>
  );
}
