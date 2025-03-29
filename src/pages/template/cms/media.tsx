import { useState } from "react";
import { Clock, Download, FileText, Filter, Image, MoreHorizontal, Music, Plus, Search, Trash, Upload, Video } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type MediaFile = {
  id: number;
  name: string;
  type: string;
  size: string;
  dimensions?: string;
  duration?: string;
  uploaded: string;
  url: string;
};

const MediaPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  // Mock data
  const mediaFiles: MediaFile[] = [
    {
      id: 1,
      name: "hero-banner.jpg",
      type: "image/jpeg",
      size: "1.2 MB",
      dimensions: "1920x1080",
      uploaded: "2023-07-15",
      url: "#",
    },
    {
      id: 2,
      name: "team-photo.jpg",
      type: "image/jpeg",
      size: "890 KB",
      dimensions: "1200x800",
      uploaded: "2023-07-12",
      url: "#",
    },
    {
      id: 3,
      name: "product-demo.mp4",
      type: "video/mp4",
      size: "15.6 MB",
      dimensions: "1920x1080",
      duration: "2:45",
      uploaded: "2023-07-10",
      url: "#",
    },
    {
      id: 4,
      name: "infographic.png",
      type: "image/png",
      size: "560 KB",
      dimensions: "800x1200",
      uploaded: "2023-07-08",
      url: "#",
    },
    {
      id: 5,
      name: "company-logo.svg",
      type: "image/svg+xml",
      size: "45 KB",
      uploaded: "2023-07-05",
      url: "#",
    },
    {
      id: 6,
      name: "podcast-episode.mp3",
      type: "audio/mpeg",
      size: "24.3 MB",
      duration: "32:10",
      uploaded: "2023-07-03",
      url: "#",
    },
    {
      id: 7,
      name: "product-specifications.pdf",
      type: "application/pdf",
      size: "2.1 MB",
      uploaded: "2023-07-01",
      url: "#",
    },
    {
      id: 8,
      name: "testimonial-video.mp4",
      type: "video/mp4",
      size: "18.9 MB",
      dimensions: "1280x720",
      duration: "3:12",
      uploaded: "2023-06-28",
      url: "#",
    },
    {
      id: 9,
      name: "about-us-image.jpg",
      type: "image/jpeg",
      size: "750 KB",
      dimensions: "1500x1000",
      uploaded: "2023-06-25",
      url: "#",
    },
    {
      id: 10,
      name: "services-icon.png",
      type: "image/png",
      size: "120 KB",
      dimensions: "512x512",
      uploaded: "2023-06-22",
      url: "#",
    },
    {
      id: 11,
      name: "annual-report.pdf",
      type: "application/pdf",
      size: "4.5 MB",
      uploaded: "2023-06-20",
      url: "#",
    },
    {
      id: 12,
      name: "background-pattern.jpg",
      type: "image/jpeg",
      size: "350 KB",
      dimensions: "2000x2000",
      uploaded: "2023-06-18",
      url: "#",
    },
  ];

  // Filter media files based on search term and type
  const filteredFiles = mediaFiles.filter((file) => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "" || file.type.startsWith(typeFilter);
    return matchesSearch && matchesType;
  });

  // Get icon based on file type
  const getFileIcon = (type: string) => {
    if (type.startsWith("image/")) return <Image className="h-8 w-8" />;
    if (type.startsWith("video/")) return <Video className="h-8 w-8" />;
    if (type.startsWith("audio/")) return <Music className="h-8 w-8" />;
    return <FileText className="h-8 w-8" />;
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Media Library</CardTitle>
            <CardDescription>Manage your media files</CardDescription>
          </div>
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Upload New
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search media files..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-types">All Types</SelectItem>
                <SelectItem value="image/">Images</SelectItem>
                <SelectItem value="video/">Videos</SelectItem>
                <SelectItem value="audio/">Audio</SelectItem>
                <SelectItem value="application/">Documents</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex border rounded-md">
              <Button
                variant={view === "grid" ? "default" : "ghost"}
                size="icon"
                onClick={() => setView("grid")}
                className="rounded-r-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
              </Button>
              <Button
                variant={view === "list" ? "default" : "ghost"}
                size="icon"
                onClick={() => setView("list")}
                className="rounded-l-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <line x1="8" x2="21" y1="6" y2="6" />
                  <line x1="8" x2="21" y1="12" y2="12" />
                  <line x1="8" x2="21" y1="18" y2="18" />
                  <line x1="3" x2="3" y1="6" y2="6" />
                  <line x1="3" x2="3" y1="12" y2="12" />
                  <line x1="3" x2="3" y1="18" y2="18" />
                </svg>
              </Button>
            </div>
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredFiles.map((file) => (
              <Card key={file.id} className="overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  {getFileIcon(file.type)}
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium truncate">{file.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">{file.type}</div>
                      <div className="text-xs text-muted-foreground">{file.size}</div>
                      {file.dimensions && (
                        <div className="text-xs text-muted-foreground">{file.dimensions}</div>
                      )}
                      {file.duration && (
                        <div className="text-xs text-muted-foreground">Duration: {file.duration}</div>
                      )}
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer">
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600 cursor-pointer">
                          <Trash className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex items-center mt-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {file.uploaded}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="rounded-md border">
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="bg-muted/50">
                  <tr className="border-b">
                    <th className="h-12 px-4 text-left align-middle font-medium">File</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Type</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Size</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Dimensions</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Uploaded</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFiles.map((file) => (
                    <tr key={file.id} className="border-b">
                      <td className="p-4 align-middle">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-muted flex items-center justify-center rounded">
                            {getFileIcon(file.type)}
                          </div>
                          <div className="font-medium">{file.name}</div>
                        </div>
                      </td>
                      <td className="p-4 align-middle">{file.type}</td>
                      <td className="p-4 align-middle">{file.size}</td>
                      <td className="p-4 align-middle">
                        {file.dimensions || '-'}
                        {file.duration && <div>Duration: {file.duration}</div>}
                      </td>
                      <td className="p-4 align-middle">{file.uploaded}</td>
                      <td className="p-4 align-middle">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-red-600">
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MediaPage;
