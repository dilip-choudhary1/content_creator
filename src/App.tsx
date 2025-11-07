import { useState } from "react";
import { TopNav } from "./components/TopNav";
import { Dashboard } from "./components/Dashboard";
import { GenerateContent } from "./components/GenerateContent";
import { ComplianceChecker } from "./components/ComplianceChecker";
import { CalendarView } from "./components/CalendarView";
import { AssetLibrary } from "./components/AssetLibrary";
import { AdSpendPredictor } from "./components/AdSpendPredictor";
import { LegalReview } from "./components/LegalReview";

type Page = 
  | "dashboard" 
  | "generate" 
  | "compliance" 
  | "calendar" 
  | "assets" 
  | "adspend" 
  | "legal" 
  | "settings";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "generate":
        return <GenerateContent />;
      case "compliance":
        return <ComplianceChecker />;
      case "calendar":
        return <CalendarView />;
      case "assets":
        return <AssetLibrary />;
      case "adspend":
        return <AdSpendPredictor />;
      case "legal":
        return <LegalReview />;
      case "settings":
        return <Dashboard />; // Placeholder
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EC6C00] via-[#F37021] to-[#EC6C00]">
      <TopNav currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="pt-16">
        {renderPage()}
      </main>
    </div>
  );
}