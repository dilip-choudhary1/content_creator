import { useState } from "react";
import { Sparkles, Instagram, Linkedin, Youtube, MessageCircle, Smartphone } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export function GenerateContent() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [tone, setTone] = useState("conversational");
  const [language, setLanguage] = useState("english");
  const [previewType, setPreviewType] = useState<"post" | "story" | "reel">("post");
  const [generatedContent, setGeneratedContent] = useState("");

  const handleGenerate = () => {
    // Mock content generation
    setGeneratedContent(
      `🎉 Exciting news for ICICI Bank customers!\n\nUnlock the best home loan rates this festive season. Get pre-approved in just 30 minutes with our digital process.\n\n✨ Benefits:\n• Interest rates starting at 8.25%*\n• Minimal documentation\n• Quick disbursement\n\nApply now and make your dream home a reality!\n\n*T&C Apply\n#ICICIBank #HomeLoan #DreamHome`
    );
  };

  const getPlatformIcon = () => {
    switch (platform) {
      case "instagram":
        return <Instagram size={18} strokeWidth={1.8} />;
      case "linkedin":
        return <Linkedin size={18} strokeWidth={1.8} />;
      case "youtube":
        return <Youtube size={18} strokeWidth={1.8} />;
      case "whatsapp":
        return <MessageCircle size={18} strokeWidth={1.8} />;
      default:
        return <Instagram size={18} strokeWidth={1.8} />;
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-white mb-2" style={{ fontSize: "28px", fontWeight: 600 }}>
            Generate Content
          </h1>
          <p className="text-white/90" style={{ fontSize: "15px" }}>
            Create engaging social media content with AI assistance
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Left Panel - Input */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <label className="block mb-3 text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
                Content Prompt
              </label>
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the content you want to create... e.g., 'Create a post about home loan festive offers with a warm, inviting tone'"
                className="min-h-[160px] resize-none border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EC6C00] focus:border-transparent"
                style={{ fontSize: "14px" }}
              />
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-6">
              <div>
                <label className="block mb-3 text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
                  Platform
                </label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className="border-gray-200 rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-3 text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
                  Tone
                </label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger className="border-gray-200 rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="formal">Formal</SelectItem>
                    <SelectItem value="conversational">Conversational</SelectItem>
                    <SelectItem value="emotional">Emotional</SelectItem>
                    <SelectItem value="youthful">Youthful</SelectItem>
                    <SelectItem value="meme">Meme</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-3 text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
                  Language
                </label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="border-gray-200 rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="hindi">Hindi</SelectItem>
                    <SelectItem value="marathi">Marathi</SelectItem>
                    <SelectItem value="tamil">Tamil</SelectItem>
                    <SelectItem value="bengali">Bengali</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerate}
                className="w-full bg-gradient-to-r from-[#EC6C00] to-[#B83B02] hover:from-[#D65F00] hover:to-[#A33502] text-white rounded-xl h-11 shadow-sm hover:shadow-md transition-all"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                <Sparkles size={18} className="mr-2" strokeWidth={1.8} />
                Generate Content
              </Button>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
                  Live Preview
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPreviewType("post")}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      previewType === "post"
                        ? "bg-[#FFF5ED] text-[#EC6C00]"
                        : "text-[#666] hover:bg-gray-50"
                    }`}
                    style={{ fontSize: "13px", fontWeight: 500 }}
                  >
                    Post
                  </button>
                  <button
                    onClick={() => setPreviewType("story")}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      previewType === "story"
                        ? "bg-[#FFF5ED] text-[#EC6C00]"
                        : "text-[#666] hover:bg-gray-50"
                    }`}
                    style={{ fontSize: "13px", fontWeight: 500 }}
                  >
                    Story
                  </button>
                  <button
                    onClick={() => setPreviewType("reel")}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      previewType === "reel"
                        ? "bg-[#FFF5ED] text-[#EC6C00]"
                        : "text-[#666] hover:bg-gray-50"
                    }`}
                    style={{ fontSize: "13px", fontWeight: 500 }}
                  >
                    Reel
                  </button>
                </div>
              </div>

              {/* Mobile Preview Mockup */}
              <div className="mx-auto" style={{ maxWidth: "340px" }}>
                <div className="bg-gray-900 rounded-3xl p-3 shadow-2xl">
                  <div className="bg-white rounded-2xl overflow-hidden" style={{ aspectRatio: previewType === "story" ? "9/16" : "1/1" }}>
                    {/* Mock Social Media Header */}
                    <div className="flex items-center gap-3 p-4 border-b border-gray-100">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center">
                        {getPlatformIcon()}
                      </div>
                      <div className="flex-1">
                        <div className="text-[#333]" style={{ fontSize: "13px", fontWeight: 500 }}>
                          ICICI Bank
                        </div>
                        <div className="text-[#999]" style={{ fontSize: "11px" }}>
                          Sponsored
                        </div>
                      </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-4">
                      {generatedContent ? (
                        <div className="whitespace-pre-wrap text-[#333]" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                          {generatedContent}
                        </div>
                      ) : (
                        <div className="text-center py-16">
                          <Smartphone size={48} className="mx-auto text-gray-300 mb-4" strokeWidth={1.5} />
                          <p className="text-[#999]" style={{ fontSize: "13px" }}>
                            Generated content will appear here
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {generatedContent && (
                <div className="mt-6 flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 rounded-xl border-gray-200 hover:bg-gray-50"
                    style={{ fontSize: "13px" }}
                  >
                    Copy Text
                  </Button>
                  <Button
                    className="flex-1 bg-[#EC6C00] hover:bg-[#D65F00] text-white rounded-xl"
                    style={{ fontSize: "13px" }}
                  >
                    Save to Library
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}