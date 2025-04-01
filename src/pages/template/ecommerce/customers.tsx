
import { useState } from "react";
import { Filter, MoreHorizontal, Plus, Search, UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  status: "Active" | "Inactive";
  lastPurchase: string;
};

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
};

const CustomersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Mock data
  const customers: Customer[] = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@example.com",
      phone: "(555) 123-4567",
      totalOrders: 12,
      totalSpent: 1245.68,
      status: "Active",
      lastPurchase: "2023-07-15",
    },
    {
      id: 2,
      name: "Emily Johnson",
      email: "emily.j@example.com",
      phone: "(555) 234-5678",
      totalOrders: 8,
      totalSpent: 879.50,
      status: "Active",
      lastPurchase: "2023-07-10",
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "michael.b@example.com",
      phone: "(555) 345-6789",
      totalOrders: 5,
      totalSpent: 456.25,
      status: "Inactive",
      lastPurchase: "2023-06-22",
    },
    {
      id: 4,
      name: "Sarah Wilson",
      email: "sarah.w@example.com",
      phone: "(555) 456-7890",
      totalOrders: 15,
      totalSpent: 1587.32,
      status: "Active",
      lastPurchase: "2023-07-12",
    },
    {
      id: 5,
      name: "David Thompson",
      email: "david.t@example.com",
      phone: "(555) 567-8901",
      totalOrders: 3,
      totalSpent: 245.75,
      status: "Active",
      lastPurchase: "2023-07-08",
    },
    {
      id: 6,
      name: "Jennifer Lee",
      email: "jennifer.l@example.com",
      phone: "(555) 678-9012",
      totalOrders: 7,
      totalSpent: 678.90,
      status: "Inactive",
      lastPurchase: "2023-06-15",
    },
    {
      id: 7,
      name: "Robert Garcia",
      email: "robert.g@example.com",
      phone: "(555) 789-0123",
      totalOrders: 10,
      totalSpent: 925.45,
      status: "Active",
      lastPurchase: "2023-07-05",
    },
    {
      id: 8,
      name: "Lisa Martinez",
      email: "lisa.m@example.com",
      phone: "(555) 890-1234",
      totalOrders: 6,
      totalSpent: 587.20,
      status: "Active",
      lastPurchase: "2023-07-01",
    },
  ];

  // Filter customers based on search term and status
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm);
    const matchesStatus = statusFilter === "" || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Customers</CardTitle>
            <CardDescription>Manage your customer accounts</CardDescription>
          </div>
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Customer
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or phone..."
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
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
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
                  <th className="h-12 px-4 text-left align-middle font-medium">Customer</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Phone</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Orders</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Total Spent</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Last Purchase</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b">
                    <td className="p-4 align-middle">{customer.id}</td>
                    <td className="p-4 align-middle">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{getInitials(customer.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{customer.name}</div>
                          <div className="text-xs text-muted-foreground">{customer.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 align-middle">{customer.phone}</td>
                    <td className="p-4 align-middle">{customer.totalOrders}</td>
                    <td className="p-4 align-middle">${customer.totalSpent.toFixed(2)}</td>
                    <td className="p-4 align-middle">
                      <Badge
                        variant="secondary"
                        className={customer.status === "Active" ? "bg-green-500" : "bg-gray-500"}
                      >
                        {customer.status}
                      </Badge>
                    </td>
                    <td className="p-4 align-middle">{customer.lastPurchase}</td>
                    <td className="p-4 align-middle">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="cursor-pointer">
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer">
                            View Orders
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer">
                            Edit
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

export default CustomersPage;
