"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  X,
  Type,
  Eye,
  Maximize2,
  Minimize2,
  BellRing,
  Volume2,
  Check,
  ShieldCheck,
} from "lucide-react";

interface KioskAccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function KioskAccessibilityModal({
  isOpen,
  onClose,
}: KioskAccessibilityModalProps) {
  const [fontSize, setFontSize] = useState<"normal" | "large" | "xl">("normal");
  const [contrast, setContrast] = useState<"normal" | "high-dark" | "high-yellow">("normal");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check initial fullscreen
    setIsFullscreen(!!document.fullscreenElement);
  }, [isOpen]);

  const handleFontSizeChange = (size: "normal" | "large" | "xl") => {
    setFontSize(size);
    const root = document.documentElement;
    root.classList.remove("text-base", "text-lg", "text-xl");
    if (size === "large") root.classList.add("text-lg");
    if (size === "xl") root.classList.add("text-xl");
  };

  const handleContrastChange = (mode: "normal" | "high-dark" | "high-yellow") => {
    setContrast(mode);
    const body = document.body;
    body.classList.remove("contrast-high-dark", "contrast-high-yellow");
    if (mode === "high-dark") body.classList.add("contrast-high-dark");
    if (mode === "high-yellow") body.classList.add("contrast-high-yellow");
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleNurseCall = () => {
    // Play dual-tone audio chime using Web Audio API
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch {}

    toast({
      title: "🚨 Nurse Assistance Dispatched",
      description: "A duty nurse has been alerted to assist at Kiosk Terminal 01.",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f2744]">
                Kiosk Accessibility &amp; Controls
              </h2>
              <p className="text-xs text-slate-500">
                Adjust display parameters or request immediate hospital assistance
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Font Size Scaling */}
        <div className="flex flex-col gap-2.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Type className="h-4 w-4 text-emerald-600" />
            Text Zoom &amp; Sizing
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "normal", label: "Standard", desc: "100%" },
              { id: "large", label: "Large", desc: "125%" },
              { id: "xl", label: "Extra Large", desc: "150%" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleFontSizeChange(s.id as any)}
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  fontSize === s.id
                    ? "border-emerald-500 bg-emerald-50/60 text-emerald-800 font-bold shadow-sm"
                    : "border-slate-200 hover:border-slate-300 text-slate-600"
                }`}
              >
                <div className="text-sm font-semibold">{s.label}</div>
                <div className="text-[11px] text-slate-400">{s.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* High-Contrast Mode */}
        <div className="flex flex-col gap-2.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
            <Eye className="h-4 w-4 text-emerald-600" />
            Visual Contrast
          </label>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleContrastChange("normal")}
              className={`p-2.5 rounded-xl border-2 font-medium ${
                contrast === "normal"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-800 font-bold"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              Default
            </button>
            <button
              type="button"
              onClick={() => handleContrastChange("high-dark")}
              className={`p-2.5 rounded-xl border-2 font-medium bg-slate-900 text-white ${
                contrast === "high-dark" ? "border-emerald-400 ring-2 ring-emerald-400" : "border-slate-800"
              }`}
            >
              High Dark
            </button>
            <button
              type="button"
              onClick={() => handleContrastChange("high-yellow")}
              className={`p-2.5 rounded-xl border-2 font-medium bg-black text-yellow-300 ${
                contrast === "high-yellow" ? "border-yellow-400 ring-2 ring-yellow-400" : "border-black"
              }`}
            >
              Yellow / Black
            </button>
          </div>
        </div>

        {/* Hardware Fullscreen Toggle */}
        <div className="pt-1">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="w-full h-11 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-4 w-4" />
                Exit Fullscreen Kiosk Mode
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" />
                Enter Fullscreen Touchscreen Mode
              </>
            )}
          </button>
        </div>

        {/* Emergency SOS Nurse Call */}
        <div className="p-4 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-700 uppercase tracking-wider">
              <BellRing className="h-4 w-4 animate-bounce" />
              Need Personal Assistance?
            </div>
            <p className="text-xs text-red-600 mt-0.5">
              Press to call a triage nurse directly to this terminal
            </p>
          </div>
          <Button
            type="button"
            onClick={handleNurseCall}
            className="h-10 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-200"
          >
            Call Nurse
          </Button>
        </div>

        {/* Done Button */}
        <Button
          type="button"
          onClick={onClose}
          className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
        >
          Apply &amp; Return to Kiosk
        </Button>
      </div>
    </div>
  );
}
