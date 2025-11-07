import { useState } from "react";
import {
  Search,
  Mic,
  FileText,
  Video,
  ShieldCheck,
  Eye,
  Mic2,
  ChevronDown,
  TrendingUp,
  Clock,
} from "lucide-react";
import { Button } from "./ui/button";

export function Dashboard() {
  const [showMoreTools, setShowMoreTools] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const campaigns = [
    {
      title: "Diwali Savings Campaign",
      label: "Recent Campaign",
      performance: "+34% engagement",
      image:
        "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=400&h=300&fit=crop",
    },
    {
      title: "Home Loan Promo",
      label: "Top Performing",
      performance: "2.4M reach",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
    },
    {
      title: "Credit Card Launch",
      label: "Ready Template",
      performance: "Ready to use",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
    },
    {
      title: "Investment Awareness",
      label: "Recent Campaign",
      performance: "+28% CTR",
      image:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop",
    },
  ];

  return (
    <div className="pb-24">
      {/* Voice Listening Modal */}
      {isListening && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setIsListening(false)}
        >
          <div
            className="bg-white rounded-3xl p-12 max-w-md mx-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              {/* Animated Mic Icon */}
              <div className="relative mx-auto w-32 h-32 mb-6">
                {/* Pulsing Rings */}
                <div className="absolute inset-0 rounded-full bg-[#EC6C00]/20 animate-ping"></div>
                <div className="absolute inset-2 rounded-full bg-[#EC6C00]/30 animate-pulse"></div>

                {/* Mic Circle */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center">
                  <Mic
                    size={48}
                    className="text-white"
                    strokeWidth={1.8}
                  />
                </div>
              </div>

              <h3
                className="text-[#5A1A01] mb-2"
                style={{ fontSize: "22px", fontWeight: 600 }}
              >
                Listening...
              </h3>
              <p
                className="text-[#666] mb-6"
                style={{ fontSize: "14px" }}
              >
                Speak your marketing content idea
              </p>

              {/* Waveform Animation */}
              <div className="flex items-center justify-center gap-1 h-16 mb-6">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-gradient-to-t from-[#EC6C00] to-[#B83B02] rounded-full"
                    style={{
                      height: "20px",
                      animation: `wave 1s ease-in-out ${i * 0.1}s infinite`,
                    }}
                  ></div>
                ))}
              </div>

              <Button
                onClick={() => setIsListening(false)}
                variant="outline"
                className="border-2 border-gray-300 hover:border-[#EC6C00] hover:bg-[#FFF5ED] text-[#333] rounded-xl px-8"
                style={{ fontSize: "14px", fontWeight: 500 }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#EC6C00] to-[#B83B02] px-6 py-20">
        {/* Wave Pattern Background */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q 25 30, 50 50 T 100 50 V 100 H 0 Z' fill='white'/%3E%3C/svg%3E")`,
            backgroundSize: "400px 200px",
            backgroundRepeat: "repeat-x",
          }}
        ></div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-10">
            <h1
              className="text-white mb-4"
              style={{ fontSize: "32px", fontWeight: 600 }}
            >
              AI Marketing Content Center
            </h1>
            <p
              className="text-white/95"
              style={{ fontSize: "17px", fontWeight: 400 }}
            >
              Create campaigns faster with brand-safe AI.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-full shadow-xl flex items-center px-6 py-4">
              <Search
                size={20}
                className="text-gray-400 mr-3"
                strokeWidth={1.8}
              />
              <input
                type="text"
                placeholder="Search templates, campaigns, or ask AI to create content..."
                className="flex-1 outline-none bg-transparent"
                style={{ fontSize: "14px" }}
              />
              <button
                className="ml-2 p-2 hover:bg-gray-50 rounded-full transition-colors"
                onClick={() => setIsListening(!isListening)}
              >
                <Mic
                  size={20}
                  className="text-gray-400"
                  strokeWidth={1.8}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-12">
        {/* Feature Tools Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <h2
            className="text-[#5A1A01] mb-6"
            style={{ fontSize: "18px", fontWeight: 500 }}
          >
           
          </h2>

          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Generate Post */}
            <button className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center mb-4">
                <FileText
                  size={22}
                  className="text-white"
                  strokeWidth={1.8}
                />
              </div>
              <h3
                className="text-[#333] mb-2"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                Generate Post
              </h3>
              <p
                className="text-[#666]"
                style={{ fontSize: "13px", fontWeight: 400 }}
              >
                Create social media posts with AI assistance
              </p>
            </button>

            {/* Generate Short Video */}
            <button className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center mb-4">
                <Video
                  size={22}
                  className="text-white"
                  strokeWidth={1.8}
                />
              </div>
              <h3
                className="text-[#333] mb-2"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                Generate Short Video
              </h3>
              <p
                className="text-[#666]"
                style={{ fontSize: "13px", fontWeight: 400 }}
              >
                Create video content for reels and stories
              </p>
            </button>

            {/* Brand Compliance Scan */}
            <button className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center mb-4">
                <ShieldCheck
                  size={22}
                  className="text-white"
                  strokeWidth={1.8}
                />
              </div>
              <h3
                className="text-[#333] mb-2"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                Brand Compliance Scan
              </h3>
              <p
                className="text-[#666]"
                style={{ fontSize: "13px", fontWeight: 400 }}
              >
                Ensure content meets brand guidelines
              </p>
            </button>
          </div>

          {/* Additional Tools (Collapsible) */}
          {showMoreTools && (
            <div className="grid grid-cols-3 gap-6 mb-6">
              <button className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center mb-4">
                  <Eye
                    size={22}
                    className="text-white"
                    strokeWidth={1.8}
                  />
                </div>
                <h3
                  className="text-[#333] mb-2"
                  style={{ fontSize: "15px", fontWeight: 500 }}
                >
                  View Campaigns
                </h3>
                <p
                  className="text-[#666]"
                  style={{ fontSize: "13px", fontWeight: 400 }}
                >
                  Browse and manage all campaigns
                </p>
              </button>

              <button className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-left">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center mb-4">
                  <Mic2
                    size={22}
                    className="text-white"
                    strokeWidth={1.8}
                  />
                </div>
                <h3
                  className="text-[#333] mb-2"
                  style={{ fontSize: "15px", fontWeight: 500 }}
                >
                  Voice-to-Post Generator
                </h3>
                <p
                  className="text-[#666]"
                  style={{ fontSize: "13px", fontWeight: 400 }}
                >
                  Create posts using voice commands
                </p>
              </button>
            </div>
          )}

          <div className="text-center">
            <Button
              variant="ghost"
              onClick={() => setShowMoreTools(!showMoreTools)}
              className="text-[#EC6C00] hover:text-[#B83B02] hover:bg-[#FFF5ED]"
              style={{ fontSize: "13px" }}
            >
              {showMoreTools
                ? "Show Less Tools"
                : "Show More Tools"}
              <ChevronDown
                size={16}
                className={`ml-2 transition-transform ${showMoreTools ? "rotate-180" : ""}`}
              />
            </Button>
          </div>
        </div>

        {/* Campaigns & Templates Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="mb-6">
            <h2
              className="text-[#5A1A01] mb-1"
              style={{ fontSize: "18px", fontWeight: 500 }}
            >
              Campaigns & Templates
            </h2>
            <p
              className="text-[#666]"
              style={{ fontSize: "13px", fontWeight: 400 }}
            >
              Recent work and top performing creatives
            </p>
          </div>

          <div className="overflow-x-auto -mx-8 px-8 pb-4">
            <div
              className="flex gap-6"
              style={{ minWidth: "max-content" }}
            >
              {campaigns.map((campaign, index) => (
                <div
                  key={index}
                  className="group w-72 bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer flex-shrink-0"
                >
                  <div className="relative h-40 overflow-hidden bg-gray-100">
                    <img
                      src={campaign.image}
                      alt={campaign.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3">
                      <span
                        className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[#EC6C00]"
                        style={{
                          fontSize: "11px",
                          fontWeight: 500,
                        }}
                      >
                        {campaign.label}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3
                      className="text-[#333] mb-2"
                      style={{
                        fontSize: "15px",
                        fontWeight: 500,
                      }}
                    >
                      {campaign.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[#666]">
                      {campaign.label === "Top Performing" ? (
                        <TrendingUp
                          size={14}
                          strokeWidth={1.8}
                        />
                      ) : (
                        <Clock size={14} strokeWidth={1.8} />
                      )}
                      <span style={{ fontSize: "13px" }}>
                        {campaign.performance}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}