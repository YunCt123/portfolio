"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ExternalLink,
  RotateCw,
  ShieldCheck,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  CheckCircle2,
  Sparkles,
  Layers,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type ProjectKey = "rex-english" | "cobi-bread";
type RexTab = "web" | "zalo";
type CobiTab = "desktop" | "mobile";

function LiveDemoContent() {
  const searchParams = useSearchParams();
  const initialProject: ProjectKey =
    searchParams.get("project") === "cobi-bread" ? "cobi-bread" : "rex-english";
  const initialRexTab: RexTab =
    searchParams.get("demo") === "zalo" ? "zalo" : "web";
  const initialCobiTab: CobiTab =
    searchParams.get("demo") === "mobile" ? "mobile" : "desktop";

  const rexProject = portfolioData.projects[0]; // Rex-English
  const cobiProject = portfolioData.projects[1]; // Cobi Bread

  const [selectedProject, setSelectedProject] =
    useState<ProjectKey>(initialProject);
  const [rexTab, setRexTab] = useState<RexTab>(initialRexTab);
  const [cobiTab, setCobiTab] = useState<CobiTab>(initialCobiTab);
  const [isLoading, setIsLoading] = useState(false);
  const [iframeKey, setIframeKey] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const projectParam = searchParams.get("project");
    const demoParam = searchParams.get("demo");

    if (projectParam === "cobi-bread") {
      setSelectedProject("cobi-bread");
      if (demoParam === "mobile") {
        setCobiTab("mobile");
      } else if (demoParam === "desktop" || demoParam === "web") {
        setCobiTab("desktop");
      }
    } else if (projectParam === "rex-english" || demoParam === "zalo" || demoParam === "web") {
      setSelectedProject("rex-english");
      if (demoParam === "zalo") {
        setRexTab("zalo");
      } else if (demoParam === "web") {
        setRexTab("web");
      }
    }
  }, [searchParams]);

  const handleProjectSwitch = (project: ProjectKey) => {
    if (project === selectedProject) return;
    setIsLoading(true);
    setSelectedProject(project);
    setIframeKey((prev) => prev + 1);
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleRexTabChange = (tab: RexTab) => {
    setIsLoading(true);
    setRexTab(tab);
    setIframeKey((prev) => prev + 1);
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleCobiTabChange = (tab: CobiTab) => {
    setIsLoading(true);
    setCobiTab(tab);
    setIframeKey((prev) => prev + 1);
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
    setTimeout(() => setIsLoading(false), 500);
  };

  const isRex = selectedProject === "rex-english";
  const isMobileFrame = isRex ? rexTab === "zalo" : cobiTab === "mobile";

  const currentUrl = isRex
    ? rexTab === "web"
      ? "https://rexenglish.com"
      : "https://rex-zalomini-app.vercel.app/"
    : "https://cobibreadfe.vercel.app/";

  const currentProject = isRex ? rexProject : cobiProject;

  return (
    <div
      className={`space-y-8 ${
        isFullscreen
          ? "fixed inset-0 z-50 bg-zinc-950 p-4 overflow-y-auto"
          : "py-10 max-w-7xl mx-auto px-4 sm:px-6"
      }`}
    >
      {/* Project Selector Switcher (Top of Page) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Select project live demo"
          className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-zinc-100/90 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs"
        >
          <button
            role="tab"
            aria-selected={isRex}
            onClick={() => handleProjectSwitch("rex-english")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              isRex
                ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white font-bold shadow-xs border border-zinc-200/80 dark:border-zinc-700"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isRex ? "bg-cyan-500" : "bg-zinc-400 dark:bg-zinc-600"
              }`}
            />
            <span>Rex-English</span>
          </button>

          <button
            role="tab"
            aria-selected={!isRex}
            onClick={() => handleProjectSwitch("cobi-bread")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              !isRex
                ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white font-bold shadow-xs border border-zinc-200/80 dark:border-zinc-700"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                !isRex ? "bg-cyan-500" : "bg-zinc-400 dark:bg-zinc-600"
              }`}
            />
            <span>Cobi Bread</span>
          </button>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <Layers size={13} className="text-cyan-500" />
          <span>2 Live Production Demos Available</span>
        </div>
      </div>

      {/* Top Header */}
      {!isFullscreen && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
          {isRex ? (
            <>
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                  </span>
                  <span>Interactive Live Demo Studio</span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-zinc-100 tracking-tight">
                  Rex-English Live Demonstrations
                </h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Experience the dual production ecosystem of Rex English: the{" "}
                  <strong>Desktop Web Platform</strong> and the{" "}
                  <strong>Mobile Zalo Mini App</strong>, embedded directly in this
                  interactive studio.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={currentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
                >
                  <ExternalLink size={14} />
                  <span>
                    Open {rexTab === "web" ? "rexenglish.com" : "Zalo Mini App"}
                  </span>
                </a>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                    </span>
                    <span>Interactive Live Demo Studio</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium">
                    Next.js &amp; NestJS
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-zinc-100 tracking-tight">
                  Cobi Bread — Live Store Demo
                </h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  A live bakery storefront with real-time ordering — try the actual
                  production site, embedded below.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://cobibreadfe.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
                >
                  <ExternalLink size={14} />
                  <span>Launch Live Demo</span>
                </a>
              </div>
            </>
          )}
        </div>
      )}

      {/* Viewport Switcher Tabs */}
      {isRex ? (
        <div className="flex flex-wrap items-center gap-3">
          {/* Rex Tab 1: Web Platform */}
          <button
            onClick={() => handleRexTabChange("web")}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-medium font-mono transition-all ${
              rexTab === "web"
                ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/25 font-bold"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700"
            }`}
          >
            <Monitor size={16} />
            <span>Rex English — Web Platform (Desktop)</span>
            <span
              className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                rexTab === "web"
                  ? "bg-white/20 text-white"
                  : "bg-cyan-500/10 text-cyan-500"
              }`}
            >
              Live Web
            </span>
          </button>

          {/* Rex Tab 2: Zalo Mini App */}
          <button
            onClick={() => handleRexTabChange("zalo")}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-medium font-mono transition-all ${
              rexTab === "zalo"
                ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/25 font-bold"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700"
            }`}
          >
            <Smartphone size={16} />
            <span>Rex English — Zalo Mini App (Mobile)</span>
            <span
              className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                rexTab === "zalo"
                  ? "bg-white/20 text-white"
                  : "bg-emerald-500/10 text-emerald-500"
              }`}
            >
              Live App
            </span>
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          {/* Cobi Tab 1: Desktop */}
          <button
            onClick={() => handleCobiTabChange("desktop")}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-medium font-mono transition-all ${
              cobiTab === "desktop"
                ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/25 font-bold"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700"
            }`}
          >
            <Monitor size={16} />
            <span>cobibreadfe.vercel.app (Desktop)</span>
            <span
              className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                cobiTab === "desktop"
                  ? "bg-white/20 text-white"
                  : "bg-cyan-500/10 text-cyan-500"
              }`}
            >
              Live Web
            </span>
          </button>

          {/* Cobi Tab 2: Mobile view */}
          <button
            onClick={() => handleCobiTabChange("mobile")}
            className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-medium font-mono transition-all ${
              cobiTab === "mobile"
                ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/25 font-bold"
                : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-700"
            }`}
          >
            <Smartphone size={16} />
            <span>Mobile view</span>
            <span
              className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold ${
                cobiTab === "mobile"
                  ? "bg-white/20 text-white"
                  : "bg-emerald-500/10 text-emerald-500"
              }`}
            >
              Mobile
            </span>
          </button>
        </div>
      )}

      {/* Main Container */}
      <div className="space-y-4">
        {/* Browser / Frame Top Bar */}
        <div className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
          {/* Traffic lights & reload */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400/90" />
              <span className="w-3 h-3 rounded-full bg-amber-400/90" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
            </div>

            <button
              onClick={handleReload}
              aria-label="Reload demo"
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors ml-2"
              title="Refresh frame"
            >
              <RotateCw size={14} className={isLoading ? "animate-spin" : ""} />
            </button>
          </div>

          {/* Browser Address Bar */}
          <div className="flex-1 max-w-xl mx-auto">
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-600 dark:text-zinc-400 truncate">
              <ShieldCheck size={13} className="text-emerald-500 shrink-0" />
              <span className="truncate">{currentUrl}</span>
            </div>
          </div>

          {/* Right: Mode Indicator & Fullscreen toggle */}
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-cyan-600 dark:text-cyan-400">
              {!isMobileFrame ? (
                <>
                  <Monitor size={13} />
                  <span>Desktop Interface</span>
                </>
              ) : (
                <>
                  <Smartphone size={13} />
                  <span>{isRex ? "Zalo Mini App (Mobile)" : "Mobile View"}</span>
                </>
              )}
            </div>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              aria-label="Toggle fullscreen"
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Studio"}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>

        {/* Viewport Render: Shared Desktop View or Smartphone Mockup Frame */}
        <div className="flex justify-center transition-all duration-300">
          {!isMobileFrame ? (
            /* Desktop Full-width Browser Window */
            <div className="w-full rounded-3xl bg-zinc-900 border border-zinc-300 dark:border-zinc-800 shadow-2xl overflow-hidden relative">
              <div className="relative w-full h-[680px] sm:h-[800px] bg-white dark:bg-zinc-950">
                {isLoading && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-zinc-950/80 backdrop-blur-xs text-white space-y-3">
                    <RotateCw size={24} className="animate-spin text-cyan-400" />
                    <p className="text-xs font-mono text-zinc-400">
                      Connecting to {isRex ? "rexenglish.com" : "cobibreadfe.vercel.app"}...
                    </p>
                  </div>
                )}

                <iframe
                  key={`${selectedProject}-desktop-${iframeKey}`}
                  src={currentUrl}
                  title={
                    isRex
                      ? "Rex English Web Platform"
                      : "Cobi Bread Live Store Demo (Desktop)"
                  }
                  className="w-full h-full border-0 bg-white"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  loading="lazy"
                />

                <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
                  <a
                    href={currentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-zinc-950/90 text-white text-xs font-mono border border-zinc-800 hover:bg-zinc-900 transition-colors flex items-center gap-2 shadow-xl backdrop-blur-sm"
                  >
                    <ExternalLink size={13} />
                    <span>
                      {isRex ? "Open rexenglish.com" : "Launch Live Demo"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Smartphone Mockup Frame */
            <div className="w-full max-w-[420px] p-3.5 bg-zinc-900 border-4 border-zinc-700 rounded-[44px] shadow-2xl space-y-2 relative transition-all">
              {/* Phone Speaker & Camera Notch */}
              <div className="flex justify-center items-center gap-2 pt-1 pb-1">
                <div className="w-16 h-1.5 bg-zinc-700 rounded-full" />
                <div className="w-2.5 h-2.5 bg-zinc-800 rounded-full" />
              </div>

              {/* Mobile Phone Screen */}
              <div className="relative w-full h-[680px] bg-white dark:bg-zinc-950 rounded-[32px] overflow-hidden">
                {isLoading && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-zinc-950/80 backdrop-blur-xs text-white space-y-3">
                    <RotateCw size={24} className="animate-spin text-cyan-400" />
                    <p className="text-xs font-mono text-zinc-400">
                      {isRex
                        ? "Launching Zalo Mini App..."
                        : "Loading Cobi Bread Mobile View..."}
                    </p>
                  </div>
                )}

                <iframe
                  key={`${selectedProject}-mobile-${iframeKey}`}
                  src={currentUrl}
                  title={
                    isRex
                      ? "Rex English Zalo Mini App"
                      : "Cobi Bread Live Store Demo (Mobile)"
                  }
                  className="w-full h-full border-0 bg-white"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  loading="lazy"
                />

                <div className="absolute bottom-3 right-3 z-10">
                  <a
                    href={currentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-zinc-950/90 text-white text-[11px] font-mono border border-zinc-800 hover:bg-zinc-900 transition-colors flex items-center gap-1.5 shadow-lg backdrop-blur-sm"
                  >
                    <ExternalLink size={12} />
                    <span>{isRex ? "Open App" : "Launch Live Demo"}</span>
                  </a>
                </div>
              </div>

              {/* Phone Bottom Home Bar */}
              <div className="flex justify-center pt-1 pb-0.5">
                <div className="w-28 h-1 bg-zinc-600 rounded-full" />
              </div>
            </div>
          )}
        </div>

        {/* Technical Context Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-cyan-400 font-bold uppercase mb-1">
                <Sparkles size={12} />
                <span>
                  {isRex
                    ? rexTab === "web"
                      ? "Rex English Web Dashboard"
                      : "Rex English Zalo Mini App"
                    : "Next.js & NestJS • Real-time E-commerce"}
                </span>
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                {currentProject.title} — Architectural Highlights
              </h2>
              <p className="text-xs text-zinc-500 font-mono mt-0.5">
                Role: {currentProject.role} • Timeline: {currentProject.period}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {currentProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-mono rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {isRex
              ? rexTab === "web"
                ? "The Web Platform is an enterprise system built with ReactJS and Next.js, handling complex educational workflows, student media processing, multi-role user management, and CRM backend integration."
                : "The Zalo Mini App was initialized using ZMP-CLI and tailored for mobile interaction. Designed custom UI components specifically for parents to check schedules, monitor student learning progress, and interact with teachers effortlessly."
              : currentProject.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-zinc-600 dark:text-zinc-300 pt-1">
            {currentProject.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 size={13} className="text-cyan-500 shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LiveDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-zinc-500 font-mono text-sm">
          Loading Live Demo Studio...
        </div>
      }
    >
      <LiveDemoContent />
    </Suspense>
  );
}
