import { useState } from "react";
import { Search, Filter, Download, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface Template {
  id: number;
  title: string;
  category: string;
  festival?: string;
  year: string;
  thumbnail: string;
  color: string;
}

export function AssetLibrary() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const filterCategories = [
    { label: "All", value: "all" },
    { label: "Social Media", value: "social" },
    { label: "Email", value: "email" },
    { label: "Print", value: "print" },
  ];

  const festivalFilters = ["Diwali", "Holi", "New Year", "Independence Day"];
  const audienceFilters = ["Millennials", "Gen Z", "Professionals", "Seniors"];
  const colorFilters = ["Orange", "Red", "Blue", "Green"];

  const templates: Template[] = [
    {
      id: 1,
      title: "Diwali Savings Banner",
      category: "Social Media",
      festival: "Diwali",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=400&h=300&fit=crop",
      color: "Orange"
    },
    {
      id: 2,
      title: "Home Loan Campaign",
      category: "Email",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
      color: "Blue"
    },
    {
      id: 3,
      title: "Credit Card Poster",
      category: "Print",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      color: "Orange"
    },
    {
      id: 4,
      title: "Investment Instagram Post",
      category: "Social Media",
      year: "2024",
      thumbnail: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop",
      color: "Green"
    },
    {
      id: 5,
      title: "New Year Offer",
      category: "Social Media",
      festival: "New Year",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=400&h=300&fit=crop",
      color: "Red"
    },
    {
      id: 6,
      title: "Savings Account Brochure",
      category: "Print",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1554224311-beee4ece0a76?w=400&h=300&fit=crop",
      color: "Blue"
    },
    {
      id: 7,
      title: "Insurance Newsletter",
      category: "Email",
      year: "2025",
      thumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop",
      color: "Orange"
    },
    {
      id: 8,
      title: "FD Rates Social Card",
      category: "Social Media",
      year: "2024",
      thumbnail: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=300&fit=crop",
      color: "Green"
    },
  ];

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">
      <div className="mb-8">
        <h1 className="text-white mb-2" style={{ fontSize: "28px", fontWeight: 600 }}>
          Asset Library
        </h1>
        <p className="text-white/90" style={{ fontSize: "15px" }}>
          Browse and use approved marketing templates
        </p>
      </div>

      {/* Search and Category Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" strokeWidth={1.8} />
            <input
              type="text"
              placeholder="Search templates..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#EC6C00] focus:border-transparent"
              style={{ fontSize: "14px" }}
            />
          </div>
          <Button
            variant="outline"
            className="h-11 px-4 rounded-xl border-gray-200"
            style={{ fontSize: "14px" }}
          >
            <Filter size={18} className="mr-2" strokeWidth={1.8} />
            Filters
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterCategories.map((category) => (
            <button
              key={category.value}
              onClick={() => toggleFilter(category.value)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedFilters.includes(category.value)
                  ? "bg-[#EC6C00] text-white shadow-sm"
                  : "bg-gray-100 text-[#666] hover:bg-gray-200"
              }`}
              style={{ fontSize: "13px", fontWeight: 500 }}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mb-6 space-y-4">
        <div>
          <div className="text-[#666] mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>
            Festival
          </div>
          <div className="flex flex-wrap gap-2">
            {festivalFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => toggleFilter(filter)}
                className={`px-3 py-1.5 rounded-full border transition-all ${
                  selectedFilters.includes(filter)
                    ? "border-[#EC6C00] bg-[#FFF5ED] text-[#EC6C00]"
                    : "border-gray-200 bg-white text-[#666] hover:border-gray-300"
                }`}
                style={{ fontSize: "12px", fontWeight: 500 }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[#666] mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>
            Audience Persona
          </div>
          <div className="flex flex-wrap gap-2">
            {audienceFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => toggleFilter(filter)}
                className={`px-3 py-1.5 rounded-full border transition-all ${
                  selectedFilters.includes(filter)
                    ? "border-[#EC6C00] bg-[#FFF5ED] text-[#EC6C00]"
                    : "border-gray-200 bg-white text-[#666] hover:border-gray-300"
                }`}
                style={{ fontSize: "12px", fontWeight: 500 }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[#666] mb-2" style={{ fontSize: "13px", fontWeight: 500 }}>
            Color Palette
          </div>
          <div className="flex flex-wrap gap-2">
            {colorFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => toggleFilter(filter)}
                className={`px-3 py-1.5 rounded-full border transition-all ${
                  selectedFilters.includes(filter)
                    ? "border-[#EC6C00] bg-[#FFF5ED] text-[#EC6C00]"
                    : "border-gray-200 bg-white text-[#666] hover:border-gray-300"
                }`}
                style={{ fontSize: "12px", fontWeight: 500 }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-4 gap-6">
        {templates.map((template) => (
          <div
            key={template.id}
            className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img
                src={template.thumbnail}
                alt={template.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <Button
                  size="sm"
                  className="bg-white text-[#333] hover:bg-gray-100 h-9 px-4 rounded-lg shadow-lg"
                  style={{ fontSize: "13px" }}
                >
                  <Eye size={16} className="mr-1.5" strokeWidth={1.8} />
                  Preview
                </Button>
                <Button
                  size="sm"
                  className="bg-[#EC6C00] text-white hover:bg-[#D65F00] h-9 px-4 rounded-lg shadow-lg"
                  style={{ fontSize: "13px" }}
                >
                  <Download size={16} className="mr-1.5" strokeWidth={1.8} />
                  Use
                </Button>
              </div>
              <div className="absolute top-3 right-3">
                <Badge className="bg-white/95 backdrop-blur-sm text-[#333] hover:bg-white border-0">
                  {template.category}
                </Badge>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-[#333] mb-2" style={{ fontSize: "15px", fontWeight: 500 }}>
                {template.title}
              </h3>
              <div className="flex items-center gap-2 text-[#666]" style={{ fontSize: "12px" }}>
                {template.festival && (
                  <span className="px-2 py-0.5 bg-[#FFF5ED] text-[#EC6C00] rounded">
                    {template.festival}
                  </span>
                )}
                <span>{template.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}