
import { useState } from "react";
import { Eye, FileEdit, Filter, MoreHorizontal, Plus, Search, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  lastUpdated: string;
};

const ProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Mock data
  const products: Product[] = [
    {
      id: 1,
      name: "Wireless Earbuds",
      category: "Electronics",
      price: 89.99,
      stock: 145,
      status: "In Stock",
      lastUpdated: "2023-07-15",
    },
    {
      id: 2,
      name: "Smart Watch",
      category: "Electronics",
      price: 199.99,
      stock: 87,
      status: "In Stock",
      lastUpdated: "2023-07-12",
    },
    {
      id: 3,
      name: "Running Shoes",
      category: "Clothing",
      price: 129.99,
      stock: 64,
      status: "Low Stock",
      lastUpdated: "2023-07-10",
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      category: "Electronics",
      price: 79.99,
      stock: 52,
      status: "Low Stock",
      lastUpdated: "2023-07-08",
    },
    {
      id: 5,
      name: "Yoga Mat",
      category: "Fitness",
      price: 45.99,
      stock: 37,
      status: "Low Stock",
      lastUpdated: "2023-07-05",
    },
    {
      id: 6,
      name: "Coffee Maker",
      category: "Home",
      price: 149.99,
      stock: 0,
      status: "Out of Stock",
      lastUpdated: "2023-07-03",
    },
    {
      id: 7,
      name: "Desk Lamp",
      category: "Home",
      price: 39.99,
      stock: 82,
      status: "In Stock",
      lastUpdated: "2023-06-30",
    },
    {
      id: 8,
      name: "Leather Wallet",
      category: "Accessories",
      price: 29.99,
      stock: 123,
      status: "In Stock",
      lastUpdated: "2023-06-28",
    },
  ];

  // Filter products based on search term and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories for the filter dropdown
  const categories = [...new Set(products.map((product) => product.category))];

  // Function to get status badge color
  const getStatusColor = (status: string) => {
    if (status === "In Stock") return "bg-green-500";
    if (status === "Low Stock") return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Products</CardTitle>
            <CardDescription>Manage your product inventory</CardDescription>
          </div>
          <Button className="sm:self-end">
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-categories">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="rounded-md border">
          <div className="relative w-full overflow-auto">
            <table className="w-full caption-bottom text-sm">
              <thead className="bg-muted/50">
                <tr className="border-b">
                  <th className="h-12 px-4 text-left align-middle font-medium">ID</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Name</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Category</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Price</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Stock</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Last Updated</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b">
                    <td className="p-4 align-middle">{product.id}</td>
                    <td className="p-4 align-middle font-medium">{product.name}</td>
                    <td className="p-4 align-middle">{product.category}</td>
                    <td className="p-4 align-middle">${product.price.toFixed(2)}</td>
                    <td className="p-4 align-middle">{product.stock}</td>
                    <td className="p-4 align-middle">
                      <Badge variant="secondary" className={getStatusColor(product.status)}>
                        {product.status}
                      </Badge>
                    </td>
                    <td className="p-4 align-middle">{product.lastUpdated}</td>
                    <td className="p-4 align-middle">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="cursor-pointer">
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer">
                            <FileEdit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600 cursor-pointer">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductsPage;
