"use client";

import React, { useState, useEffect } from "react";
import { QrCode, Camera, Check, X, Sparkles, User, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ScannedAbhaPayload {
  abhaNumber: string;
  name: string;
  gender: string;
  yearOfBirth: string;
  district: string;
  state: string;
  mobile: string;
}

interface KioskQRScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess: (payload: ScannedAbhaPayload) => void;
}

const SAMPLE_ABHA_QR_CARDS: ScannedAbhaPayload[] = [
  {
    abhaNumber: "91-8273-1940-5821",
    name: "Ramesh Patel",
    gender: "Male",
    yearOfBirth: "1978",
    district: "Ahmedabad",
    state: "Gujarat",
    mobile: "9876543210",
  },
  {
    abhaNumber: "91-5612-8834-0192",
    name: "Sunita Devi",
    gender: "Female",
    yearOfBirth: "1985",
    district: "Varanasi",
    state: "Uttar Pradesh",
    mobile: "9812345678",
  },
  {
    abhaNumber: "91-9923-4412-7780",
    name: "Vikram Singh",
    gender: "Male",
    yearOfBirth: "1963",
    district: "Jaipur",
    state: "Rajasthan",
    mobile: "9988776655",
  },
];

export default function KioskQRScanner({
  isOpen,
  onClose,
  onScanSuccess,
}: KioskQRScannerProps) {
  const [scanning, setScanning] = useState(true);
  const [scannedCard, setScannedCard] = useState<ScannedAbhaPayload | null>(null);

  useEffect(() => {
    if (isOpen) {
      setScanning(true);
      setScannedCard(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectCard = (card: ScannedAbhaPayload) => {
    setScanning(false);
    setScannedCard(card);
    setTimeout(() => {
      onScanSuccess(card);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0f2744] to-emerald-900 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="text-lg font-bold">ABHA Card QR Scanner</h3>
              <p className="text-xs text-white/70">Hold ABHA Card or Ayushman App QR up to camera</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Scanner"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scanner Viewport */}
        <div className="p-6 flex flex-col items-center gap-6">
          <div className="relative w-full max-w-[280px] aspect-square rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center border-4 border-slate-800 shadow-inner">
            {/* Camera feed simulation */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 flex items-center justify-center">
              <Camera className="w-16 h-16 text-slate-700/50" />
            </div>

            {/* Target Reticle corners */}
            <div className="absolute inset-4 pointer-events-none">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-emerald-400 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-emerald-400 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-emerald-400 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-emerald-400 rounded-br-lg" />
            </div>

            {/* Scanning Laser Line */}
            {scanning && !scannedCard && (
              <div className="absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399] animate-pulse"
                   style={{
                     animation: "scanLine 2.2s ease-in-out infinite alternate"
                   }}
              />
            )}

            {/* Success overlay */}
            {scannedCard && (
              <div className="absolute inset-0 bg-emerald-600/90 flex flex-col items-center justify-center text-white gap-2 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-white text-emerald-600 flex items-center justify-center shadow-lg">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <p className="font-bold text-base">ABHA Card Verified!</p>
                <p className="text-xs text-white/90 font-mono">{scannedCard.abhaNumber}</p>
              </div>
            )}
          </div>

          <style jsx>{`
            @keyframes scanLine {
              0% { top: 15%; opacity: 0.8; }
              50% { opacity: 1; }
              100% { top: 85%; opacity: 0.8; }
            }
          `}</style>

          {/* Quick Simulated Cards */}
          <div className="w-full">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Tap Sample ABHA Card to Simulate Scan:
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {SAMPLE_ABHA_QR_CARDS.map((card) => (
                <button
                  key={card.abhaNumber}
                  type="button"
                  onClick={() => handleSelectCard(card)}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/60 transition-all text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 group-hover:bg-emerald-200 flex items-center justify-center text-emerald-700">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-emerald-900">
                        {card.name} <span className="text-xs text-slate-500 font-normal">({card.gender}, YOB {card.yearOfBirth})</span>
                      </p>
                      <p className="text-xs font-mono text-emerald-600">{card.abhaNumber}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-slate-400 group-hover:text-emerald-600">
                    Scan →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <Smartphone className="w-3.5 h-3.5 text-slate-400" />
            Supports ABHA physical card, PMJAY QR, and Ayushman App
          </p>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-slate-600">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
