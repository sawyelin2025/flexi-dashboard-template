
import { useState } from "react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { CalendarDays, CheckCircle, Circle, ClipboardList, Clock, Plus, Users } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

const ProjectManagement = () => {
  const isMobile = useIsMobile();
  
  // Mock data
  const projectStats = [
    { name: "Design", completed: 12, ongoing: 5, planned: 3 },
    { name: "Development", completed: 8, ongoing: 10, planned: 6 },
    { name: "Marketing", completed: 5, ongoing: 3, planned: 8 },
    { name: "Sales", completed: 10, ongoing: 2, planned: 4 },
  ];
  
  const recentProjects = [
    { id: 1, name: "Website Redesign", status: "In Progress", progress: 65, dueDate: "2023-08-15", team: 4 },
    { id: 2, name: "Mobile App Development", status: "In Progress", progress: 30, dueDate: "2023-09-20", team: 6 },
    { id: 3, name: "Marketing Campaign", status: "Completed", progress: 100, dueDate: "2023-07-10", team: 3 },
    { id: 4, name: "Product Launch", status: "Planning", progress: 10, dueDate: "2023-10-05", team: 8 },
    { id: 5, name: "Customer Research", status: "In Progress", progress: 45, dueDate: "2023-08-30", team: 2 },
  ];
  
  const upcomingDeadlines = [
    { id: 1, task: "Finalize design mockups", project: "Website Redesign", dueDate: "2023-08-05" },
    { id: 2, task: "Complete user authentication", project: "Mobile App Development", dueDate: "2023-08-10" },
    { id: 3, task: "SEO optimization", project: "Website Redesign", dueDate: "2023-08-12" },
    { id: 4, task: "Stakeholder presentation", project: "Product Launch", dueDate: "2023-08-15" },
  ];

  // Status color mapping
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-500";
      case "In Progress": return "bg-blue-500";
      case "Planning": return "bg-yellow-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Project Management</h1>
          <p className="text-muted-foreground">
            Track and manage your team's projects and tasks
          </p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 animate-slide-in-up">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Projects
            </CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              6 added this month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              In Progress
            </CardTitle>
            <Circle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10</div>
            <p className="text-xs text-muted-foreground">
              2 due this week
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Completed
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              4 completed this month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Team Members
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">
              Across 5 departments
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 animate-slide-in-up" style={{ animationDelay: "100ms" }}>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Project Status Overview</CardTitle>
            <CardDescription>
              Projects by department and status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={projectStats} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="completed" stackId="a" fill="#22c55e" name="Completed" />
                  <Bar dataKey="ongoing" stackId="a" fill="#3b82f6" name="In Progress" />
                  <Bar dataKey="planned" stackId="a" fill="#eab308" name="Planned" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>
              Tasks due in the next two weeks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingDeadlines.map((task) => (
                <div key={task.id} className="border-b pb-3 last:border-b-0">
                  <div className="font-medium">{task.task}</div>
                  <div className="text-sm text-muted-foreground">
                    {task.project}
                  </div>
                  <div className="flex items-center mt-1 text-xs text-muted-foreground">
                    <CalendarDays className="h-3 w-3 mr-1" />
                    Due: {task.dueDate}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-slide-in-up" style={{ animationDelay: "200ms" }}>
        <CardHeader>
          <CardTitle>Recent Projects</CardTitle>
          <CardDescription>
            Status of your latest projects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <table className="w-full caption-bottom text-sm">
              <thead className="bg-muted/50">
                <tr className="border-b">
                  <th className="h-12 px-4 text-left align-middle font-medium">Project</th>
                  <th className="h-12 px-4 text-left align-middle font-medium">Status</th>
                  {!isMobile && <th className="h-12 px-4 text-left align-middle font-medium">Progress</th>}
                  {!isMobile && <th className="h-12 px-4 text-left align-middle font-medium">Due Date</th>}
                  <th className="h-12 px-4 text-left align-middle font-medium">Team</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((project) => (
                  <tr key={project.id} className="border-b">
                    <td className="p-4 align-middle font-medium">
                      {project.name}
                      {isMobile && (
                        <div className="mt-1 text-xs text-muted-foreground">
                          <div className="flex items-center">
                            <CalendarDays className="h-3 w-3 mr-1" />
                            Due: {project.dueDate}
                          </div>
                          <div className="mt-1">
                            Progress: {project.progress}%
                          </div>
                        </div>
                      )}
                    </td>
                    <td className="p-4 align-middle">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-2 ${getStatusColor(project.status)}`}></div>
                        {project.status}
                      </div>
                    </td>
                    {!isMobile && (
                      <td className="p-4 align-middle">
                        <div className="w-full bg-muted rounded-full h-2.5">
                          <div 
                            className={`h-2.5 rounded-full ${getStatusColor(project.status)}`} 
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <div className="text-xs mt-1 text-right">{project.progress}%</div>
                      </td>
                    )}
                    {!isMobile && <td className="p-4 align-middle">{project.dueDate}</td>}
                    <td className="p-4 align-middle">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1 text-muted-foreground" />
                        <span>{project.team}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectManagement;
