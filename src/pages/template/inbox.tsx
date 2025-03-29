
import { useState } from "react";
import { Archive, Check, Edit, Eye, File, Filter, MoreHorizontal, Plus, RefreshCw, Search, Star, Trash, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Message = {
  id: number;
  sender: string;
  senderEmail: string;
  subject: string;
  preview: string;
  date: string;
  read: boolean;
  starred: boolean;
  labels: string[];
  hasAttachment: boolean;
};

const InboxPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessages, setSelectedMessages] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("inbox");

  // Mock data
  const messages: Message[] = [
    {
      id: 1,
      sender: "John Smith",
      senderEmail: "john.smith@example.com",
      subject: "Weekly Project Update",
      preview: "Here's the weekly update on the current project progress and upcoming milestones...",
      date: "10:30 AM",
      read: false,
      starred: true,
      labels: ["Work"],
      hasAttachment: true,
    },
    {
      id: 2,
      sender: "Emma Johnson",
      senderEmail: "emma.j@example.com",
      subject: "Meeting Notes - Product Team",
      preview: "Attached are the notes from yesterday's product team meeting. Please review and...",
      date: "Yesterday",
      read: true,
      starred: false,
      labels: ["Work", "Important"],
      hasAttachment: true,
    },
    {
      id: 3,
      sender: "Michael Wilson",
      senderEmail: "michael.w@example.com",
      subject: "Account Verification",
      preview: "Please verify your account by clicking on the link below. This step is required to...",
      date: "Jul 14",
      read: false,
      starred: false,
      labels: ["Personal"],
      hasAttachment: false,
    },
    {
      id: 4,
      sender: "Support Team",
      senderEmail: "support@company.com",
      subject: "Your Ticket #4592 has been resolved",
      preview: "We're happy to inform you that your support ticket regarding the login issue has been...",
      date: "Jul 13",
      read: true,
      starred: false,
      labels: ["Support"],
      hasAttachment: false,
    },
    {
      id: 5,
      sender: "Sarah Davis",
      senderEmail: "sarah.d@example.com",
      subject: "Invitation: Team Building Event",
      preview: "You're invited to our annual team building event! This year we're planning to...",
      date: "Jul 12",
      read: true,
      starred: true,
      labels: ["Work", "Event"],
      hasAttachment: false,
    },
    {
      id: 6,
      sender: "Robert Brown",
      senderEmail: "robert.b@example.com",
      subject: "Proposal for New Project",
      preview: "Following our discussion, I've attached a proposal for the new project we talked about...",
      date: "Jul 10",
      read: true,
      starred: false,
      labels: ["Work"],
      hasAttachment: true,
    },
    {
      id: 7,
      sender: "Newsletter",
      senderEmail: "newsletter@tech.com",
      subject: "This Week in Tech - Latest Updates",
      preview: "Check out the latest technology news, updates, and insights in our weekly newsletter...",
      date: "Jul 9",
      read: true,
      starred: false,
      labels: ["Newsletter"],
      hasAttachment: false,
    },
    {
      id: 8,
      sender: "Alex Martin",
      senderEmail: "alex.m@example.com",
      subject: "Question about recent changes",
      preview: "I noticed some recent changes to the platform and I have a few questions about how...",
      date: "Jul 8",
      read: true,
      starred: false,
      labels: ["Question"],
      hasAttachment: false,
    },
  ];

  // Filter messages based on search term and active tab
  const filteredMessages = messages.filter((message) => {
    const matchesSearch = 
      message.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.preview.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === "inbox") return matchesSearch;
    if (activeTab === "starred") return matchesSearch && message.starred;
    if (activeTab === "unread") return matchesSearch && !message.read;
    
    return matchesSearch;
  });

  const toggleSelectMessage = (id: number) => {
    if (selectedMessages.includes(id)) {
      setSelectedMessages(selectedMessages.filter(messageId => messageId !== id));
    } else {
      setSelectedMessages([...selectedMessages, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedMessages.length === filteredMessages.length) {
      setSelectedMessages([]);
    } else {
      setSelectedMessages(filteredMessages.map(message => message.id));
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Inbox</CardTitle>
            <CardDescription>Manage your messages</CardDescription>
          </div>
          <Button>
            <Edit className="mr-2 h-4 w-4" />
            Compose
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search messages..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-40 mb-4 md:mb-0">
            <Tabs
              defaultValue="inbox"
              orientation="vertical"
              className="w-full"
              value={activeTab}
              onValueChange={setActiveTab}
            >
              <TabsList className="flex flex-row md:flex-col h-auto w-full bg-transparent">
                <TabsTrigger
                  value="inbox"
                  className="justify-start data-[state=active]:bg-muted w-full"
                >
                  Inbox
                  <Badge variant="secondary" className="ml-auto">
                    {messages.filter(m => !m.read).length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="starred"
                  className="justify-start data-[state=active]:bg-muted w-full"
                >
                  Starred
                  <Badge variant="secondary" className="ml-auto">
                    {messages.filter(m => m.starred).length}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger
                  value="unread"
                  className="justify-start data-[state=active]:bg-muted w-full"
                >
                  Unread
                  <Badge variant="secondary" className="ml-auto">
                    {messages.filter(m => !m.read).length}
                  </Badge>
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="mt-6">
              <h3 className="text-sm font-medium mb-2">Labels</h3>
              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                  <span>Work</span>
                  <Badge variant="secondary" className="ml-auto">
                    {messages.filter(m => m.labels.includes("Work")).length}
                  </Badge>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  <span>Personal</span>
                  <Badge variant="secondary" className="ml-auto">
                    {messages.filter(m => m.labels.includes("Personal")).length}
                  </Badge>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                  <span>Important</span>
                  <Badge variant="secondary" className="ml-auto">
                    {messages.filter(m => m.labels.includes("Important")).length}
                  </Badge>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                  <span>Other</span>
                  <Badge variant="secondary" className="ml-auto">
                    {messages.filter(m => !m.labels.includes("Work") && !m.labels.includes("Personal") && !m.labels.includes("Important")).length}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Message List */}
          <div className="flex-1">
            {selectedMessages.length > 0 && (
              <div className="mb-4 p-2 bg-muted rounded-md flex items-center justify-between">
                <div className="text-sm">
                  {selectedMessages.length} selected
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon">
                    <Archive className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-red-500">
                    <Trash className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Check className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            <div className="rounded-md border divide-y">
              {filteredMessages.length === 0 ? (
                <div className="py-12 text-center text-muted-foreground">
                  No messages found
                </div>
              ) : (
                filteredMessages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`p-4 flex items-start hover:bg-muted/50 cursor-pointer ${!message.read ? 'bg-muted/20 font-medium' : ''}`}
                  >
                    <div className="mr-4 flex flex-col items-center">
                      <input
                        type="checkbox"
                        checked={selectedMessages.includes(message.id)}
                        onChange={() => toggleSelectMessage(message.id)}
                        className="mb-2"
                      />
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className={message.starred ? 'text-yellow-500' : 'text-muted-foreground'}
                      >
                        <Star className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex-shrink-0 mr-4">
                      <Avatar>
                        <AvatarFallback>{getInitials(message.sender)}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-medium truncate">{message.sender}</div>
                        <div className="text-xs text-muted-foreground">{message.date}</div>
                      </div>
                      <div className="text-sm font-medium mb-1 truncate">{message.subject}</div>
                      <div className="text-sm text-muted-foreground truncate">{message.preview}</div>
                      <div className="mt-2 flex items-center gap-2">
                        {message.labels.map((label) => (
                          <Badge key={label} variant="outline" className="text-xs">
                            {label}
                          </Badge>
                        ))}
                        {message.hasAttachment && (
                          <File className="h-3 w-3 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                    <div className="ml-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="cursor-pointer">
                            <Eye className="mr-2 h-4 w-4" />
                            Read
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer">
                            <Archive className="mr-2 h-4 w-4" />
                            Archive
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer text-red-600">
                            <Trash className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InboxPage;
