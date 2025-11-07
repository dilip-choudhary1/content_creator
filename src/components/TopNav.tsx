import { Bell, User } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

type Page = 
  | "dashboard" 
  | "generate" 
  | "compliance" 
  | "calendar" 
  | "assets" 
  | "adspend" 
  | "legal" 
  | "settings";

interface TopNavProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

const navItems = [
  { id: "dashboard" as Page, label: "Dashboard" },
  { id: "generate" as Page, label: "Generate Content" },
  { id: "compliance" as Page, label: "Compliance Check" },
  { id: "calendar" as Page, label: "Calendar" },
  { id: "assets" as Page, label: "Asset Library" },
  { id: "adspend" as Page, label: "Ad Spend Predictor" },
  { id: "legal" as Page, label: "Legal Review Assistant" },
  { id: "settings" as Page, label: "Settings" },
];

export function TopNav({ currentPage, onPageChange }: TopNavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-6 h-16">
        {/* Logo and Nav Items */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center">
              <span className="text-white text-sm">I</span>
            </div>
            <span className="text-[#5A1A01] tracking-tight" style={{ fontSize: "15px", fontWeight: 600 }}>
              ICICI Marketing Hub
            </span>
          </div>

          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`px-3 py-2 rounded-lg transition-all ${
                  currentPage === item.id
                    ? "bg-[#FFF5ED] text-[#EC6C00]"
                    : "text-[#666] hover:bg-gray-50 hover:text-[#333]"
                }`}
                style={{ fontSize: "13px", fontWeight: 500 }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side - Notifications and Profile */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Bell size={20} className="text-gray-600" strokeWidth={1.8} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EC6C00] rounded-full"></span>
          </button>
          
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-gradient-to-br from-[#EC6C00] to-[#B83B02] text-white">
              <User size={16} />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  );
}