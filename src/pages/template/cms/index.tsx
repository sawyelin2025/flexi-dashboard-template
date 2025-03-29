
import { useState } from "react";
import { Circle, Edit3, FileText, Image, LayoutDashboard, MessageSquare, Plus, Settings, Users } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const CMSDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const recentPages = [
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
      title: "Contact",
      slug: "/contact",
      status: "Published",
      lastUpdated: "2023-07-05",
      author: "Michael Brown",
    },
  ];

  const recentPosts = [
    {
      id: 1,
      title: "10 Tips for Better Content Creation",
      slug: "/blog/10-tips-better-content-creation",
      category: "Content Strategy",
      comments: 15,
      status: "Published",
      date: "2023-07-12",
      author: "John Smith",
    },
    {
      id: 2,
      title: "The Future of Web Design",
      slug: "/blog/future-web-design",
      category: "Design",
      comments: 8,
      status: "Published",
      date: "2023-07-10",
      author: "Emily Johnson",
    },
    {
      id: 3,
      title: "How to Improve Your SEO in 2023",
      slug: "/blog/improve-seo-2023",
      category: "SEO",
      comments: 12,
      status: "Published",
      date: "2023-07-05",
      author: "Michael Brown",
    },
    {
      id: 4,
      title: "Building Responsive Website Layouts",
      slug: "/blog/responsive-website-layouts",
      category: "Development",
      comments: 3,
      status: "Draft",
      date: "2023-07-03",
      author: "Sarah Wilson",
    },
  ];

  const recentMedia = [
    {
      id: 1,
      name: "hero-banner.jpg",
      type: "image/jpeg",
      size: "1.2 MB",
      dimensions: "1920x1080",
      uploaded: "2023-07-15",
    },
    {
      id: 2,
      name: "team-photo.jpg",
      type: "image/jpeg",
      size: "890 KB",
      dimensions: "1200x800",
      uploaded: "2023-07-12",
    },
    {
      id: 3,
      name: "product-demo.mp4",
      type: "video/mp4",
      size: "15.6 MB",
      dimensions: "1920x1080",
      uploaded: "2023-07-10",
    },
    {
      id: 4,
      name: "infographic.png",
      type: "image/png",
      size: "560 KB",
      dimensions: "800x1200",
      uploaded: "2023-07-08",
    },
  ];

  const stats = [
    { title: "Pages", value: "24", icon: FileText, color: "text-blue-500" },
    { title: "Posts", value: "128", icon: Edit3, color: "text-green-500" },
    { title: "Media Files", value: "357", icon: Image, color: "text-purple-500" },
    { title: "Comments", value: "432", icon: MessageSquare, color: "text-orange-500" },
    { title: "Users", value: "12", icon: Users, color: "text-red-500" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">CMS Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your website content
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create New
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="cursor-pointer">
                <FileText className="mr-2 h-4 w-4" />
                Page
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Edit3 className="mr-2 h-4 w-4" />
                Post
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Image className="mr-2 h-4 w-4" />
                Upload Media
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 animate-slide-in-up">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="pages" className="space-y-4 animate-slide-in-up" style={{ animationDelay: "200ms" }}>
        <TabsList>
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>
        <TabsContent value="pages" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Pages</CardTitle>
                  <CardDescription>Your recently updated pages</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All Pages</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="relative w-full overflow-auto">
                  <table className="w-full caption-bottom text-sm">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="h-12 px-4 text-left align-middle font-medium">Title</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Last Updated</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Author</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentPages.map((page) => (
                        <tr key={page.id} className="border-b">
                          <td className="p-4 align-middle font-medium">
                            <div>{page.title}</div>
                            <div className="text-xs text-muted-foreground">{page.slug}</div>
                          </td>
                          <td className="p-4 align-middle">
                            <div className="flex items-center">
                              <Circle className={`h-2 w-2 mr-2 ${
                                page.status === "Published" ? "text-green-500" : "text-yellow-500"
                              }`} />
                              {page.status}
                            </div>
                          </td>
                          <td className="p-4 align-middle">{page.lastUpdated}</td>
                          <td className="p-4 align-middle">{page.author}</td>
                          <td className="p-4 align-middle">
                            <Button variant="ghost" size="sm">Edit</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="posts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Posts</CardTitle>
                  <CardDescription>Your recently published blog posts</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All Posts</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="relative w-full overflow-auto">
                  <table className="w-full caption-bottom text-sm">
                    <thead className="bg-muted/50">
                      <tr className="border-b">
                        <th className="h-12 px-4 text-left align-middle font-medium">Title</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Category</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Date</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Comments</th>
                        <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentPosts.map((post) => (
                        <tr key={post.id} className="border-b">
                          <td className="p-4 align-middle font-medium">
                            {post.title}
                          </td>
                          <td className="p-4 align-middle">{post.category}</td>
                          <td className="p-4 align-middle">
                            <div className="flex items-center">
                              <Circle className={`h-2 w-2 mr-2 ${
                                post.status === "Published" ? "text-green-500" : "text-yellow-500"
                              }`} />
                              {post.status}
                            </div>
                          </td>
                          <td className="p-4 align-middle">{post.date}</td>
                          <td className="p-4 align-middle">{post.comments}</td>
                          <td className="p-4 align-middle">
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm">Edit</Button>
                              <Button variant="ghost" size="sm">View</Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="media" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Media</CardTitle>
                  <CardDescription>Recently uploaded media files</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All Media</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {recentMedia.map((media) => (
                  <Card key={media.id} className="overflow-hidden">
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      {media.type.startsWith("image/") ? (
                        <Image className="h-12 w-12 text-muted-foreground" />
                      ) : (
                        <FileText className="h-12 w-12 text-muted-foreground" />
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="font-medium truncate">{media.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">{media.type}</div>
                      <div className="text-xs text-muted-foreground">{media.size}</div>
                      <div className="text-xs text-muted-foreground">{media.uploaded}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="animate-slide-in-up" style={{ animationDelay: "300ms" }}>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
          <CardDescription>Recent activity from you and your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
            <div className="flex items-start">
              <Avatar className="mr-4">
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-sm font-medium">John Smith updated the <strong>Homepage</strong></p>
                <p className="text-xs text-muted-foreground">Today at 2:45 PM</p>
              </div>
            </div>
            <div className="flex items-start">
              <Avatar className="mr-4">
                <AvatarFallback>EJ</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-sm font-medium">Emily Johnson published a new post <strong>The Future of Web Design</strong></p>
                <p className="text-xs text-muted-foreground">Today at 11:23 AM</p>
              </div>
            </div>
            <div className="flex items-start">
              <Avatar className="mr-4">
                <AvatarFallback>MB</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-sm font-medium">Michael Brown uploaded 5 new media files</p>
                <p className="text-xs text-muted-foreground">Yesterday at 4:17 PM</p>
              </div>
            </div>
            <div className="flex items-start">
              <Avatar className="mr-4">
                <AvatarFallback>SW</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-sm font-medium">Sarah Wilson created a new page <strong>Services</strong></p>
                <p className="text-xs text-muted-foreground">Yesterday at 1:42 PM</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CMSDashboard;
