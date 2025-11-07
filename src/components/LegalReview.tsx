import { useState } from "react";
import { Send, Bot, User, CheckCircle, Copy, Upload, FileText, Image as ImageIcon, Video } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  suggestions?: {
    type: string;
    original: string;
    suggested: string;
  }[];
}

export function LegalReview() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello! I'm your Legal Review Assistant. I can help you ensure your marketing content complies with RBI guidelines, ASCI standards, and ICICI Bank's legal requirements. Paste your campaign copy or upload files for review.",
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
    };

    const assistantMessage: Message = {
      id: messages.length + 2,
      role: "assistant",
      content: "I've reviewed your content and found a few areas that need attention:",
      suggestions: [
        {
          type: "RBI Disclaimer",
          original: "Get instant loan approval",
          suggested: "Get loan approval in 24 hours*\n*Subject to credit assessment and RBI guidelines",
        },
        {
          type: "CTA Softening",
          original: "Guaranteed returns on your investment",
          suggested: "Potential returns on your investment*\n*Market-linked returns, subject to market risks",
        },
      ],
    };

    setMessages([...messages, userMessage, assistantMessage]);
    setInput("");
  };

  const handleFileUpload = (type: string) => {
    // Mock file upload
    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: `Uploaded ${type} file: Campaign_Diwali_2025.${type === "document" ? "pdf" : type === "image" ? "jpg" : "mp4"}`,
    };

    const assistantMessage: Message = {
      id: messages.length + 2,
      role: "assistant",
      content: `I've analyzed your ${type} and extracted the following text for compliance review:`,
      suggestions: [
        {
          type: "RBI Disclaimer",
          original: "Get instant loan approval",
          suggested: "Get loan approval in 24 hours*\n*Subject to credit assessment and RBI guidelines",
        },
        {
          type: "CTA Softening",
          original: "Guaranteed returns on your investment",
          suggested: "Potential returns on your investment*\n*Market-linked returns, subject to market risks",
        },
      ],
    };

    setMessages([...messages, userMessage, assistantMessage]);
  };

  const applyAllChanges = () => {
    // Mock apply changes functionality
    const updatedMessage: Message = {
      id: messages.length + 1,
      role: "assistant",
      content: "✅ All suggestions have been applied to your content. Your updated copy is now compliant with regulations and ready to use!",
    };
    setMessages([...messages, updatedMessage]);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-white mb-2" style={{ fontSize: "28px", fontWeight: 600 }}>
            Legal Review Assistant
          </h1>
          <p className="text-white/90" style={{ fontSize: "15px" }}>
            AI-powered legal compliance checking for your marketing content
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Chat Messages */}
          <div className="h-[600px] overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 ${message.role === "user" ? "flex-row-reverse" : ""}`}
              >
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    message.role === "assistant"
                      ? "bg-gradient-to-br from-[#EC6C00] to-[#B83B02]"
                      : "bg-gray-200"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <Bot size={20} className="text-white" strokeWidth={1.8} />
                  ) : (
                    <User size={20} className="text-gray-600" strokeWidth={1.8} />
                  )}
                </div>

                {/* Message Content */}
                <div className={`flex-1 ${message.role === "user" ? "max-w-[80%]" : ""}`}>
                  <div
                    className={`rounded-2xl p-4 ${
                      message.role === "user"
                        ? "bg-[#FFF5ED] border border-[#EC6C00]/20 ml-auto"
                        : "bg-gray-50 border border-gray-200"
                    }`}
                  >
                    <p
                      className={message.role === "user" ? "text-[#5A1A01]" : "text-[#333]"}
                      style={{ fontSize: "14px", lineHeight: 1.6, whiteSpace: "pre-wrap" }}
                    >
                      {message.content}
                    </p>

                    {/* Suggestions */}
                    {message.suggestions && (
                      <div className="mt-4 space-y-3">
                        {message.suggestions.map((suggestion, index) => (
                          <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-xl p-4"
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-6 h-6 rounded-full bg-[#EC6C00] flex items-center justify-center">
                                <span className="text-white" style={{ fontSize: "11px", fontWeight: 600 }}>
                                  {index + 1}
                                </span>
                              </div>
                              <span className="text-[#EC6C00]" style={{ fontSize: "13px", fontWeight: 500 }}>
                                {suggestion.type}
                              </span>
                            </div>

                            <div className="space-y-2">
                              <div>
                                <div className="text-[#999] mb-1" style={{ fontSize: "12px", fontWeight: 500 }}>
                                  Original:
                                </div>
                                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-[#333]" style={{ fontSize: "13px" }}>
                                  {suggestion.original}
                                </div>
                              </div>

                              <div>
                                <div className="text-[#999] mb-1" style={{ fontSize: "12px", fontWeight: 500 }}>
                                  Suggested:
                                </div>
                                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-[#333]" style={{ fontSize: "13px", whiteSpace: "pre-wrap" }}>
                                  {suggestion.suggested}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}

                        <Button
                          onClick={applyAllChanges}
                          className="w-full bg-gradient-to-r from-[#EC6C00] to-[#B83B02] hover:from-[#D65F00] hover:to-[#A33502] text-white rounded-xl h-11 shadow-sm hover:shadow-md transition-all"
                          style={{ fontSize: "15px", fontWeight: 500 }}
                        >
                          <CheckCircle size={18} className="mr-2" strokeWidth={1.8} />
                          Apply All Changes
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            {/* Upload Options */}
            <div className="mb-4 flex gap-3">
              <button
                onClick={() => handleFileUpload("document")}
                className="flex-1 border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-[#EC6C00] hover:bg-white transition-all group"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 group-hover:bg-[#FFF5ED] flex items-center justify-center transition-colors">
                    <FileText size={20} className="text-gray-600 group-hover:text-[#EC6C00]" strokeWidth={1.8} />
                  </div>
                  <div className="text-left">
                    <div className="text-[#333] group-hover:text-[#EC6C00] transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>
                      Upload Document
                    </div>
                    <div className="text-[#999]" style={{ fontSize: "12px" }}>
                      PDF, DOC, TXT
                    </div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleFileUpload("image")}
                className="flex-1 border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-[#EC6C00] hover:bg-white transition-all group"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 group-hover:bg-[#FFF5ED] flex items-center justify-center transition-colors">
                    <ImageIcon size={20} className="text-gray-600 group-hover:text-[#EC6C00]" strokeWidth={1.8} />
                  </div>
                  <div className="text-left">
                    <div className="text-[#333] group-hover:text-[#EC6C00] transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>
                      Upload Image
                    </div>
                    <div className="text-[#999]" style={{ fontSize: "12px" }}>
                      JPG, PNG, SVG
                    </div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleFileUpload("video")}
                className="flex-1 border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-[#EC6C00] hover:bg-white transition-all group"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gray-100 group-hover:bg-[#FFF5ED] flex items-center justify-center transition-colors">
                    <Video size={20} className="text-gray-600 group-hover:text-[#EC6C00]" strokeWidth={1.8} />
                  </div>
                  <div className="text-left">
                    <div className="text-[#333] group-hover:text-[#EC6C00] transition-colors" style={{ fontSize: "14px", fontWeight: 500 }}>
                      Upload Video
                    </div>
                    <div className="text-[#999]" style={{ fontSize: "12px" }}>
                      MP4, MOV, AVI
                    </div>
                  </div>
                </div>
              </button>
            </div>

            <div className="flex gap-4">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Paste your campaign copy here for legal review..."
                className="flex-1 resize-none border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EC6C00] focus:border-transparent bg-white"
                style={{ fontSize: "14px", minHeight: "80px" }}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-gradient-to-r from-[#EC6C00] to-[#B83B02] hover:from-[#D65F00] hover:to-[#A33502] text-white rounded-xl h-11 px-6 self-end shadow-sm hover:shadow-md transition-all disabled:opacity-50"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                <Send size={18} strokeWidth={1.8} />
              </Button>
            </div>

            <div className="mt-4 p-4 bg-white rounded-xl border border-gray-200">
              <div className="flex items-start gap-3">
                <div className="text-[#EC6C00]" style={{ fontSize: "20px" }}>
                  💡
                </div>
                <div>
                  <div className="text-[#333] mb-1" style={{ fontSize: "14px", fontWeight: 500 }}>
                    Quick Tips:
                  </div>
                  <ul className="text-[#666] space-y-1" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                    <li>• Always include appropriate disclaimers for financial products</li>
                    <li>• Avoid absolute terms like "guaranteed" or "risk-free"</li>
                    <li>• Ensure CTAs are clear and compliant with regulations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}