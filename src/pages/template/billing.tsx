
import { CreditCard, Download, Filter, MoreHorizontal, Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const BillingPage = () => {
  // Mock data
  const paymentMethods = [
    {
      id: 1,
      type: "Credit Card",
      last4: "4242",
      expiry: "04/2024",
      name: "John Smith",
      default: true,
    },
    {
      id: 2,
      type: "Credit Card",
      last4: "1234",
      expiry: "09/2023",
      name: "John Smith",
      default: false,
    },
  ];

  const invoices = [
    {
      id: "INV-0012",
      date: "Jul 15, 2023",
      amount: "$49.99",
      status: "Paid",
    },
    {
      id: "INV-0011",
      date: "Jun 15, 2023",
      amount: "$49.99",
      status: "Paid",
    },
    {
      id: "INV-0010",
      date: "May 15, 2023",
      amount: "$49.99",
      status: "Paid",
    },
    {
      id: "INV-0009",
      date: "Apr 15, 2023",
      amount: "$49.99",
      status: "Paid",
    },
    {
      id: "INV-0008",
      date: "Mar 15, 2023",
      amount: "$49.99",
      status: "Paid",
    },
  ];

  const subscriptionPlan = {
    name: "Professional Plan",
    amount: "$49.99",
    period: "monthly",
    nextBilling: "Aug 15, 2023",
    features: [
      "Unlimited projects",
      "Unlimited users",
      "Advanced analytics",
      "Priority support",
      "Custom branding",
    ],
  };

  const usageStats = [
    {
      name: "Storage",
      used: 15,
      limit: 50,
      unit: "GB",
    },
    {
      name: "Bandwidth",
      used: 120,
      limit: 500,
      unit: "GB",
    },
    {
      name: "API Requests",
      used: 4500,
      limit: 10000,
      unit: "calls",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Billing & Subscription</h1>
          <p className="text-muted-foreground">
            Manage your billing information and subscription plan
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <Card className="col-span-2 animate-slide-in-up" style={{ animationDelay: "100ms" }}>
          <CardHeader>
            <CardTitle>Subscription Plan</CardTitle>
            <CardDescription>Your current plan and usage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border rounded-lg">
              <div>
                <div className="text-xl font-bold">{subscriptionPlan.name}</div>
                <div className="text-muted-foreground">
                  {subscriptionPlan.amount} billed {subscriptionPlan.period}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Next billing date: {subscriptionPlan.nextBilling}
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline">Change Plan</Button>
                <Button variant="destructive">Cancel Plan</Button>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Plan Features</h3>
              <ul className="grid gap-2 grid-cols-1 md:grid-cols-2">
                {subscriptionPlan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 text-green-500"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Usage Overview</h3>
              <div className="space-y-4">
                {usageStats.map((stat) => (
                  <div key={stat.name}>
                    <div className="flex justify-between mb-1">
                      <span>{stat.name}</span>
                      <span>
                        {stat.used} / {stat.limit} {stat.unit}
                      </span>
                    </div>
                    <Progress value={(stat.used / stat.limit) * 100} />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-slide-in-up" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Manage your payment methods</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="h-10 w-10 p-2 rounded-full bg-muted" />
                  <div>
                    <div className="font-medium">
                      {method.type} ending in {method.last4}
                      {method.default && (
                        <Badge variant="outline" className="ml-2">
                          Default
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Expires {method.expiry}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <Button className="w-full" variant="outline">
              <Plus className="mr-2 h-4 w-4" />
              Add Payment Method
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Card className="animate-slide-in-up" style={{ animationDelay: "300ms" }}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Billing History</CardTitle>
              <CardDescription>View and download your invoices</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search invoices..."
                  className="pl-8 w-[200px]"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead className="bg-muted/50">
                  <tr className="border-b">
                    <th className="h-12 px-4 text-left align-middle font-medium">Invoice</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Date</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Amount</th>
                    <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                    <th className="h-12 px-4 text-right align-middle font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b">
                      <td className="p-4 align-middle font-medium">{invoice.id}</td>
                      <td className="p-4 align-middle">{invoice.date}</td>
                      <td className="p-4 align-middle">{invoice.amount}</td>
                      <td className="p-4 align-middle">
                        <Badge
                          variant="outline"
                          className={
                            invoice.status === "Paid"
                              ? "border-green-500 text-green-500"
                              : invoice.status === "Pending"
                              ? "border-yellow-500 text-yellow-500"
                              : "border-red-500 text-red-500"
                          }
                        >
                          {invoice.status}
                        </Badge>
                      </td>
                      <td className="p-4 align-middle text-right">
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BillingPage;
