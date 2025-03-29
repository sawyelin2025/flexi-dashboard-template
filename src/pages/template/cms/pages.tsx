
import { useState } from "react";
import { Circle, Eye, Filter, MoreHorizontal, Pencil, Plus, Search, Trash } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Page = {
  id: number;
  title: string;
  slug: string;
  status: "Published" | "Draft" | "Scheduled";
  lastUpdated: string;
  author: string;
};

const PagesPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const isMobile = useIsMobile();

  // Mock data
  const pages: Page[] = [
    {
      id: 1,
      title: "Homepage",
      slug: "/",
      status: "Published",
      lastUpdated: "2023-07-15",
      author: "John Smith",
    },
    {
      id: 2,
      title: "About Us",
      slug: "/about",
      status: "Published",
      lastUpdated: "2023-07-10",
      author: "Emily Johnson",
    },
    {
      id: 3,
      title: "Services",
      slug: "/services",
      status: "Draft",
      lastUpdated: "2023-07-08",
      author: "Sarah Wilson",
    },
    {
      id: 4,
      title: "Portfolio",
      slug: "/portfolio",
      status: "Published",
      lastUpdated: "2023-07-07",
      author: "John Smith",
    },
    {
      id: 5,
      title: "Contact",
      slug: "/contact",
      status: "Published",
      lastUpdated: "2023-07-05",
      author: "Michael Brown",
    },
    {
      id: 6,
      title: "Privacy Policy",
      slug: "/privacy",
      status: "Published",
      lastUpdated: "2023-07-02",
      author: "Emily Johnson",
    },
    {
      id: 7,
      title: "Terms of Service",
      slug: "/terms",
      status: "Published",
      lastUpdated: "2023-07-01",
      author: "Michael Brown",
    },
    {
      id: 8,
      title: "Coming Soon",
      slug: "/coming-soon",
      status: "Scheduled",
      lastUpdated: "2023-06-30",
      author: "Sarah Wilson",
    },
  ];

  // Filter pages based on search term and status
  const filteredPages = pages.filter((page) => {
    const matchesSearch = 
      page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      page.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      page.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "" || page.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Pages</CardTitle>
            <CardDescription>Manage your website pages</CardDescription>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add New Page
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search pages..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Select value={statusFilter} onValueChange={setStatusFilter} className="flex-1 sm:flex-initial">
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-statuses">All Statuses</SelectItem>
                <SelectItem value="Published">Published</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="rounded-md border overflow-x-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <th className="h-12 px-4 text-left align-middle font-medium">Title</th>
                {!isMobile && <th className="h-12 px-4 text-left align-middle font-medium">Status</th>}
                {!isMobile && <th className="h-12 px-4 text-left align-middle font-medium">Author</th>}
                {!isMobile && <th className="h-12 px-4 text-left align-middle font-medium">Last Updated</th>}
                <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPages.map((page) => (
                <tr key={page.id} className="border-b">
                  <td className="p-4 align-middle font-medium">
                    <div>{page.title}</div>
                    <div className="text-xs text-muted-foreground">{page.slug}</div>
                    {isMobile && (
                      <div className="mt-1 flex items-center">
                        <Circle className={`h-2 w-2 mr-2 ${
                          page.status === "Published" ? "text-green-500" : 
                          page.status === "Draft" ? "text-yellow-500" : "text-blue-500"
                        }`} />
                        <span className="text-xs">{page.status}</span>
                      </div>
                    )}
                  </td>
                  {!isMobile && (
                    <td className="p-4 align-middle">
                      <div className="flex items-center">
                        <Circle className={`h-2 w-2 mr-2 ${
                          page.status === "Published" ? "text-green-500" : 
                          page.status === "Draft" ? "text-yellow-500" : "text-blue-500"
                        }`} />
                        {page.status}
                      </div>
                    </td>
                  )}
                  {!isMobile && <td className="p-4 align-middle">{page.author}</td>}
                  {!isMobile && <td className="p-4 align-middle">{page.lastUpdated}</td>}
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
                          <Pencil className="mr-2 h-4 w-4" />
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
      </CardContent>
    </Card>
  );
};

export default PagesPage;
