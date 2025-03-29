
import { useState } from "react";
import { Calendar as CalendarIcon, Download, Eye, Filter, MoreHorizontal, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type Order = {
  id: string;
  customer: string;
  email: string;
  date: string;
  total: number;
  status: "Pending" | "Processing" | "Completed" | "Cancelled" | "Refunded";
  paymentMethod: string;
};

const OrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Mock data
  const orders: Order[] = [
    {
      id: "ORD-7352",
      customer: "John Smith",
      email: "john.smith@example.com",
      date: "2023-07-15",
      total: 149.99,
      status: "Completed",
      paymentMethod: "Credit Card",
    },
    {
      id: "ORD-7351",
      customer: "Emily Johnson",
      email: "emily.j@example.com",
      date: "2023-07-14",
      total: 89.95,
      status: "Processing",
      paymentMethod: "PayPal",
    },
    {
      id: "ORD-7350",
      customer: "Michael Brown",
      email: "michael.b@example.com",
      date: "2023-07-14",
      total: 245.50,
      status: "Pending",
      paymentMethod: "Credit Card",
    },
    {
      id: "ORD-7349",
      customer: "Sarah Wilson",
      email: "sarah.w@example.com",
      date: "2023-07-13",
      total: 129.99,
      status: "Completed",
      paymentMethod: "Credit Card",
    },
    {
      id: "ORD-7348",
      customer: "David Thompson",
      email: "david.t@example.com",
      date: "2023-07-12",
      total: 67.50,
      status: "Cancelled",
      paymentMethod: "PayPal",
    },
    {
      id: "ORD-7347",
      customer: "Jennifer Lee",
      email: "jennifer.l@example.com",
      date: "2023-07-10",
      total: 199.95,
      status: "Refunded",
      paymentMethod: "Credit Card",
    },
    {
      id: "ORD-7346",
      customer: "Robert Garcia",
      email: "robert.g@example.com",
      date: "2023-07-09",
      total: 75.25,
      status: "Completed",
      paymentMethod: "Credit Card",
    },
    {
      id: "ORD-7345",
      customer: "Lisa Martinez",
      email: "lisa.m@example.com",
      date: "2023-07-08",
      total: 159.99,
      status: "Processing",
      paymentMethod: "PayPal",
    },
  ];

  // Filter orders based on search term and status
  const filteredOrders = orders.filter((order) => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Function to get status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-500";
      case "Processing": return "bg-blue-500";
      case "Pending": return "bg-yellow-500";
      case "Cancelled": return "bg-red-500";
      case "Refunded": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Orders</CardTitle>
            <CardDescription>Manage your customer orders</CardDescription>
          </div>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search orders by ID, customer, or email..."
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
                <SelectItem value="">All Statuses</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Processing">Processing</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
                <SelectItem value="Refunded">Refunded</SelectItem>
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
                  <th className="h-12 px-4 text-left align-middle font-medium">Order ID</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Customer</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Date</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Total</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Payment</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b">
                    <td className="p-4 align-middle font-medium">{order.id}</td>
                    <td className="p-4 align-middle">
                      <div>{order.customer}</div>
                      <div className="text-xs text-muted-foreground">{order.email}</div>
                    </td>
                    <td className="p-4 align-middle">{order.date}</td>
                    <td className="p-4 align-middle">${order.total.toFixed(2)}</td>
                    <td className="p-4 align-middle">
                      <Badge variant="secondary" className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                    </td>
                    <td className="p-4 align-middle">{order.paymentMethod}</td>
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
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer">
                            <Download className="mr-2 h-4 w-4" />
                            Download Invoice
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

export default OrdersPage;
