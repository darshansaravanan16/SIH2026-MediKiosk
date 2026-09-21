"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import JourneyProgress from "@/components/JourneyProgress";
import {
  Upload,
  Camera,
  FileText,
  Pill,
  TestTube2,
  ClipboardList,
  X,
  ArrowRight,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import {
  type UploadedDocument,
  saveDocuments,
  generateMockOcr,
} from "@/lib/demo-history-data";

const DOC_TYPES = [
  { key: "prescription", label: "Prescription", icon: Pill },
  { key: "lab_report", label: "Lab Report", icon: TestTube2 },
  { key: "discharge_summary", label: "Discharge Summary", icon: ClipboardList },
] as const;

type DocType = (typeof DOC_TYPES)[number]["key"];

const MAX_FILES = 5;
const MAX_SIZE_MB = 10;

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [selectedType, setSelectedType] = useState<DocType>("prescription");
  const [processing, setProcessing] = useState<string | null>(null);
  const [ocrResults, setOcrResults] = useState<Record<string, ReturnType<typeof generateMockOcr>>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { toast } = useToast();
  const { translate } = useLanguage();

  const handleFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    if (documents.length + files.length > MAX_FILES) {
      toast({
        variant: "destructive",
        title: "Too many files",
        description: `Maximum ${MAX_FILES} files allowed.`,
      });
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        toast({
          variant: "destructive",
          title: "File too large",
          description: `${file.name} exceeds ${MAX_SIZE_MB}MB limit.`,
        });
        continue;
      }

      // Convert to base64 for preview
      const previewUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      const newDoc: UploadedDocument = {
        id: crypto.randomUUID(),
        name: file.name,
        type: selectedType,
        size: file.size,
        previewUrl,
        uploadedAt: new Date().toISOString(),
      };

      setDocuments((prev) => [...prev, newDoc]);
      setProcessing(newDoc.id);

      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("document_type", selectedType);

        const res = await fetch("http://127.0.0.1:8000/ocr/extract", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Failed to process OCR");
        const data = await res.json();

        setOcrResults((prev) => ({
          ...prev,
          [newDoc.id]: {
            documentName: data.document_name,
            documentType: data.document_type,
            extractedData: data.extracted_data,
          },
        }));
      } catch (error) {
        console.error("OCR API error:", error);
        toast({
          variant: "destructive",
          title: "OCR Failed",
          description: "Falling back to simulated data due to connection error.",
        });
        setOcrResults((prev) => ({ ...prev, [newDoc.id]: generateMockOcr(newDoc) }));
      } finally {
        setProcessing(null);
      }

      toast({
        title: "Document Processed",
        description: `${file.name} has been digitized successfully.`,
      });
    }
  };

  const handleAddSample = async (type: DocType) => {
    if (documents.length >= MAX_FILES) {
      toast({
        variant: "destructive",
        title: "File limit reached",
        description: `Maximum ${MAX_FILES} documents allowed.`,
      });
      return;
    }

    const sampleNames: Record<DocType, string> = {
      prescription: "Dr_Sharma_Prescription.pdf",
      lab_report: "Routine_Biochemistry_Report.pdf",
      discharge_summary: "Discharge_Summary_Record.pdf",
    };

    const newDoc: UploadedDocument = {
      id: crypto.randomUUID(),
      name: sampleNames[type],
      type,
      size: 245000,
      previewUrl: "",
      uploadedAt: new Date().toISOString(),
    };

    setDocuments((prev) => [...prev, newDoc]);
    setProcessing(newDoc.id);
    await new Promise((r) => setTimeout(r, 1200));
    const ocr = generateMockOcr(newDoc);
    setOcrResults((prev) => ({ ...prev, [newDoc.id]: ocr }));
    setProcessing(null);

    toast({
      title: "Sample Digitized",
      description: `${newDoc.name} processed and structured.`,
    });
  };

  const removeDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    setOcrResults((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleContinue = () => {
    saveDocuments(documents);
    toast({
      title: "Documents Saved",
      description: documents.length
        ? `${documents.length} document(s) recorded.`
        : "No documents uploaded — proceeding to summary.",
    });
    router.push("/summary");
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12">
      {/* Journey progress */}
      <div className="w-full max-w-3xl mb-8">
        <JourneyProgress currentStep="documents" />
      </div>

      {/* Main card */}
      <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500" />

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2744]">
              {translate("Upload Documents")}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-500 leading-relaxed">
              {translate("Upload prescriptions, lab reports, or discharge summaries for digitization.")}
            </p>
          </div>

          {/* Document type selector */}
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-3">
              Document Type
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DOC_TYPES.map((dt) => {
                const isActive = selectedType === dt.key;
                return (
                  <button
                    key={dt.key}
                    type="button"
                    onClick={() => setSelectedType(dt.key)}
                    className={[
                      "flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all text-center min-h-[80px]",
                      isActive
                        ? "border-emerald-500 bg-emerald-50 shadow-sm"
                        : "border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/40",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "flex items-center justify-center w-8 h-8 rounded-full",
                        isActive ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500",
                      ].join(" ")}
                    >
                      <dt.icon className="h-4 w-4" />
                    </div>
                    <span className={`text-xs font-semibold ${isActive ? "text-emerald-700" : "text-slate-600"}`}>
                      {translate(dt.label)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upload area */}
          <div
            className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-emerald-300 hover:bg-emerald-50/30 transition-all cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add("border-emerald-400", "bg-emerald-50/50");
            }}
            onDragLeave={(e) => {
              e.currentTarget.classList.remove("border-emerald-400", "bg-emerald-50/50");
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.classList.remove("border-emerald-400", "bg-emerald-50/50");
              handleFileSelect(e.dataTransfer.files);
            }}
          >
            <Upload className="h-8 w-8 text-slate-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-600">
              {translate("Drag & drop files here, or tap to browse")}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Images, PDFs · Max {MAX_SIZE_MB}MB · Up to {MAX_FILES} files
            </p>
          </div>

          {/* Hidden file inputs */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf"
            multiple
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
          />

          {/* Camera and Quick Sample buttons */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => cameraInputRef.current?.click()}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50/50 transition-all text-sm font-medium"
            >
              <Camera className="h-4 w-4" />
              {translate("Take Photo with Camera")}
            </button>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
                {translate("Demo quick load:")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleAddSample("prescription")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                >
                  <Sparkles className="h-3 w-3 text-emerald-600" />
                  + {translate("Sample Prescription")}
                </button>
                <button
                  type="button"
                  onClick={() => handleAddSample("lab_report")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 text-xs font-semibold transition-colors"
                >
                  <Sparkles className="h-3 w-3 text-teal-600" />
                  + {translate("Sample Lab Report")}
                </button>
              </div>
            </div>
          </div>

          {/* Uploaded documents */}
          {documents.length > 0 && (
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold text-slate-700">
                Uploaded ({documents.length}/{MAX_FILES})
              </p>
              {documents.map((doc) => {
                const isProcessing = processing === doc.id;
                const ocr = ocrResults[doc.id];

                return (
                  <div
                    key={doc.id}
                    className="flex flex-col rounded-2xl border border-slate-100 overflow-hidden"
                  >
                    {/* File row */}
                    <div className="flex items-center gap-3 p-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 flex-shrink-0">
                        <FileText className="h-5 w-5 text-emerald-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 truncate">
                          {doc.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {formatSize(doc.size)} · {doc.type.replace("_", " ")}
                        </p>
                      </div>
                      {isProcessing ? (
                        <Loader2 className="h-4 w-4 text-emerald-500 animate-spin" />
                      ) : ocr ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : null}
                      <button
                        type="button"
                        onClick={() => removeDocument(doc.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        aria-label={`Remove ${doc.name}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Processing indicator */}
                    {isProcessing && (
                      <div className="px-4 pb-3">
                        <div className="flex items-center gap-2 text-xs text-emerald-600">
                          <Loader2 className="h-3 w-3 animate-spin" />
                          <span>Processing document... extracting medical data</span>
                        </div>
                        <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-400 rounded-full animate-pulse w-2/3" />
                        </div>
                      </div>
                    )}

                    {/* OCR results */}
                    {ocr && !isProcessing && (
                      <div className="px-4 pb-4 border-t border-slate-50 pt-3">
                        <p className="text-xs font-semibold text-emerald-700 mb-2">
                          Extracted Data
                        </p>
                        <div className="flex flex-col gap-1 text-xs text-slate-600">
                          {ocr.extractedData.diagnoses?.length ? (
                            <p>
                              <span className="font-medium">Diagnoses:</span>{" "}
                              {ocr.extractedData.diagnoses.join(", ")}
                            </p>
                          ) : null}
                          {ocr.extractedData.medications?.length ? (
                            <p>
                              <span className="font-medium">Medications:</span>{" "}
                              {ocr.extractedData.medications.join("; ")}
                            </p>
                          ) : null}
                          {ocr.extractedData.labValues?.length ? (
                            <div>
                              <span className="font-medium">Lab Values:</span>
                              <div className="grid grid-cols-2 gap-1 mt-1">
                                {ocr.extractedData.labValues.map((lv) => (
                                  <span key={lv.test} className="bg-slate-50 px-2 py-1 rounded text-[11px]">
                                    {lv.test}: {lv.value} {lv.unit}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : null}
                          {ocr.extractedData.notes ? (
                            <p className="text-slate-400 italic mt-1">
                              {ocr.extractedData.notes}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Security note */}
          <div className="flex items-start gap-2 px-4 py-3 bg-emerald-50 rounded-xl border border-emerald-100">
            <ShieldCheck className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-emerald-700 leading-relaxed">
              Your documents are processed securely and are only accessible to you and your consulting doctor.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/history")}
              className="flex-1 h-12 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button
              type="button"
              onClick={handleContinue}
              disabled={processing !== null}
              className="flex-[2] h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2"
            >
              {documents.length === 0 ? (
                <>
                  {translate("Skip — No Documents")}
                  <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  {translate("continue_summary")}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
