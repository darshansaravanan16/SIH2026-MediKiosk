"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Users,
  Clock,
  CheckCircle2,
  Stethoscope,
  Activity,
  ArrowRight,
  Sparkles,
  FileText,
  AlertTriangle,
  RotateCcw,
  Plus,
} from "lucide-react";
import {
  getConsultationQueue,
  resetQueue,
  updateConsultationStatus,
  type ConsultationRecord,
  saveConsultationQueue,
} from "@/lib/demo-doctor-data";
import DoctorConsultationView from "@/components/DoctorConsultationView";

export default function DoctorPortalPage() {
  const [queue, setQueue] = useState<ConsultationRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"queued" | "completed" | "all">("queued");
  const [department, setDepartment] = useState<"general" | "ayush">("general");
  const router = useRouter();
  const { toast } = useToast();

  const reloadQueue = () => {
    const list = getConsultationQueue();
    const sorted = [...list].sort((a, b) => {
      if (a.status === "completed" && b.status !== "completed") return 1;
      if (a.status !== "completed" && b.status === "completed") return -1;
      const order = { EMERGENCY: 1, URGENT: 2, ROUTINE: 3 };
      const rankA = order[a.triageLevel || "ROUTINE"] || 3;
      const rankB = order[b.triageLevel || "ROUTINE"] || 3;
      return rankA - rankB;
    });
    setQueue(sorted);
  };

  const handleReQueue = (item: ConsultationRecord) => {
    updateConsultationStatus(item.id, "queued");
    reloadQueue();
    setActiveTab("queued");
    toast({
      title: "Patient Re-queued",
      description: `${item.patientName} moved back to Waiting queue.`,
    });
  };

  useEffect(() => {
    reloadQueue();
  }, []);

  const emergencyCount = queue.filter(
    (c) => (c.status === "queued" || c.status === "in_progress") && c.triageLevel === "EMERGENCY"
  ).length;
  const waitingCount = queue.filter((c) => c.status === "queued" || c.status === "in_progress").length;
  const completedCount = queue.filter((c) => c.status === "completed").length;

  const filteredQueue = queue.filter((c) => {
    if (department !== "general" && c.department !== department) return false;
    if (activeTab === "queued") return c.status === "queued" || c.status === "in_progress";
    if (activeTab === "completed") return c.status === "completed";
    return true;
  });

  const selectedConsultation = queue.find((c) => c.id === selectedId);

  // If currently attending a patient, show full consultation workspace
  if (selectedConsultation) {
    return (
      <div className="flex-1 bg-slate-50/60 px-4 sm:px-6 py-6">
        <DoctorConsultationView
          consultation={selectedConsultation}
          onBack={() => setSelectedId(null)}
          onComplete={() => {
            setSelectedId(null);
            reloadQueue();
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50/60 px-4 sm:px-6 py-8">
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">
        {/* Top Doctor Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xl font-bold shadow-md shadow-emerald-200">
              SG
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-[#0f2744]">
                  Dr. Sanjay Gupta
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  Duty Physician
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-0.5">
                Senior Consultant, General Medicine • Reg: <strong>MCI-123456</strong>
              </p>
            </div>
          </div>

          {/* Department switcher & stats */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setDepartment("general")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  department === "general"
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                General OPD
              </button>
              <button
                type="button"
                onClick={() => setDepartment("ayush")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  department === "ayush"
                    ? "bg-white text-teal-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                AYUSH / Integrative
              </button>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                reloadQueue();
                toast({ title: "Queue Refreshed", description: "Updated with latest kiosk intakes." });
              }}
              className="h-9 px-3 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 text-xs flex items-center gap-1.5 font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Refresh
            </Button>

            {/* Reset demo queue — restores Rahul Sharma and all initial patients */}
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetQueue();
                reloadQueue();
                toast({
                  title: "Demo Queue Reset",
                  description: "All patients restored to initial demo state (Rahul Sharma is back in queue).",
                });
              }}
              className="h-9 px-3 rounded-xl border-amber-200 text-amber-700 hover:bg-amber-50 text-xs flex items-center gap-1.5 font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </Button>
          </div>
        </div>

        {/* Red-Flag Emergency Alert Banner */}
        {emergencyCount > 0 && (
          <div className="bg-red-500 text-white rounded-2xl p-4 shadow-lg shadow-red-200 border border-red-600 flex items-center justify-between gap-4 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-base">🔴 Immediate Red-Flag Triage Attention Required</h3>
                <p className="text-xs text-white/90">
                  {emergencyCount} patient(s) in queue flagged with critical red-flag emergency symptoms. Immediate evaluation prioritized.
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block px-3 py-1 bg-white text-red-700 rounded-lg text-xs font-bold uppercase tracking-wider">
              Priority 1
            </span>
          </div>
        )}

        {/* Live Queue Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Waiting for Consultation
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-0.5">
                {waitingCount} <span className="text-xs font-normal text-slate-500">Patients</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Completed Consultations
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-0.5">
                {completedCount} <span className="text-xs font-normal text-slate-500">Cases</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                AI Diagnostic Engine
              </p>
              <p className="text-sm font-bold text-indigo-700 mt-0.5 flex items-center gap-1">
                Active &amp; Decision-Ready
              </p>
            </div>
          </div>
        </div>

        {/* Queue Table Section */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
          {/* Header & Tabs */}
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#0f2744]">
                OPD Clinical Patient Queue
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Pre-screened cases ingested from patient kiosk intake
              </p>
            </div>

            <div className="flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setActiveTab("queued")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === "queued"
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Waiting ({waitingCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("completed")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === "completed"
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Completed ({completedCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === "all"
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                All ({queue.length})
              </button>
            </div>
          </div>

          {/* Queue List */}
          <div className="divide-y divide-slate-100">
            {filteredQueue.length === 0 ? (
              <div className="p-12 text-center text-slate-400 text-sm">
                No patients found in this queue view.
              </div>
            ) : (
              filteredQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 font-bold flex items-center justify-center text-sm border border-emerald-100 flex-shrink-0">
                      {item.tokenNumber}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-800">
                          {item.patientName}
                        </h3>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs text-slate-600 font-medium">
                          {item.age}y, {item.gender}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          ({item.abhaId})
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                            item.status === "completed"
                              ? "bg-slate-100 text-slate-600"
                              : item.status === "in_progress"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.status.replace("_", " ")}
                        </span>
                        {item.triageResult && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${item.triageResult.badgeClass}`}
                          >
                            {item.triageResult.badgeText}
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-semibold text-slate-700 mt-1 line-clamp-1">
                        "{item.chiefComplaint}"
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2 font-medium">
                        <span className="flex items-center gap-1">
                          <Activity className="h-3.5 w-3.5 text-slate-400" />
                          Severity: <strong className={item.severity >= 7 ? "text-amber-600" : "text-emerald-600"}>{item.severity}/10</strong>
                        </span>
                        {item.documents.length > 0 && (
                          <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                            <FileText className="h-3 w-3" />
                            {item.documents.length} Digitized Doc(s)
                          </span>
                        )}
                        {item.confirmedCondition && (
                          <span className="text-indigo-700 font-semibold bg-indigo-50 px-2 py-0.5 rounded">
                            Dx: {item.confirmedCondition}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 w-full md:w-auto justify-end flex-wrap">
                    {/* Re-queue button — only shown for completed patients */}
                    {item.status === "completed" && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleReQueue(item)}
                        className="h-11 px-4 rounded-xl font-semibold text-xs border-amber-300 text-amber-700 hover:bg-amber-50 flex items-center gap-1.5"
                        title="Move patient back to Waiting queue"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Re-queue
                      </Button>
                    )}
                    <Button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`h-11 px-5 rounded-xl font-semibold text-xs transition-all flex items-center gap-2 shadow-sm ${
                        item.status === "completed"
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-700"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200"
                      }`}
                    >
                      {item.status === "completed" ? (
                        <>
                          Review Case &amp; Rx
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Attend Patient
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
