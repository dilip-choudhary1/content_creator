import { useState } from "react";
import { ChevronLeft, ChevronRight, Lightbulb, Clock } from "lucide-react";
import { Button } from "./ui/button";

interface ScheduledPost {
  id: number;
  title: string;
  platform: string;
  time: string;
  thumbnail: string;
}

interface DayContent {
  date: number;
  posts: ScheduledPost[];
}

export function CalendarView() {
  const [currentMonth] = useState("November 2025");
  
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  const calendarDays: (DayContent | null)[] = [
    null, null, null, null, null, null,
    { date: 1, posts: [] },
    { date: 2, posts: [] },
    { date: 3, posts: [] },
    { date: 4, posts: [{ id: 1, title: "Credit Card Launch", platform: "Instagram", time: "10:00 AM", thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=80&h=80&fit=crop" }] },
    { date: 5, posts: [] },
    { date: 6, posts: [] },
    { date: 7, posts: [] },
    { date: 8, posts: [{ id: 2, title: "Diwali Offer", platform: "LinkedIn", time: "9:00 AM", thumbnail: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=80&h=80&fit=crop" }] },
    { date: 9, posts: [] },
    { date: 10, posts: [] },
    { date: 11, posts: [] },
    { date: 12, posts: [{ id: 3, title: "Home Loan Promo", platform: "Instagram", time: "2:00 PM", thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=80&h=80&fit=crop" }, { id: 4, title: "Investment Tips", platform: "LinkedIn", time: "4:00 PM", thumbnail: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=80&h=80&fit=crop" }] },
    { date: 13, posts: [] },
    { date: 14, posts: [] },
    { date: 15, posts: [] },
    { date: 16, posts: [] },
    { date: 17, posts: [] },
    { date: 18, posts: [{ id: 5, title: "Savings Account", platform: "Instagram", time: "11:00 AM", thumbnail: "https://images.unsplash.com/photo-1554224311-beee4ece0a76?w=80&h=80&fit=crop" }] },
    { date: 19, posts: [] },
    { date: 20, posts: [] },
    { date: 21, posts: [] },
    { date: 22, posts: [] },
    { date: 23, posts: [] },
    { date: 24, posts: [] },
    { date: 25, posts: [] },
    { date: 26, posts: [] },
    { date: 27, posts: [] },
    { date: 28, posts: [] },
    { date: 29, posts: [] },
    { date: 30, posts: [] },
  ];

  const unscheduledContent = [
    { id: 6, title: "Insurance Campaign", platform: "LinkedIn", thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=80&h=80&fit=crop" },
    { id: 7, title: "FD Rates Update", platform: "Instagram", thumbnail: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=80&h=80&fit=crop" },
    { id: 8, title: "Customer Story", platform: "LinkedIn", thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=80&h=80&fit=crop" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-white mb-2" style={{ fontSize: "28px", fontWeight: 600 }}>
            Campaign Calendar
          </h1>
          <p className="text-white/90" style={{ fontSize: "15px" }}>
            Schedule and manage your content calendar
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-[#EC6C00] to-[#B83B02] hover:from-[#D65F00] hover:to-[#A33502] text-white rounded-xl h-11 px-6 shadow-sm hover:shadow-md transition-all"
          style={{ fontSize: "15px", fontWeight: 500 }}
        >
          <Lightbulb size={18} className="mr-2" strokeWidth={1.8} />
          Suggested Best Posting Times
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[#333]" style={{ fontSize: "18px", fontWeight: 500 }}>
                {currentMonth}
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg border-gray-200">
                  <ChevronLeft size={16} strokeWidth={1.8} />
                </Button>
                <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg border-gray-200">
                  <ChevronRight size={16} strokeWidth={1.8} />
                </Button>
              </div>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-[#666] py-2"
                  style={{ fontSize: "13px", fontWeight: 500 }}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, index) => (
                <div
                  key={index}
                  className={`min-h-[100px] rounded-xl border transition-all ${
                    day
                      ? "bg-white border-gray-200 hover:border-[#EC6C00] hover:shadow-sm cursor-pointer"
                      : "bg-gray-50 border-transparent"
                  }`}
                >
                  {day && (
                    <div className="p-2">
                      <div className="text-[#333] mb-1" style={{ fontSize: "13px", fontWeight: 500 }}>
                        {day.date}
                      </div>
                      <div className="space-y-1">
                        {day.posts.map((post) => (
                          <div
                            key={post.id}
                            className="bg-gradient-to-br from-[#EC6C00] to-[#B83B02] rounded-lg p-1.5 group hover:shadow-md transition-shadow"
                          >
                            <div className="flex items-center gap-1.5">
                              <img
                                src={post.thumbnail}
                                alt={post.title}
                                className="w-6 h-6 rounded object-cover"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="text-white truncate" style={{ fontSize: "10px", fontWeight: 500 }}>
                                  {post.title}
                                </div>
                                <div className="text-white/80" style={{ fontSize: "9px" }}>
                                  {post.time}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Unscheduled Content Queue */}
        <div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Clock size={18} className="text-[#EC6C00]" strokeWidth={1.8} />
              <h3 className="text-[#333]" style={{ fontSize: "18px", fontWeight: 500 }}>
                Unscheduled Content
              </h3>
            </div>

            <div className="space-y-3">
              {unscheduledContent.map((content) => (
                <div
                  key={content.id}
                  className="border border-gray-200 rounded-xl p-3 hover:border-[#EC6C00] hover:shadow-sm transition-all cursor-move"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={content.thumbnail}
                      alt={content.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[#333] truncate mb-1" style={{ fontSize: "14px", fontWeight: 500 }}>
                        {content.title}
                      </div>
                      <div className="text-[#666]" style={{ fontSize: "12px" }}>
                        {content.platform}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-[#FFF5ED] rounded-xl">
              <p className="text-[#5A1A01]" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                💡 Tip: Drag and drop posts onto calendar dates to schedule them.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}