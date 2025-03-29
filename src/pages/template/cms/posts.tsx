import { useState } from "react";
import { Circle, Edit, Eye, Filter, MoreHorizontal, Plus, Search, Trash } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type Post = {
  id: number;
  title: string;
  slug: string;
  category: string;
  status: "Published" | "Draft" | "Scheduled";
  date: string;
  author: string;
  comments: number;
};

const PostsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Mock data
  const posts: Post[] = [
    {
      id: 1,
      title: "10 Tips for Better Content Creation",
      slug: "/blog/10-tips-better-content-creation",
      category: "Content Strategy",
      status: "Published",
      date: "2023-07-12",
      author: "John Smith",
      comments: 15,
    },
    {
      id: 2,
      title: "The Future of Web Design",
      slug: "/blog/future-web-design",
      category: "Design",
      status: "Published",
      date: "2023-07-10",
      author: "Emily Johnson",
      comments: 8,
    },
    {
      id: 3,
      title: "How to Improve Your SEO in 2023",
      slug: "/blog/improve-seo-2023",
      category: "SEO",
      status: "Published",
      date: "2023-07-05",
      author: "Michael Brown",
      comments: 12,
    },
    {
      id: 4,
      title: "Building Responsive Website Layouts",
      slug: "/blog/responsive-website-layouts",
      category: "Development",
      status: "Draft",
      date: "2023-07-03",
      author: "Sarah Wilson",
      comments: 0,
    },
    {
      id: 5,
      title: "Understanding Web Accessibility",
      slug: "/blog/web-accessibility",
      category: "Development",
      status: "Published",
      date: "2023-06-28",
      author: "John Smith",
      comments: 5,
    },
    {
      id: 6,
      title: "Social Media Strategy for Small Businesses",
      slug: "/blog/social-media-small-business",
      category: "Marketing",
      status: "Published",
      date: "2023-06-25",
      author: "Emily Johnson",
      comments: 10,
    },
    {
      id: 7,
      title: "Introduction to JavaScript Frameworks",
      slug: "/blog/javascript-frameworks-intro",
      category: "Development",
      status: "Scheduled",
      date: "2023-07-20",
      author: "Michael Brown",
      comments: 0,
    },
  ];

  // Get unique categories for the filter dropdown
  const categories = [...new Set(posts.map((post) => post.category))];

  // Filter posts based on search term, status, and category
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "" || post.status === statusFilter;
    const matchesCategory = categoryFilter === "" || post.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Blog Posts</CardTitle>
            <CardDescription>Manage your blog content</CardDescription>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add New Post
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search posts..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-statuses">All Statuses</SelectItem>
                <SelectItem value="Published">Published</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>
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
                  <th className="h-12 px-4 text-left align-middle font-medium">Title</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Category</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Date</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Author</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Comments</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="border-b">
                    <td className="p-4 align-middle font-medium">
                      {post.title}
                    </td>
                    <td className="p-4 align-middle">
                      <Badge variant="outline">{post.category}</Badge>
                    </td>
                    <td className="p-4 align-middle">
                      <div className="flex items-center">
                        <Circle className={`h-2 w-2 mr-2 ${
                          post.status === "Published" ? "text-green-500" : 
                          post.status === "Draft" ? "text-yellow-500" : "text-blue-500"
                        }`} />
                        {post.status}
                      </div>
                    </td>
                    <td className="p-4 align-middle">{post.date}</td>
                    <td className="p-4 align-middle">{post.author}</td>
                    <td className="p-4 align-middle">{post.comments}</td>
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
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600 cursor-pointer">
                            <Trash className="mr-2 h-4 w-4" />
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

export default PostsPage;
