import { useState } from "react";
import { Shield, AlertCircle, CheckCircle, AlertTriangle, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";

interface ComplianceIssue {
  type: "violation" | "risk" | "cleared";
  title: string;
  description: string;
  suggestion?: string;
}

export function ComplianceChecker() {
  const [content, setContent] = useState("");
  const [scanned, setScanned] = useState(false);
  const [score, setScore] = useState(0);

  const issues: ComplianceIssue[] = [
    {
      type: "violation",
      title: "Missing RBI Disclaimer",
      description: "Required regulatory disclaimer is missing from the content.",
      suggestion: "Add: 'Terms and conditions apply. Subject to RBI guidelines.'"
    },
    {
      type: "risk",
      title: "Potentially Misleading Claim",
      description: "The phrase 'guaranteed returns' may violate ASCI guidelines.",
      suggestion: "Replace with 'potential returns' or 'indicative returns'"
    },
    {
      type: "cleared",
      title: "Brand Voice Consistency",
      description: "Content aligns with ICICI Bank brand guidelines."
    },
    {
      type: "cleared",
      title: "Tone & Language",
      description: "Professional and customer-friendly tone detected."
    },
    {
      type: "risk",
      title: "Call-to-Action Clarity",
      description: "CTA could be more specific about next steps.",
      suggestion: "Add clear action like 'Visit branch' or 'Apply online'"
    }
  ];

  const handleScan = () => {
    setScanned(true);
    // Simulate scanning animation
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setScore(progress);
      if (progress >= 72) {
        clearInterval(interval);
      }
    }, 100);
  };

  const violations = issues.filter(i => i.type === "violation");
  const risks = issues.filter(i => i.type === "risk");
  const cleared = issues.filter(i => i.type === "cleared");

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-6">
      <div className="mb-8">
        <h1 className="text-white mb-2" style={{ fontSize: "28px", fontWeight: 600 }}>
          Brand Compliance Checker
        </h1>
        <p className="text-white/90" style={{ fontSize: "15px" }}>
          Ensure your content meets brand and regulatory guidelines
        </p>
      </div>

      <div className="grid gap-8">
        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <label className="block mb-3 text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
            Paste Your Campaign Copy
          </label>
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your marketing copy, social media post, or campaign content here for compliance checking..."
            className="min-h-[140px] resize-none border-gray-200 rounded-xl focus:ring-2 focus:ring-[#EC6C00] focus:border-transparent"
            style={{ fontSize: "14px" }}
          />
          <div className="mt-4">
            <Button
              onClick={handleScan}
              disabled={!content}
              className="bg-gradient-to-r from-[#EC6C00] to-[#B83B02] hover:from-[#D65F00] hover:to-[#A33502] text-white rounded-xl h-11 px-6 shadow-sm hover:shadow-md transition-all disabled:opacity-50"
              style={{ fontSize: "15px", fontWeight: 500 }}
            >
              <Shield size={18} className="mr-2" strokeWidth={1.8} />
              Scan for Compliance
            </Button>
          </div>
        </div>

        {scanned && (
          <>
            {/* Score Circle */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="flex items-center justify-center">
                <div className="relative">
                  <svg width="200" height="200" className="transform -rotate-90">
                    <circle
                      cx="100"
                      cy="100"
                      r="85"
                      stroke="#f0f0f0"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="85"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 85}`}
                      strokeDashoffset={`${2 * Math.PI * 85 * (1 - score / 100)}`}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#EC6C00" />
                        <stop offset="100%" stopColor="#B83B02" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-[#5A1A01]" style={{ fontSize: "48px", fontWeight: 600 }}>
                      {score}
                    </div>
                    <div className="text-[#666]" style={{ fontSize: "14px" }}>
                      Compliance Score
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-6">
                <p className="text-[#666] mb-4" style={{ fontSize: "14px" }}>
                  Your content has some issues that need attention
                </p>
                <Button
                  className="bg-gradient-to-r from-[#EC6C00] to-[#B83B02] hover:from-[#D65F00] hover:to-[#A33502] text-white rounded-xl h-11 px-6 shadow-sm hover:shadow-md transition-all"
                  style={{ fontSize: "15px", fontWeight: 500 }}
                >
                  <Sparkles size={18} className="mr-2" strokeWidth={1.8} />
                  Fix All Automatically
                </Button>
              </div>
            </div>

            {/* Issues List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-[#333] mb-6" style={{ fontSize: "18px", fontWeight: 500 }}>
                Compliance Analysis
              </h2>

              <div className="space-y-4">
                {/* Violations */}
                {violations.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle size={18} className="text-red-500" strokeWidth={1.8} />
                      <span className="text-red-600" style={{ fontSize: "14px", fontWeight: 500 }}>
                        Violations ({violations.length})
                      </span>
                    </div>
                    <div className="space-y-3">
                      {violations.map((issue, index) => (
                        <div key={index} className="bg-red-50 border border-red-200 rounded-xl p-4">
                          <h4 className="text-red-900 mb-1" style={{ fontSize: "14px", fontWeight: 500 }}>
                            {issue.title}
                          </h4>
                          <p className="text-red-700 mb-2" style={{ fontSize: "13px" }}>
                            {issue.description}
                          </p>
                          {issue.suggestion && (
                            <div className="bg-white rounded-lg p-3 mt-2">
                              <span className="text-[#666]" style={{ fontSize: "12px", fontWeight: 500 }}>
                                Suggestion:
                              </span>
                              <p className="text-[#333] mt-1" style={{ fontSize: "13px" }}>
                                {issue.suggestion}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Risks */}
                {risks.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle size={18} className="text-yellow-600" strokeWidth={1.8} />
                      <span className="text-yellow-700" style={{ fontSize: "14px", fontWeight: 500 }}>
                        Potential Risks ({risks.length})
                      </span>
                    </div>
                    <div className="space-y-3">
                      {risks.map((issue, index) => (
                        <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                          <h4 className="text-yellow-900 mb-1" style={{ fontSize: "14px", fontWeight: 500 }}>
                            {issue.title}
                          </h4>
                          <p className="text-yellow-700 mb-2" style={{ fontSize: "13px" }}>
                            {issue.description}
                          </p>
                          {issue.suggestion && (
                            <div className="bg-white rounded-lg p-3 mt-2">
                              <span className="text-[#666]" style={{ fontSize: "12px", fontWeight: 500 }}>
                                Suggestion:
                              </span>
                              <p className="text-[#333] mt-1" style={{ fontSize: "13px" }}>
                                {issue.suggestion}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Cleared */}
                {cleared.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle size={18} className="text-green-600" strokeWidth={1.8} />
                      <span className="text-green-700" style={{ fontSize: "14px", fontWeight: 500 }}>
                        Cleared ({cleared.length})
                      </span>
                    </div>
                    <div className="space-y-3">
                      {cleared.map((issue, index) => (
                        <div key={index} className="bg-green-50 border border-green-200 rounded-xl p-4">
                          <h4 className="text-green-900 mb-1" style={{ fontSize: "14px", fontWeight: 500 }}>
                            {issue.title}
                          </h4>
                          <p className="text-green-700" style={{ fontSize: "13px" }}>
                            {issue.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
    </div>
  );
}