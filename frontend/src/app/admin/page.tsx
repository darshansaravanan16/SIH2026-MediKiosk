"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  ShieldCheck,
  Activity,
  Users,
  Clock,
  Download,
  Filter,
  CheckCircle2,
  FileText,
  Brain,
  Lock,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { getAuditLogs, type AuditLogEntry } from "@/lib/audit-logger";

export default function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [filter, setFilter] = useState<string>("ALL");
  const { toast } = useToast();

  const reloadLogs = () => {
    setLogs(getAuditLogs());
  };

  useEffect(() => {
    reloadLogs();
  }, []);

  const filteredLogs = logs.filter((log) => {
    if (filter === "ALL") return true;
    return log.eventType === filter;
  });

  const handleExportCSV = () => {
    if (logs.length === 0) return;

    const headers = ["ID", "Event Type", "Patient Name", "Patient/User ID", "Role", "Timestamp", "Details"];
    const rows = logs.map((l) => [
      l.id,
      l.eventType,
      l.patientName || "N/A",
      l.userId,
      l.userRole,
      l.timestamp,
      JSON.stringify(l.details).replace(/"/g, '""'),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.map((x) => `"${x}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MediKiosk_DPDP_Audit_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Audit Log Exported",
      description: "Downloaded DPDP Act 2023 compliance trail as CSV.",
    });
  };

  return (
    <div className="flex-1 bg-slate-50/60 px-4 sm:px-6 py-8">
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">
        {/* Top Header Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                DPDP Act 2023 Compliant
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-semibold text-slate-500">
                Hospital Administration &amp; Compliance Console
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2744]">
              Hospital Analytics &amp; Security Audit
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Real-time monitoring of kiosk terminal fleet, patient velocity, and regulatory data trails.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={reloadLogs}
              className="h-10 px-3.5 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-medium flex items-center gap-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync
            </Button>
            <Button
              type="button"
              onClick={handleExportCSV}
              className="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm shadow-emerald-200 flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Export Audit CSV
            </Button>
          </div>
        </div>

        {/* Operational KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total Patients Today
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-0.5">
                142 <span className="text-xs font-normal text-emerald-600 font-semibold">+18% vs avg</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Avg. Intake Velocity
              </p>
              <p className="text-2xl font-bold text-slate-800 mt-0.5">
                2m 45s <span className="text-xs font-normal text-slate-500">per patient</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Consent Compliance
              </p>
              <p className="text-2xl font-bold text-emerald-600 mt-0.5">
                100% <span className="text-xs font-normal text-slate-500">DPDP verified</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Kiosk Fleet Status
              </p>
              <p className="text-sm font-bold text-slate-800 mt-0.5 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                4 / 4 Online
              </p>
            </div>
          </div>
        </div>

        {/* Analytics Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Department Distribution */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Department Triage Split
            </h2>
            <div className="flex flex-col gap-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <span>General Medicine OPD</span>
                  <span>72%</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[72%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <span>AYUSH / Integrative Health</span>
                  <span>28%</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 rounded-full w-[28%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Verification Method Split */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Identification Ingestion
            </h2>
            <div className="flex flex-col gap-2.5 text-xs font-medium">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-bold text-slate-800">ABHA Health ID</span>
                <span className="text-emerald-700 font-semibold">68% (96 cases)</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-bold text-slate-800">Mobile OTP</span>
                <span className="text-sky-700 font-semibold">22% (31 cases)</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-bold text-slate-800">Aadhaar Bio/QR</span>
                <span className="text-indigo-700 font-semibold">10% (15 cases)</span>
              </div>
            </div>
          </div>

          {/* Security & Encryption Status */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-emerald-600" />
              Security Architecture
            </h2>
            <div className="flex flex-col gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>AES-256 At-Rest &amp; TLS 1.3 In-Transit</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>Row Level Security (RLS) Active</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>24-Hour Automated Consent Purge</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>Zero Third-Party Ad Trackers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Log Table Section */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#0f2744]">
                Regulatory Compliance Audit Trail
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Chronological record of data identification, consent, clinical ingestion, and doctor sign-off
              </p>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              {["ALL", "CONSENT_GRANTED", "PATIENT_IDENTIFIED", "AI_PREDICTION_GENERATED", "CONSULTATION_COMPLETED"].map(
                (f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      filter === f
                        ? "bg-white text-emerald-700 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {f === "ALL" ? "All Logs" : f.replace("_", " ")}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3 px-6">Event Type</th>
                  <th className="py-3 px-4">Patient / Actor</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-6">Event Payload Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400">
                      No audit events match the selected filter.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-6">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                            log.eventType === "CONSENT_GRANTED"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : log.eventType === "CONSULTATION_COMPLETED"
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : log.eventType === "AI_PREDICTION_GENERATED"
                              ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {log.eventType.replace(/_/g, " ")}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        {log.patientName || log.userId}
                      </td>
                      <td className="py-3.5 px-4 capitalize text-slate-500">
                        {log.userRole}
                      </td>
                      <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">
                        {new Date(log.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        })}
                      </td>
                      <td className="py-3.5 px-6 font-mono text-[11px] text-slate-500 max-w-xs truncate">
                        {JSON.stringify(log.details)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
