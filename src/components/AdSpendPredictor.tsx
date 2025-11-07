import { useState } from "react";
import { TrendingUp, Users, DollarSign, Target } from "lucide-react";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";

export function AdSpendPredictor() {
  const [goal, setGoal] = useState("awareness");
  const [platform, setPlatform] = useState("instagram");
  const [budget, setBudget] = useState([50000]);
  const [predicted, setPredicted] = useState(false);

  const handlePredict = () => {
    setPredicted(true);
  };

  const predictions = {
    reach: "285,000 - 340,000",
    cpc: "₹12 - ₹18",
    conversion: "2.4% - 3.8%",
    confidence: 87,
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
      <div className="mb-8">
        <h1 className="text-white mb-2" style={{ fontSize: "28px", fontWeight: 600 }}>
          Ad Spend Predictor
        </h1>
        <p className="text-white/90" style={{ fontSize: "15px" }}>
          Predict campaign performance based on your budget and goals
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Left Panel - Inputs */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-[#333] mb-6" style={{ fontSize: "18px", fontWeight: 500 }}>
              Campaign Parameters
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block mb-3 text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
                  Campaign Goal
                </label>
                <Select value={goal} onValueChange={setGoal}>
                  <SelectTrigger className="border-gray-200 rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="awareness">Brand Awareness</SelectItem>
                    <SelectItem value="engagement">Engagement</SelectItem>
                    <SelectItem value="conversion">Conversion</SelectItem>
                    <SelectItem value="traffic">Website Traffic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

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
                    <SelectItem value="facebook">Facebook</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="google">Google Ads</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block mb-3 text-[#333]" style={{ fontSize: "15px", fontWeight: 500 }}>
                  Budget: ₹{budget[0].toLocaleString('en-IN')}
                </label>
                <Slider
                  value={budget}
                  onValueChange={setBudget}
                  min={10000}
                  max={500000}
                  step={5000}
                  className="mb-2"
                />
                <div className="flex justify-between text-[#999]" style={{ fontSize: "12px" }}>
                  <span>₹10,000</span>
                  <span>₹5,00,000</span>
                </div>
              </div>

              <Button
                onClick={handlePredict}
                className="w-full bg-gradient-to-r from-[#EC6C00] to-[#B83B02] hover:from-[#D65F00] hover:to-[#A33502] text-white rounded-xl h-11 shadow-sm hover:shadow-md transition-all"
                style={{ fontSize: "15px", fontWeight: 500 }}
              >
                <TrendingUp size={18} className="mr-2" strokeWidth={1.8} />
                Predict Performance
              </Button>
            </div>
          </div>

          {predicted && (
            <div className="bg-gradient-to-br from-[#EC6C00] to-[#B83B02] rounded-2xl p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Target size={20} strokeWidth={1.8} />
                <h3 style={{ fontSize: "16px", fontWeight: 500 }}>
                  Recommendation
                </h3>
              </div>
              <p style={{ fontSize: "14px", lineHeight: 1.6, opacity: 0.95 }}>
                Based on historical data, we recommend splitting your budget 60-40 between
                Instagram Stories and Feed posts for optimal engagement with your target audience.
              </p>
            </div>
          )}
        </div>

        {/* Right Panel - Predictions */}
        <div>
          {predicted ? (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-[#333] mb-6" style={{ fontSize: "18px", fontWeight: 500 }}>
                  Predicted Results
                </h2>

                <div className="space-y-4">
                  {/* Predicted Reach */}
                  <div className="bg-gradient-to-br from-[#FFF5ED] to-white border border-gray-200 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center flex-shrink-0">
                        <Users size={22} className="text-white" strokeWidth={1.8} />
                      </div>
                      <div className="flex-1">
                        <div className="text-[#666] mb-1" style={{ fontSize: "13px", fontWeight: 500 }}>
                          Predicted Reach
                        </div>
                        <div className="text-[#5A1A01]" style={{ fontSize: "22px", fontWeight: 600 }}>
                          {predictions.reach}
                        </div>
                        <div className="text-[#666] mt-1" style={{ fontSize: "12px" }}>
                          Unique users who will see your ad
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expected CPC */}
                  <div className="bg-gradient-to-br from-[#FFF5ED] to-white border border-gray-200 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center flex-shrink-0">
                        <DollarSign size={22} className="text-white" strokeWidth={1.8} />
                      </div>
                      <div className="flex-1">
                        <div className="text-[#666] mb-1" style={{ fontSize: "13px", fontWeight: 500 }}>
                          Expected CPC
                        </div>
                        <div className="text-[#5A1A01]" style={{ fontSize: "22px", fontWeight: 600 }}>
                          {predictions.cpc}
                        </div>
                        <div className="text-[#666] mt-1" style={{ fontSize: "12px" }}>
                          Cost per click on your ad
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Conversion Likelihood */}
                  <div className="bg-gradient-to-br from-[#FFF5ED] to-white border border-gray-200 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center flex-shrink-0">
                        <Target size={22} className="text-white" strokeWidth={1.8} />
                      </div>
                      <div className="flex-1">
                        <div className="text-[#666] mb-1" style={{ fontSize: "13px", fontWeight: 500 }}>
                          Conversion Likelihood
                        </div>
                        <div className="text-[#5A1A01]" style={{ fontSize: "22px", fontWeight: 600 }}>
                          {predictions.conversion}
                        </div>
                        <div className="text-[#666] mt-1" style={{ fontSize: "12px" }}>
                          Expected conversion rate
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Confidence Score */}
                  <div className="bg-gradient-to-br from-[#FFF5ED] to-white border border-gray-200 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EC6C00] to-[#B83B02] flex items-center justify-center flex-shrink-0">
                        <TrendingUp size={22} className="text-white" strokeWidth={1.8} />
                      </div>
                      <div className="flex-1">
                        <div className="text-[#666] mb-1" style={{ fontSize: "13px", fontWeight: 500 }}>
                          Confidence Score
                        </div>
                        <div className="text-[#5A1A01]" style={{ fontSize: "22px", fontWeight: 600 }}>
                          {predictions.confidence}%
                        </div>
                        <div className="text-[#666] mt-1 mb-3" style={{ fontSize: "12px" }}>
                          Based on 2,400+ historical ICICI campaigns
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#EC6C00] to-[#B83B02] rounded-full transition-all duration-1000"
                            style={{ width: `${predictions.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-[#333] mb-4" style={{ fontSize: "16px", fontWeight: 500 }}>
                  Campaign Insights
                </h3>
                <div className="space-y-3 text-[#666]" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EC6C00] mt-2 flex-shrink-0"></div>
                    <p>Peak engagement time for your target audience is 7-9 PM on weekdays</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EC6C00] mt-2 flex-shrink-0"></div>
                    <p>Video content performs 2.3x better than static images for this goal</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#EC6C00] mt-2 flex-shrink-0"></div>
                    <p>Consider A/B testing two creative variations for optimal results</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#EC6C00] to-[#B83B02] opacity-10 flex items-center justify-center">
                  <TrendingUp size={40} className="text-[#EC6C00]" strokeWidth={1.5} />
                </div>
                <p className="text-[#666]" style={{ fontSize: "14px" }}>
                  Configure your campaign parameters and click predict to see results
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}