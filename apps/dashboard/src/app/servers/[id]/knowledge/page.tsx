"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function KnowledgeBasePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("websites");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (status === "loading") return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>;
  if (!session) return null;

  const tabs = [
    { id: "websites", label: "Websites", icon: "🌐" },
    { id: "documents", label: "Documents", icon: "📄" },
    { id: "faqs", label: "FAQs", icon: "💬" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">S</div>
              <span className="text-zinc-400 font-medium tracking-wide">SupportPilot Beta</span>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Knowledge Base
            </h1>
            <p className="text-zinc-400 mt-2 text-lg">Train BrainDesk AI on your company data so it can answer questions accurately.</p>
          </div>
          <Button className="bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] rounded-full px-6 h-12 transition-all hover:scale-105 border-none">
            Retrain AI Model
          </Button>
        </header>

        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-2xl w-max backdrop-blur-md">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-white/10 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <main className="relative">
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none opacity-50" />

          {/* Websites Tab */}
          {activeTab === "websites" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6 relative z-10">
              <div className="flex flex-col gap-4 p-6 rounded-2xl border border-white/10 bg-[#121212]/80 backdrop-blur-xl shadow-xl">
                <h2 className="text-xl font-medium">Add Website URL</h2>
                <p className="text-zinc-400 text-sm">BrainDesk will crawl this URL and extract text from all accessible pages.</p>
                <div className="flex gap-4 mt-2">
                  <input 
                    type="url" 
                    placeholder="https://docs.yourcompany.com" 
                    className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                  />
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 h-auto">Crawl</Button>
                </div>
              </div>

              {/* Mock Crawled List */}
              <div className="flex flex-col gap-4">
                <h3 className="text-lg font-medium text-zinc-300 mt-4">Indexed Sources</h3>
                <div className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                    <div>
                      <p className="font-medium text-white">https://acme.com/pricing</p>
                      <p className="text-xs text-zinc-500 mt-1">Indexed 2 hours ago • 4 chunks</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-full">Remove</Button>
                </div>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === "documents" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6 relative z-10">
              <div className="flex flex-col items-center justify-center gap-4 p-12 rounded-2xl border border-dashed border-white/20 bg-[#121212]/50 hover:bg-[#121212]/80 backdrop-blur-xl transition-colors cursor-pointer group">
                <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                  📄
                </div>
                <div className="text-center">
                  <h2 className="text-xl font-medium mb-2">Upload Documents</h2>
                  <p className="text-zinc-400 text-sm max-w-sm mx-auto">Drag and drop your PDF, DOCX, TXT, or Markdown files here, or click to browse.</p>
                </div>
              </div>
            </div>
          )}

          {/* FAQs Tab */}
          {activeTab === "faqs" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col gap-6 relative z-10">
              <div className="flex justify-between items-center">
                <p className="text-zinc-400">Manually add specific questions and their guaranteed answers.</p>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full">+ Add FAQ</Button>
              </div>

              {/* Mock FAQ List */}
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex flex-col gap-3 p-5 rounded-xl border border-white/10 bg-[#121212]/80 backdrop-blur-xl">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-white">How do refunds work?</h3>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white h-8 w-8">✎</Button>
                      <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-300 h-8 w-8">×</Button>
                    </div>
                  </div>
                  <p className="text-sm text-indigo-300 bg-indigo-500/10 p-3 rounded-lg border border-indigo-500/20 leading-relaxed">
                    Refunds are available within 14 days of purchase. Please contact support to initiate the process.
                  </p>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
