
import { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, MoreHorizontal, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const CalendarPage = () => {
  const [viewMode, setViewMode] = useState("month");
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // Mock data
  const events = [
    {
      id: 1,
      title: "Team Meeting",
      startTime: "9:00 AM",
      endTime: "10:30 AM",
      date: "2023-07-15",
      type: "meeting",
    },
    {
      id: 2,
      title: "Project Deadline",
      startTime: "5:00 PM",
      endTime: "5:00 PM",
      date: "2023-07-20",
      type: "deadline",
    },
    {
      id: 3,
      title: "Client Call",
      startTime: "2:00 PM",
      endTime: "3:00 PM",
      date: "2023-07-15",
      type: "call",
    },
    {
      id: 4,
      title: "Marketing Campaign Launch",
      startTime: "10:00 AM",
      endTime: "11:00 AM",
      date: "2023-07-18",
      type: "event",
    },
    {
      id: 5,
      title: "Training Session",
      startTime: "1:00 PM",
      endTime: "4:00 PM",
      date: "2023-07-22",
      type: "training",
    },
  ];

  // Helper functions to get calendar data
  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  // Build calendar days
  const buildCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDayOfMonth = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push({ day: "", events: [] });
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      
      // Find events for this day
      const dayEvents = events.filter(event => event.date === date);
      
      days.push({
        day,
        events: dayEvents,
      });
    }

    return days;
  };

  const calendarDays = buildCalendarDays();
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Handle month navigation
  const previousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Get badge color based on event type
  const getEventColor = (type: string) => {
    switch (type) {
      case "meeting": return "bg-blue-500";
      case "deadline": return "bg-red-500";
      case "call": return "bg-green-500";
      case "event": return "bg-purple-500";
      case "training": return "bg-yellow-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Calendar</CardTitle>
            <CardDescription>Manage your events and schedule</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Select value={viewMode} onValueChange={setViewMode}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="View" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="day">Day</SelectItem>
                <SelectItem value="agenda">Agenda</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Event
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={previousMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="text-xl font-semibold">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="outline" onClick={() => {
            const now = new Date();
            setCurrentMonth(now.getMonth());
            setCurrentYear(now.getFullYear());
          }}>
            Today
          </Button>
        </div>

        <div className="rounded-md border">
          <div className="grid grid-cols-7 gap-px">
            {/* Calendar header */}
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="bg-muted/50 p-3 text-center text-sm font-medium"
              >
                {day}
              </div>
            ))}

            {/* Calendar days */}
            {calendarDays.map((dayObj, index) => (
              <div
                key={index}
                className={`min-h-[100px] border-t p-2 ${
                  dayObj.day ? "bg-card" : "bg-muted/30"
                }`}
              >
                {dayObj.day && (
                  <>
                    <div className="text-sm font-medium mb-1">
                      {dayObj.day}
                    </div>
                    <div className="space-y-1">
                      {dayObj.events.map((event) => (
                        <div
                          key={event.id}
                          className={`px-2 py-1 rounded text-xs text-white ${getEventColor(event.type)}`}
                        >
                          <div className="font-medium truncate">{event.title}</div>
                          <div className="flex items-center text-white/90">
                            <Clock className="h-3 w-3 mr-1" />
                            {event.startTime}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-3">Upcoming Events</h3>
          <div className="space-y-2">
            {events
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .slice(0, 5)
              .map((event) => (
                <Card key={event.id} className="p-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{event.title}</div>
                      <div className="text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <CalendarDays className="h-3 w-3 mr-1" />
                          {event.date}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {event.startTime} - {event.endTime}
                        </div>
                      </div>
                    </div>
                    <Badge className={getEventColor(event.type)}>
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </Badge>
                  </div>
                </Card>
              ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CalendarPage;
