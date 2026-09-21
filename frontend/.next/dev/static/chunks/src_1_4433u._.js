(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/summary/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SummaryPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$tts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-tts.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$JourneyProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/JourneyProgress.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-language.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.mjs [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs [app-client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.mjs [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs [app-client] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pill.mjs [app-client] (ecmascript) <export default as Pill>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.mjs [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.mjs [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/printer.mjs [app-client] (ecmascript) <export default as Printer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-client] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-x.mjs [app-client] (ecmascript) <export default as VolumeX>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar.mjs [app-client] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/demo-history-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$abdm$2d$fhir$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/abdm-fhir.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.mjs [app-client] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$doctor$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/demo-doctor-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
// ── Section config for the summary display ───────────────────────────────
const SUMMARY_SECTIONS = [
    {
        key: "chiefComplaint",
        label: "Chief Complaint",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"],
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    },
    {
        key: "hpiNarrative",
        label: "History of Present Illness",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
        color: "text-sky-600",
        bg: "bg-sky-50"
    },
    {
        key: "pastMedicalHistory",
        label: "Past Medical History",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
        color: "text-violet-600",
        bg: "bg-violet-50"
    },
    {
        key: "currentMedications",
        label: "Current Medications",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"],
        color: "text-amber-600",
        bg: "bg-amber-50"
    },
    {
        key: "allergies",
        label: "Allergies",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
        color: "text-red-500",
        bg: "bg-red-50"
    },
    {
        key: "familyHistory",
        label: "Family History",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        color: "text-teal-600",
        bg: "bg-teal-50"
    },
    {
        key: "lifestyle",
        label: "Lifestyle Factors",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"],
        color: "text-pink-600",
        bg: "bg-pink-50"
    },
    {
        key: "documentFindings",
        label: "Document Findings",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
        color: "text-indigo-600",
        bg: "bg-indigo-50"
    }
];
function SummaryPage() {
    _s();
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const { isPlaying, toggle: toggleAudio, stop: stopAudio } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$tts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTTS"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    const { translate, lang } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SummaryPage.useEffect": ()=>{
            // Generate summary from stored answers + documents
            const answers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadAnswers"])();
            const documents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadDocuments"])();
            const generated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateMockSummary"])(answers, documents);
            setSummary(generated);
            setLoading(false);
            // ── Push patient into doctor queue NOW while answers still exist ──
            // This must happen before clearDemoData() which erases answers.
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$doctor$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pushPatientToQueue"])(answers, documents);
        }
    }["SummaryPage.useEffect"], []);
    const getSummaryNarrative = ()=>{
        if (!summary) return "";
        return [
            `Patient: ${summary.patientName}, ${summary.age} year old ${summary.gender}.`,
            `Chief Complaint: ${summary.chiefComplaint}.`,
            `History: ${summary.hpiNarrative}.`,
            `Past Medical History: ${summary.pastMedicalHistory}.`,
            `Medications: ${summary.currentMedications}.`,
            `Allergies: ${summary.allergies}.`,
            `Family History: ${summary.familyHistory}.`,
            `Lifestyle: ${summary.lifestyle}.`
        ].join(" ");
    };
    const handlePrint = ()=>{
        window.print();
    };
    const handleExportFhir = ()=>{
        if (!summary) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$abdm$2d$fhir$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["downloadFhirJson"])(summary);
        toast({
            title: "ABDM FHIR R4 Exported",
            description: `Downloaded NRCES-compliant JSON bundle for ${summary.patientName}.`
        });
    };
    const handleStartNew = ()=>{
        stopAudio();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearDemoData"])();
        toast({
            title: "Session Ended",
            description: "All temporary data has been cleared securely."
        });
        router.push("/");
    };
    if (loading || !summary) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col flex-1 items-center justify-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-12",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-10 w-10 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin"
                    }, void 0, false, {
                        fileName: "[project]/src/app/summary/page.tsx",
                        lineNumber: 113,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-slate-500 text-sm font-medium",
                        children: "Generating your clinical summary..."
                    }, void 0, false, {
                        fileName: "[project]/src/app/summary/page.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/summary/page.tsx",
                lineNumber: 112,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/summary/page.tsx",
            lineNumber: 111,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-3xl mb-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$JourneyProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    currentStep: "summary"
                }, void 0, false, {
                    fileName: "[project]/src/app/summary/page.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/summary/page.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-2xl",
                id: "summary-printable",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden print:shadow-none print:border-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 print:bg-emerald-500"
                            }, void 0, false, {
                                fileName: "[project]/src/app/summary/page.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 sm:p-8 flex flex-col gap-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start justify-between gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2 mb-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                className: "h-5 w-5 text-emerald-500"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/summary/page.tsx",
                                                                lineNumber: 140,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xs font-semibold uppercase tracking-wider text-emerald-600",
                                                                children: "Doctor-Ready Summary"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/summary/page.tsx",
                                                                lineNumber: 141,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 139,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                        className: "text-2xl sm:text-3xl font-bold text-[#0f2744]",
                                                        children: "Clinical Summary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 145,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1.5 text-sm text-slate-500",
                                                        children: [
                                                            "Generated on",
                                                            " ",
                                                            new Date(summary.generatedAt).toLocaleDateString("en-IN", {
                                                                year: "numeric",
                                                                month: "long",
                                                                day: "numeric",
                                                                hour: "2-digit",
                                                                minute: "2-digit"
                                                            })
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 148,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/summary/page.tsx",
                                                lineNumber: 138,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                "aria-label": isPlaying ? "Stop audio" : "Listen to summary",
                                                onClick: ()=>toggleAudio(getSummaryNarrative(), lang),
                                                className: [
                                                    "flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all text-sm min-h-[44px] print:hidden",
                                                    isPlaying ? "border-emerald-400 bg-emerald-50 text-emerald-600" : "border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50"
                                                ].join(" "),
                                                children: [
                                                    isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__["VolumeX"], {
                                                        className: "h-4 w-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 172,
                                                        columnNumber: 19
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                        className: "h-4 w-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 174,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "hidden sm:inline text-xs font-medium",
                                                        children: isPlaying ? "Stop" : "Listen"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 176,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/summary/page.tsx",
                                                lineNumber: 160,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/summary/page.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-gradient-to-r from-[#0f2744] to-emerald-800 rounded-2xl p-5 text-white",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                            className: "h-4 w-4 text-emerald-300"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 186,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] uppercase text-white/60 tracking-wider",
                                                                    children: "Name"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 188,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-semibold",
                                                                    children: summary.patientName
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 189,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 187,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                                            className: "h-4 w-4 text-emerald-300"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 193,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] uppercase text-white/60 tracking-wider",
                                                                    children: "ABHA ID"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 195,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-semibold font-mono",
                                                                    children: summary.abhaId
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 196,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 194,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                    lineNumber: 192,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"], {
                                                            className: "h-4 w-4 text-emerald-300"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 200,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] uppercase text-white/60 tracking-wider",
                                                                    children: "Age"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 202,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-semibold",
                                                                    children: [
                                                                        summary.age,
                                                                        " years"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 203,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 201,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                            className: "h-4 w-4 text-emerald-300"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 207,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[10px] uppercase text-white/60 tracking-wider",
                                                                    children: "Gender"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 209,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-semibold",
                                                                    children: summary.gender
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                                    lineNumber: 210,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 208,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/summary/page.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/summary/page.tsx",
                                            lineNumber: 184,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/summary/page.tsx",
                                        lineNumber: 183,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-4",
                                        children: SUMMARY_SECTIONS.map((sec)=>{
                                            const content = summary[sec.key];
                                            if (!content || content === "None reported") return null;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start gap-4 p-4 rounded-2xl border border-slate-50 hover:border-slate-100 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: `flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 ${sec.bg}`,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(sec.icon, {
                                                            className: `h-5 w-5 ${sec.color}`
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/summary/page.tsx",
                                                            lineNumber: 230,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 227,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex-1 min-w-0",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm font-semibold text-slate-800 mb-1",
                                                                children: sec.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/summary/page.tsx",
                                                                lineNumber: 233,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-slate-600 leading-relaxed whitespace-pre-line",
                                                                children: String(content)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/summary/page.tsx",
                                                                lineNumber: 236,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/summary/page.tsx",
                                                        lineNumber: 232,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, sec.key, true, {
                                                fileName: "[project]/src/app/summary/page.tsx",
                                                lineNumber: 223,
                                                columnNumber: 19
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/summary/page.tsx",
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-center gap-1.5 text-xs text-slate-400 pt-2 print:pt-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                className: "h-3.5 w-3.5 text-emerald-500"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/summary/page.tsx",
                                                lineNumber: 247,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "MediKiosk AI · DPDP Act 2023 Compliant · Encrypted Session · Generated",
                                                    " ",
                                                    new Date(summary.generatedAt).toLocaleDateString("en-IN")
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/summary/page.tsx",
                                                lineNumber: 248,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/summary/page.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/summary/page.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/summary/page.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row gap-3 mt-6 print:hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "outline",
                                onClick: handlePrint,
                                className: "flex-1 h-12 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 font-medium flex items-center justify-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__["Printer"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/summary/page.tsx",
                                        lineNumber: 264,
                                        columnNumber: 13
                                    }, this),
                                    "Print Summary"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/summary/page.tsx",
                                lineNumber: 258,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "outline",
                                onClick: handleExportFhir,
                                className: "flex-1 h-12 rounded-xl border-2 border-emerald-200 bg-emerald-50/50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 font-medium flex items-center justify-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                        className: "h-4 w-4 text-emerald-600"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/summary/page.tsx",
                                        lineNumber: 273,
                                        columnNumber: 13
                                    }, this),
                                    "ABDM FHIR R4"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/summary/page.tsx",
                                lineNumber: 267,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                onClick: handleStartNew,
                                className: "flex-1 h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/summary/page.tsx",
                                        lineNumber: 281,
                                        columnNumber: 13
                                    }, this),
                                    translate("start_new")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/summary/page.tsx",
                                lineNumber: 276,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/summary/page.tsx",
                        lineNumber: 257,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/summary/page.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/summary/page.tsx",
        lineNumber: 123,
        columnNumber: 5
    }, this);
}
_s(SummaryPage, "Lubx8bA5s/0jynRQJAp0Wip1EcQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$tts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTTS"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = SummaryPage;
var _c;
__turbopack_context__.k.register(_c, "SummaryPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/JourneyProgress.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>JourneyProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
"use client";
;
;
const STEPS = [
    {
        key: "identify",
        label: "Identify"
    },
    {
        key: "consent",
        label: "Consent"
    },
    {
        key: "history",
        label: "Health History"
    },
    {
        key: "documents",
        label: "Documents"
    },
    {
        key: "summary",
        label: "Summary"
    }
];
function JourneyProgress({ currentStep }) {
    const currentIdx = STEPS.findIndex((s)=>s.key === currentStep);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "Patient journey progress",
        className: "w-full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
            className: "flex items-center justify-center gap-0",
            children: STEPS.map((step, idx)=>{
                const isDone = idx < currentIdx;
                const isCurrent = idx === currentIdx;
                const isFuture = idx > currentIdx;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "flex items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: [
                                        "flex items-center justify-center rounded-full transition-all duration-300",
                                        "w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm font-semibold border-2",
                                        isDone ? "bg-emerald-500 border-emerald-500 text-white" : isCurrent ? "bg-white border-emerald-500 text-emerald-600 ring-4 ring-emerald-100" : "bg-white border-slate-200 text-slate-400"
                                    ].join(" "),
                                    "aria-current": isCurrent ? "step" : undefined,
                                    children: isDone ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                        className: "h-4 w-4 stroke-[2.5]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/JourneyProgress.tsx",
                                        lineNumber: 47,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: idx + 1
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/JourneyProgress.tsx",
                                        lineNumber: 49,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/JourneyProgress.tsx",
                                    lineNumber: 34,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: [
                                        "text-[10px] sm:text-xs font-medium text-center leading-tight max-w-[60px] sm:max-w-[72px]",
                                        isCurrent ? "text-emerald-700" : isDone ? "text-emerald-600" : "text-slate-400"
                                    ].join(" "),
                                    children: step.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/JourneyProgress.tsx",
                                    lineNumber: 52,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/JourneyProgress.tsx",
                            lineNumber: 33,
                            columnNumber: 15
                        }, this),
                        idx < STEPS.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: [
                                "h-0.5 w-8 sm:w-12 md:w-16 mx-1 mb-5 transition-colors duration-300",
                                isDone ? "bg-emerald-400" : "bg-slate-200"
                            ].join(" ")
                        }, void 0, false, {
                            fileName: "[project]/src/components/JourneyProgress.tsx",
                            lineNumber: 68,
                            columnNumber: 17
                        }, this)
                    ]
                }, step.key, true, {
                    fileName: "[project]/src/components/JourneyProgress.tsx",
                    lineNumber: 31,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/src/components/JourneyProgress.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/JourneyProgress.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_c = JourneyProgress;
var _c;
__turbopack_context__.k.register(_c, "JourneyProgress");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-language.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
/**
 * useLanguage — React hook that subscribes to the global "languagechange"
 * event fired by setLanguage() in i18n.ts.
 *
 * Components that call this hook will automatically re-render whenever the
 * user switches the language, ensuring translated strings are always fresh.
 */ "use client";
;
;
function useLanguage() {
    _s();
    const [lang, setLang] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("en");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLanguage.useEffect": ()=>{
            // Hydrate from localStorage after mount
            setLang((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrentLanguage"])());
            const handler = {
                "useLanguage.useEffect.handler": ()=>setLang((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrentLanguage"])())
            }["useLanguage.useEffect.handler"];
            window.addEventListener("languagechange", handler);
            return ({
                "useLanguage.useEffect": ()=>window.removeEventListener("languagechange", handler)
            })["useLanguage.useEffect"];
        }
    }["useLanguage.useEffect"], []);
    // Stable translate helper bound to the current language
    const translate = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useLanguage.useCallback[translate]": (key)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["t"])(key, lang)
    }["useLanguage.useCallback[translate]"], [
        lang
    ]);
    return {
        lang,
        translate
    };
}
_s(useLanguage, "EumbAGaif215sMyOnWjV0DRvG7w=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-tts.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useTTS",
    ()=>useTTS
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
/**
 * Returns the BCP-47 TTS language tag for the given language code.
 * e.g. "hi" → "hi-IN", "ta" → "ta-IN"
 */ function getTtsLang(lang) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LANGUAGES"].find((l)=>l.code === lang)?.ttsLang ?? "en-IN";
}
/** Picks the best available voice for the requested BCP-47 lang tag */ function pickVoice(ttsLang) {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    // 1. Exact match (e.g. "hi-IN")
    const exact = voices.find((v)=>v.lang === ttsLang && !v.name.toLowerCase().includes("compact"));
    if (exact) return exact;
    // 2. Prefix match (e.g. lang starts with "hi")
    const prefix = ttsLang.split("-")[0];
    const prefixMatch = voices.find((v)=>v.lang.startsWith(prefix));
    if (prefixMatch) return prefixMatch;
    // 3. Fall back to best English-Indian voice
    const enFallbacks = [
        "en-IN",
        "en-GB",
        "en-AU",
        "en-US"
    ];
    for (const fallback of enFallbacks){
        const match = voices.find((v)=>v.lang === fallback && !v.name.toLowerCase().includes("compact"));
        if (match) return match;
    }
    // 4. Last resort: first available voice
    return voices[0] ?? null;
}
/** Returns voices, waiting for the `voiceschanged` event if needed */ function loadVoices() {
    return new Promise((resolve)=>{
        const voices = window.speechSynthesis.getVoices();
        if (voices.length) {
            resolve(voices);
            return;
        }
        const handler = ()=>{
            resolve(window.speechSynthesis.getVoices());
            window.speechSynthesis.removeEventListener("voiceschanged", handler);
        };
        window.speechSynthesis.addEventListener("voiceschanged", handler);
        // Timeout safety — resolve after 2s even if event never fires
        setTimeout(()=>resolve(window.speechSynthesis.getVoices()), 2000);
    });
}
function useTTS() {
    _s();
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const keepAliveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stopKeepAlive = ()=>{
        if (keepAliveRef.current) {
            clearInterval(keepAliveRef.current);
            keepAliveRef.current = null;
        }
    };
    const stop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTTS.useCallback[stop]": ()=>{
            window.speechSynthesis.cancel();
            stopKeepAlive();
            setIsPlaying(false);
        }
    }["useTTS.useCallback[stop]"], []);
    // Chrome bug: speechSynthesis pauses after ~15s — keep it alive
    const startKeepAlive = ()=>{
        stopKeepAlive();
        keepAliveRef.current = setInterval(()=>{
            if (!window.speechSynthesis.speaking) {
                stopKeepAlive();
                return;
            }
            window.speechSynthesis.pause();
            window.speechSynthesis.resume();
        }, 10000);
    };
    const speak = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTTS.useCallback[speak]": async (text, lang)=>{
            // Cancel any ongoing speech first
            window.speechSynthesis.cancel();
            stopKeepAlive();
            await loadVoices();
            // Use the passed lang, or fall back to whatever is currently selected
            const activeLang = lang ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrentLanguage"])();
            const ttsLang = getTtsLang(activeLang);
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = ttsLang;
            utterance.rate = 0.92; // slightly slower = clearer
            utterance.pitch = 1.0;
            utterance.volume = 1.0;
            const voice = pickVoice(ttsLang);
            if (voice) utterance.voice = voice;
            utterance.onstart = ({
                "useTTS.useCallback[speak]": ()=>{
                    setIsPlaying(true);
                    startKeepAlive();
                }
            })["useTTS.useCallback[speak]"];
            utterance.onend = ({
                "useTTS.useCallback[speak]": ()=>{
                    stopKeepAlive();
                    setIsPlaying(false);
                }
            })["useTTS.useCallback[speak]"];
            utterance.onerror = ({
                "useTTS.useCallback[speak]": ()=>{
                    stopKeepAlive();
                    setIsPlaying(false);
                }
            })["useTTS.useCallback[speak]"];
            // Small delay before speaking — avoids Chrome's race condition
            setTimeout({
                "useTTS.useCallback[speak]": ()=>window.speechSynthesis.speak(utterance)
            }["useTTS.useCallback[speak]"], 100);
        }
    }["useTTS.useCallback[speak]"], // eslint-disable-next-line react-hooks/exhaustive-deps
    []);
    const toggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTTS.useCallback[toggle]": (text, lang)=>{
            if (isPlaying) {
                stop();
            } else {
                speak(text, lang);
            }
        }
    }["useTTS.useCallback[toggle]"], [
        isPlaying,
        speak,
        stop
    ]);
    // Cleanup on unmount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTTS.useEffect": ()=>{
            return ({
                "useTTS.useEffect": ()=>{
                    window.speechSynthesis.cancel();
                    stopKeepAlive();
                }
            })["useTTS.useEffect"];
        }
    }["useTTS.useEffect"], []);
    return {
        isPlaying,
        speak,
        stop,
        toggle
    };
}
_s(useTTS, "Kz2qETEB9kyyqeNUCC/arDIdpb4=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/abdm-fhir.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * ABDM (Ayushman Bharat Digital Mission) FHIR R4 Bundle Generator.
 * Compliant with NRCES India Clinical Artifacts (OPConsultRecord profile).
 */ __turbopack_context__.s([
    "downloadFhirJson",
    ()=>downloadFhirJson,
    "generateAbdmFhirBundle",
    ()=>generateAbdmFhirBundle
]);
function generateAbdmFhirBundle(summary, prescriptions = []) {
    const bundleId = "abdm-bundle-" + crypto.randomUUID();
    const timestamp = new Date().toISOString();
    const patientId = "patient-" + (summary.abhaId.replace(/[^a-zA-Z0-9]/g, "") || "12345");
    const patientResource = {
        resourceType: "Patient",
        id: patientId,
        meta: {
            profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient"
            ]
        },
        identifier: [
            {
                type: {
                    coding: [
                        {
                            system: "https://nrces.in/ndhm/fhir/r4/CodeSystem/ndhm-identifier-type-code",
                            code: "ABHA",
                            display: "Ayushman Bharat Health Account"
                        }
                    ]
                },
                system: "https://healthid.ndhm.gov.in",
                value: summary.abhaId
            }
        ],
        name: [
            {
                text: summary.patientName
            }
        ],
        gender: summary.gender.toLowerCase()
    };
    const encounterResource = {
        resourceType: "Encounter",
        id: "enc-" + crypto.randomUUID().slice(0, 8),
        status: "finished",
        class: {
            system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
            code: "AMB",
            display: "Ambulatory Outpatient"
        },
        subject: {
            reference: `Patient/${patientId}`,
            display: summary.patientName
        },
        period: {
            start: summary.generatedAt,
            end: timestamp
        }
    };
    const conditionResource = {
        resourceType: "Condition",
        id: "cond-" + crypto.randomUUID().slice(0, 8),
        clinicalStatus: {
            coding: [
                {
                    system: "http://terminology.hl7.org/CodeSystem/condition-clinical",
                    code: "active",
                    display: "Active"
                }
            ]
        },
        verificationStatus: {
            coding: [
                {
                    system: "http://terminology.hl7.org/CodeSystem/condition-ver-status",
                    code: "confirmed",
                    display: "Confirmed"
                }
            ]
        },
        code: {
            text: summary.chiefComplaint
        },
        subject: {
            reference: `Patient/${patientId}`
        }
    };
    const medicationEntries = prescriptions.map((rx, idx)=>({
            fullUrl: `urn:uuid:med-req-${idx + 1}`,
            resource: {
                resourceType: "MedicationRequest",
                id: `med-req-${idx + 1}`,
                status: "active",
                intent: "order",
                medicationCodeableConcept: {
                    text: rx.medication
                },
                subject: {
                    reference: `Patient/${patientId}`
                },
                dosageInstruction: [
                    {
                        text: `${rx.dosage} • ${rx.frequency} • ${rx.duration}`
                    }
                ]
            }
        }));
    const compositionResource = {
        resourceType: "Composition",
        id: "comp-" + crypto.randomUUID().slice(0, 8),
        status: "final",
        type: {
            coding: [
                {
                    system: "https://nrces.in/ndhm/fhir/r4/CodeSystem/ndhm-document-type-code",
                    code: "OPConsultRecord",
                    display: "Outpatient Consultation Record"
                }
            ]
        },
        subject: {
            reference: `Patient/${patientId}`
        },
        date: timestamp,
        author: [
            {
                display: "MediKiosk AI Self-Service Clinical Terminal"
            }
        ],
        title: "ABDM OPD Consultation Summary",
        section: [
            {
                title: "Chief Complaint & Present Illness",
                text: {
                    status: "generated",
                    div: `<div xmlns="http://www.w3.org/1999/xhtml"><p><strong>Complaint:</strong> ${summary.chiefComplaint}</p><p><strong>Narrative:</strong> ${summary.hpiNarrative}</p></div>`
                }
            },
            {
                title: "Medical History & Allergies",
                text: {
                    status: "generated",
                    div: `<div xmlns="http://www.w3.org/1999/xhtml"><p><strong>Past Conditions:</strong> ${summary.pastMedicalHistory}</p><p><strong>Allergies:</strong> ${summary.allergies}</p></div>`
                }
            }
        ]
    };
    return {
        resourceType: "Bundle",
        id: bundleId,
        meta: {
            versionId: "1",
            lastUpdated: timestamp,
            profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle"
            ]
        },
        identifier: {
            system: "https://ndhm.gov.in/fhir/bundles",
            value: bundleId
        },
        type: "document",
        timestamp,
        entry: [
            {
                fullUrl: `urn:uuid:${compositionResource.id}`,
                resource: compositionResource
            },
            {
                fullUrl: `urn:uuid:${patientResource.id}`,
                resource: patientResource
            },
            {
                fullUrl: `urn:uuid:${encounterResource.id}`,
                resource: encounterResource
            },
            {
                fullUrl: `urn:uuid:${conditionResource.id}`,
                resource: conditionResource
            },
            ...medicationEntries
        ]
    };
}
function downloadFhirJson(summary, prescriptions = []) {
    const bundle = generateAbdmFhirBundle(summary, prescriptions);
    const jsonStr = JSON.stringify(bundle, null, 2);
    const blob = new Blob([
        jsonStr
    ], {
        type: "application/fhir+json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ABDM_FHIR_${summary.patientName.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/demo-doctor-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getConsultationQueue",
    ()=>getConsultationQueue,
    "pushPatientToQueue",
    ()=>pushPatientToQueue,
    "resetQueue",
    ()=>resetQueue,
    "saveConsultationQueue",
    ()=>saveConsultationQueue,
    "updateConsultationStatus",
    ()=>updateConsultationStatus
]);
/**
 * Module D: Doctor Consultation Queue & Case Management State.
 * Persists live patient queue in localStorage, syncing kiosk intake completions.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/demo-history-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$triage$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/triage-engine.ts [app-client] (ecmascript)");
;
;
const QUEUE_STORAGE_KEY = "medikiosk_doctor_queue";
// Default demo consultation queue
const INITIAL_QUEUE = [
    {
        id: "consult-001",
        tokenNumber: "T-101",
        patientName: "Rahul Sharma",
        abhaId: "12-3456-7890-1234",
        age: "41",
        gender: "Male",
        contact: "+919876543210",
        status: "queued",
        department: "general",
        priority: "routine",
        waitTimeMinutes: 8,
        chiefComplaint: "Severe persistent throbbing headache with mild fever and eye strain",
        duration: "4-7 days",
        severity: 7,
        answers: {
            cc_main: "Severe persistent throbbing headache with mild fever and eye strain",
            cc_duration: "4-7 days",
            hpi_severity: 7,
            hpi_character: "Throbbing",
            hpi_triggers: "Bright lights and noise worsen it",
            hpi_associated: [
                "Fever",
                "Dizziness",
                "Fatigue"
            ],
            pmh_conditions: [
                "Hypertension"
            ],
            med_current: "Tab. Telmisartan 40mg once daily",
            alg_known: [
                "Penicillin"
            ],
            fam_conditions: [
                "Diabetes",
                "Hypertension"
            ],
            life_smoking: "Non-smoker"
        },
        documents: [
            {
                id: "doc-101",
                name: "Dr_Sharma_Prescription.pdf",
                type: "prescription",
                size: 145000,
                previewUrl: "",
                uploadedAt: new Date().toISOString()
            }
        ],
        prescriptions: []
    },
    {
        id: "consult-002",
        tokenNumber: "T-102",
        patientName: "Priya Patel",
        abhaId: "23-4567-8901-2345",
        age: "36",
        gender: "Female",
        contact: "+919876543211",
        status: "queued",
        department: "general",
        priority: "routine",
        waitTimeMinutes: 14,
        chiefComplaint: "Acute dry cough and low-grade evening fever",
        duration: "1-3 days",
        severity: 5,
        answers: {
            cc_main: "Acute dry cough and low-grade evening fever",
            cc_duration: "1-3 days",
            hpi_severity: 5,
            hpi_character: "Dry, hacking cough",
            hpi_associated: [
                "Fever",
                "Fatigue"
            ],
            pmh_conditions: [
                "None reported"
            ],
            alg_known: [
                "None"
            ]
        },
        documents: [],
        prescriptions: []
    },
    {
        id: "consult-003",
        tokenNumber: "T-103",
        patientName: "Amit Kumar",
        abhaId: "34-5678-9012-3456",
        age: "48",
        gender: "Male",
        contact: "+919876543212",
        status: "completed",
        department: "general",
        priority: "routine",
        waitTimeMinutes: 0,
        chiefComplaint: "Routine diabetic quarterly checkup and refill",
        duration: "More than a month",
        severity: 2,
        answers: {
            cc_main: "Routine diabetic quarterly checkup and refill",
            pmh_conditions: [
                "Diabetes",
                "Hypertension"
            ],
            med_current: "Tab. Metformin 500mg BD"
        },
        documents: [],
        confirmedCondition: "Type 2 Diabetes Mellitus — Stable",
        doctorNotes: "HbA1c reviewed at 6.8%. Renal parameters normal. Maintained on current metformin regimen.",
        prescriptions: [
            {
                id: "rx-1",
                medication: "Tab. Metformin 500mg",
                dosage: "1 Tab",
                frequency: "1-0-1 (After Food)",
                duration: "90 Days"
            }
        ],
        completedAt: new Date(Date.now() - 3600000).toISOString()
    }
];
function getConsultationQueue() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    let queue = raw ? JSON.parse(raw) : [
        ...INITIAL_QUEUE
    ];
    // Sync if patient completed a new kiosk intake
    try {
        const currentAnswers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadAnswers"])();
        const currentDocs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadDocuments"])();
        const patientRaw = localStorage.getItem("medikiosk_demo_patient");
        if (Object.keys(currentAnswers).length > 0 && patientRaw) {
            const p = JSON.parse(patientRaw);
            const existingIdx = queue.findIndex((c)=>c.abhaId === p.abhaId);
            if (existingIdx !== -1) {
                // Patient already in queue — update their answers and re-queue them
                // (handles re-visit after being marked completed)
                queue[existingIdx] = {
                    ...queue[existingIdx],
                    answers: currentAnswers,
                    documents: currentDocs,
                    chiefComplaint: currentAnswers.cc_main ? String(currentAnswers.cc_main) : queue[existingIdx].chiefComplaint,
                    severity: currentAnswers.hpi_severity ? Number(currentAnswers.hpi_severity) : queue[existingIdx].severity,
                    // Reset to queued so they appear in the Waiting tab again
                    status: queue[existingIdx].status === "completed" ? "queued" : queue[existingIdx].status,
                    waitTimeMinutes: queue[existingIdx].status === "completed" ? 5 : queue[existingIdx].waitTimeMinutes
                };
            } else {
                // Brand-new patient not in the demo queue — add them dynamically
                const newToken = `T-${100 + queue.length + 1}`;
                const newRecord = {
                    id: `consult-dyn-${Date.now()}`,
                    tokenNumber: newToken,
                    patientName: p.name || p.full_name || "Unknown Patient",
                    abhaId: p.abhaId || p.abha_id || "",
                    age: p.age || "?",
                    gender: p.gender || "Unknown",
                    contact: p.contact || p.phone || "",
                    status: "queued",
                    department: "general",
                    priority: "routine",
                    waitTimeMinutes: queue.filter((c)=>c.status !== "completed").length * 5,
                    chiefComplaint: currentAnswers.cc_main ? String(currentAnswers.cc_main) : "Kiosk intake completed",
                    duration: currentAnswers.cc_duration ? String(currentAnswers.cc_duration) : "Not specified",
                    severity: currentAnswers.hpi_severity ? Number(currentAnswers.hpi_severity) : 5,
                    answers: currentAnswers,
                    documents: currentDocs,
                    prescriptions: []
                };
                queue.push(newRecord);
            }
            // Persist the updated queue so the doctor page picks it up immediately
            saveConsultationQueue(queue);
        }
    } catch (e) {
        console.warn("Queue sync error:", e);
    }
    // Attach dynamic triage assessment to all records
    queue = queue.map((c)=>{
        const triage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$triage$2d$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["evaluateTriage"])(c.chiefComplaint, JSON.stringify(c.answers || {}), c.severity || 5);
        return {
            ...c,
            triageLevel: triage.level,
            triageResult: triage,
            priority: triage.level === "EMERGENCY" || triage.level === "URGENT" ? "urgent" : c.priority
        };
    });
    return queue;
}
function saveConsultationQueue(queue) {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
    }
}
function resetQueue() {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.removeItem(QUEUE_STORAGE_KEY);
    }
}
function updateConsultationStatus(id, status, extra) {
    const queue = getConsultationQueue();
    const updated = queue.map((c)=>{
        if (c.id === id) {
            return {
                ...c,
                status,
                ...extra || {},
                completedAt: status === "completed" ? new Date().toISOString() : c.completedAt
            };
        }
        return c;
    });
    saveConsultationQueue(updated);
    return updated;
}
function pushPatientToQueue(answers, documents) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (Object.keys(answers).length === 0) return;
    const patientRaw = localStorage.getItem("medikiosk_demo_patient");
    if (!patientRaw) return;
    let patient;
    try {
        patient = JSON.parse(patientRaw);
    } catch  {
        return;
    }
    const abhaId = patient.abhaId || patient.abha_id || "";
    const patientName = patient.name || patient.full_name || "Unknown Patient";
    const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
    const queue = raw ? JSON.parse(raw) : [
        ...INITIAL_QUEUE
    ];
    const existingIdx = queue.findIndex((c)=>c.abhaId === abhaId);
    if (existingIdx !== -1) {
        queue[existingIdx] = {
            ...queue[existingIdx],
            answers,
            documents,
            chiefComplaint: answers.cc_main ? String(answers.cc_main) : queue[existingIdx].chiefComplaint,
            severity: answers.hpi_severity ? Number(answers.hpi_severity) : queue[existingIdx].severity,
            duration: answers.cc_duration ? String(answers.cc_duration) : queue[existingIdx].duration,
            status: "queued",
            completedAt: undefined,
            waitTimeMinutes: queue.filter((c)=>c.status !== "completed").length * 5
        };
    } else {
        const newToken = `T-${100 + queue.length + 1}`;
        queue.push({
            id: `consult-dyn-${Date.now()}`,
            tokenNumber: newToken,
            patientName,
            abhaId,
            age: patient.age || "?",
            gender: patient.gender || "Unknown",
            contact: patient.contact || patient.phone || "",
            status: "queued",
            department: "general",
            priority: "routine",
            waitTimeMinutes: queue.filter((c)=>c.status !== "completed").length * 5,
            chiefComplaint: answers.cc_main ? String(answers.cc_main) : "Kiosk intake completed",
            duration: answers.cc_duration ? String(answers.cc_duration) : "Not specified",
            severity: answers.hpi_severity ? Number(answers.hpi_severity) : 5,
            answers,
            documents,
            prescriptions: []
        });
    }
    localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/demo-history-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Demo History Data — Question sets, mock OCR, and mock summary generation.
 * Used for SIH demo when Supabase auth / FastAPI backend is unavailable.
 */ // ── Question Types ───────────────────────────────────────────────────────
__turbopack_context__.s([
    "HISTORY_SECTIONS",
    ()=>HISTORY_SECTIONS,
    "clearDemoData",
    ()=>clearDemoData,
    "generateMockOcr",
    ()=>generateMockOcr,
    "generateMockSummary",
    ()=>generateMockSummary,
    "loadAnswers",
    ()=>loadAnswers,
    "loadDocuments",
    ()=>loadDocuments,
    "loadSummary",
    ()=>loadSummary,
    "saveAnswers",
    ()=>saveAnswers,
    "saveDocuments",
    ()=>saveDocuments,
    "saveSummary",
    ()=>saveSummary
]);
const HISTORY_SECTIONS = [
    {
        key: "chief_complaint",
        title: "Chief Complaint",
        description: "Tell us what brings you to the doctor today.",
        icon: "Stethoscope",
        questions: [
            {
                id: "cc_main",
                question: "What is your main concern or symptom today?",
                type: "textarea",
                placeholder: "e.g., Headache, fever, stomach pain...",
                required: true
            },
            {
                id: "cc_duration",
                question: "How long have you had this problem?",
                type: "select",
                options: [
                    "Less than 1 day",
                    "1-3 days",
                    "4-7 days",
                    "1-2 weeks",
                    "2-4 weeks",
                    "More than a month"
                ],
                required: true
            }
        ]
    },
    {
        key: "hpi",
        title: "Present Illness",
        description: "Help us understand your current symptoms better.",
        icon: "Activity",
        questions: [
            {
                id: "hpi_severity",
                question: "How severe is your discomfort? (1 = mild, 10 = severe)",
                type: "slider",
                min: 1,
                max: 10,
                required: true
            },
            {
                id: "hpi_character",
                question: "How would you describe the symptom?",
                type: "select",
                options: [
                    "Sharp",
                    "Dull/Aching",
                    "Throbbing",
                    "Burning",
                    "Cramping",
                    "Pressure",
                    "Tingling",
                    "Other"
                ]
            },
            {
                id: "hpi_triggers",
                question: "What makes it better or worse?",
                type: "textarea",
                placeholder: "e.g., Rest makes it better, movement makes it worse..."
            },
            {
                id: "hpi_associated",
                question: "Any other symptoms along with this?",
                type: "multiselect",
                options: [
                    "Fever",
                    "Nausea",
                    "Vomiting",
                    "Fatigue",
                    "Dizziness",
                    "Loss of appetite",
                    "Body ache",
                    "Cough",
                    "Breathlessness",
                    "None"
                ]
            }
        ]
    },
    {
        key: "past_medical",
        title: "Past Medical History",
        description: "Any previous health conditions or surgeries.",
        icon: "ClipboardList",
        questions: [
            {
                id: "pmh_conditions",
                question: "Do you have any known medical conditions?",
                type: "multiselect",
                options: [
                    "Diabetes",
                    "Hypertension",
                    "Asthma",
                    "Heart Disease",
                    "Thyroid Disorder",
                    "Kidney Disease",
                    "Liver Disease",
                    "Cancer",
                    "None"
                ]
            },
            {
                id: "pmh_surgeries",
                question: "Have you had any surgeries or hospitalizations?",
                type: "textarea",
                placeholder: "e.g., Appendectomy in 2019, hospitalized for dengue in 2022..."
            }
        ]
    },
    {
        key: "medications",
        title: "Current Medications",
        description: "Medicines you are currently taking.",
        icon: "Pill",
        questions: [
            {
                id: "med_current",
                question: "List any medicines you currently take regularly.",
                type: "textarea",
                placeholder: "e.g., Metformin 500mg twice daily, Amlodipine 5mg..."
            },
            {
                id: "med_otc",
                question: "Have you taken any over-the-counter medicines for this problem?",
                type: "textarea",
                placeholder: "e.g., Paracetamol, antacid..."
            }
        ]
    },
    {
        key: "allergies",
        title: "Allergies",
        description: "Any known allergies to drugs, food, or environment.",
        icon: "AlertTriangle",
        questions: [
            {
                id: "allergy_drug",
                question: "Are you allergic to any medications?",
                type: "textarea",
                placeholder: "e.g., Penicillin, Sulfa drugs... or 'None'"
            },
            {
                id: "allergy_other",
                question: "Any other allergies (food, dust, pollen, etc.)?",
                type: "textarea",
                placeholder: "e.g., Peanuts, dust mites... or 'None'"
            }
        ]
    },
    {
        key: "family_history",
        title: "Family History",
        description: "Health conditions in your immediate family.",
        icon: "Users",
        questions: [
            {
                id: "fh_conditions",
                question: "Do any close family members have these conditions?",
                type: "multiselect",
                options: [
                    "Diabetes",
                    "Hypertension",
                    "Heart Disease",
                    "Cancer",
                    "Stroke",
                    "Asthma",
                    "Mental Health Conditions",
                    "None / Don't know"
                ]
            }
        ]
    },
    {
        key: "lifestyle",
        title: "Lifestyle",
        description: "Your daily habits and lifestyle factors.",
        icon: "Heart",
        questions: [
            {
                id: "ls_smoking",
                question: "Do you smoke or use tobacco?",
                type: "radio",
                options: [
                    "Never",
                    "Former (quit)",
                    "Occasionally",
                    "Daily"
                ]
            },
            {
                id: "ls_alcohol",
                question: "Do you consume alcohol?",
                type: "radio",
                options: [
                    "Never",
                    "Occasionally",
                    "Weekly",
                    "Daily"
                ]
            },
            {
                id: "ls_exercise",
                question: "How often do you exercise?",
                type: "radio",
                options: [
                    "Daily",
                    "3-4 times/week",
                    "Rarely",
                    "Never"
                ]
            },
            {
                id: "ls_diet",
                question: "Dietary preference?",
                type: "radio",
                options: [
                    "Vegetarian",
                    "Non-vegetarian",
                    "Vegan",
                    "Eggetarian"
                ]
            }
        ]
    }
];
const STORAGE_KEY = "medikiosk_history_answers";
const DOC_STORAGE_KEY = "medikiosk_documents";
const SUMMARY_STORAGE_KEY = "medikiosk_summary";
function saveAnswers(answers) {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    }
}
function loadAnswers() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
}
function saveDocuments(docs) {
    if ("TURBOPACK compile-time truthy", 1) {
        // Save without the full base64 preview to avoid storage limits
        const slim = docs.map((d)=>({
                ...d,
                previewUrl: d.previewUrl.substring(0, 200) + "..."
            }));
        localStorage.setItem(DOC_STORAGE_KEY, JSON.stringify(slim));
    }
}
function loadDocuments() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const raw = localStorage.getItem(DOC_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}
function generateMockOcr(doc) {
    const mockData = {
        prescription: {
            medications: [
                "Tab. Paracetamol 500mg — 1-0-1 × 5 days",
                "Cap. Amoxicillin 500mg — 1-1-1 × 7 days",
                "Syr. Cough Linctus — 10ml TDS"
            ],
            diagnoses: [
                "Acute upper respiratory tract infection"
            ],
            notes: "Follow-up after 7 days if symptoms persist"
        },
        lab_report: {
            diagnoses: [
                "Routine blood work"
            ],
            labValues: [
                {
                    test: "Hemoglobin",
                    value: "13.2",
                    unit: "g/dL"
                },
                {
                    test: "WBC Count",
                    value: "7,800",
                    unit: "/µL"
                },
                {
                    test: "Platelet Count",
                    value: "2,50,000",
                    unit: "/µL"
                },
                {
                    test: "Fasting Blood Sugar",
                    value: "98",
                    unit: "mg/dL"
                },
                {
                    test: "Creatinine",
                    value: "0.9",
                    unit: "mg/dL"
                }
            ],
            notes: "All values within normal range"
        },
        discharge_summary: {
            diagnoses: [
                "Acute Gastroenteritis",
                "Mild Dehydration"
            ],
            medications: [
                "IV fluids (NS 500ml)",
                "Inj. Ondansetron 4mg IV PRN",
                "Tab. ORS sachets TDS"
            ],
            notes: "Discharged after 2-day stay. Advised bland diet for 1 week."
        }
    };
    return {
        documentName: doc.name,
        documentType: doc.type,
        extractedData: mockData[doc.type] || mockData.prescription
    };
}
function generateMockSummary(answers, documents) {
    const severity = answers.hpi_severity ? `Severity: ${answers.hpi_severity}/10.` : "";
    const character = answers.hpi_character ? `Character: ${answers.hpi_character}.` : "";
    const triggers = answers.hpi_triggers ? `Aggravating/relieving factors: ${answers.hpi_triggers}.` : "";
    const associated = Array.isArray(answers.hpi_associated) && answers.hpi_associated.length ? `Associated symptoms: ${answers.hpi_associated.join(", ")}.` : "";
    const pmhConditions = Array.isArray(answers.pmh_conditions) && answers.pmh_conditions.length ? answers.pmh_conditions.join(", ") : "None reported";
    const surgeries = answers.pmh_surgeries ? String(answers.pmh_surgeries) : "None reported";
    const docSummaries = documents.length ? documents.map((d)=>{
        const ocr = generateMockOcr(d);
        const parts = [];
        if (ocr.extractedData.diagnoses?.length) parts.push(`Diagnoses: ${ocr.extractedData.diagnoses.join(", ")}`);
        if (ocr.extractedData.medications?.length) parts.push(`Medications: ${ocr.extractedData.medications.join("; ")}`);
        if (ocr.extractedData.labValues?.length) parts.push(`Lab values: ${ocr.extractedData.labValues.map((l)=>`${l.test}: ${l.value} ${l.unit}`).join(", ")}`);
        return `[${d.type.replace("_", " ").toUpperCase()}] ${parts.join(". ")}`;
    }).join("\n") : "No documents uploaded";
    let patientName = "Rahul Sharma";
    let abhaId = "12-3456-7890-1234";
    let age = "41";
    let gender = "Male";
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            const pRaw = localStorage.getItem("medikiosk_demo_patient");
            if (pRaw) {
                const p = JSON.parse(pRaw);
                if (p.name) patientName = p.name;
                if (p.abhaId) abhaId = p.abhaId;
                if (p.age) age = p.age;
                if (p.gender) gender = p.gender;
            }
        } catch (e) {
            console.warn("Failed to parse demo patient:", e);
        }
    }
    return {
        patientName,
        abhaId,
        age,
        gender,
        generatedAt: new Date().toISOString(),
        chiefComplaint: String(answers.cc_main || "Not provided"),
        hpiNarrative: [
            `Patient presents with ${answers.cc_main || "unspecified complaint"}`,
            answers.cc_duration ? `for ${answers.cc_duration}` : "",
            severity,
            character,
            triggers,
            associated
        ].filter(Boolean).join(" "),
        pastMedicalHistory: `Known conditions: ${pmhConditions}. Surgical/hospitalization history: ${surgeries}.`,
        currentMedications: [
            answers.med_current,
            answers.med_otc
        ].filter(Boolean).join(". OTC: ") || "None reported",
        allergies: [
            answers.allergy_drug,
            answers.allergy_other
        ].filter(Boolean).join(". Other: ") || "None reported",
        familyHistory: Array.isArray(answers.fh_conditions) && answers.fh_conditions.length ? `Family history of: ${answers.fh_conditions.join(", ")}` : "None reported / Unknown",
        lifestyle: [
            answers.ls_smoking ? `Smoking: ${answers.ls_smoking}` : null,
            answers.ls_alcohol ? `Alcohol: ${answers.ls_alcohol}` : null,
            answers.ls_exercise ? `Exercise: ${answers.ls_exercise}` : null,
            answers.ls_diet ? `Diet: ${answers.ls_diet}` : null
        ].filter(Boolean).join(". "),
        documentFindings: docSummaries
    };
}
function saveSummary(summary) {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem(SUMMARY_STORAGE_KEY, JSON.stringify(summary));
    }
}
function loadSummary() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const raw = localStorage.getItem(SUMMARY_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
}
function clearDemoData() {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(DOC_STORAGE_KEY);
        localStorage.removeItem(SUMMARY_STORAGE_KEY);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/triage-engine.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Emergency Red-Flag Triage Engine.
 * Automatically evaluates patient-reported symptoms, severity scores, and clinical flags
 * to categorize OPD queue priority (EMERGENCY / URGENT / ROUTINE).
 */ __turbopack_context__.s([
    "evaluateTriage",
    ()=>evaluateTriage
]);
const EMERGENCY_KEYWORDS = [
    "chest pain",
    "heart attack",
    "shortness of breath",
    "breathing difficulty",
    "unconscious",
    "fainting",
    "syncope",
    "stroke",
    "paralysis",
    "severe bleeding",
    "hemorrhage",
    "coughing blood",
    "hemoptysis",
    "anaphylaxis",
    "severe allergic reaction",
    "crushing pain",
    "worst headache of life"
];
const URGENT_KEYWORDS = [
    "high fever",
    "fever with chills",
    "acute pain",
    "vomiting blood",
    "severe abdominal pain",
    "dehydration",
    "dizziness",
    "fracture",
    "deep cut",
    "asthma flare",
    "diabetic ketoacidosis"
];
function evaluateTriage(chiefComplaint = "", answersNarrative = "", severityScore = 5) {
    const combinedText = `${chiefComplaint} ${answersNarrative}`.toLowerCase();
    const reasons = [];
    // 1. Check severe pain score
    if (severityScore >= 8) {
        reasons.push(`High acute severity rating (${severityScore}/10)`);
    }
    // 2. Check Emergency keywords
    const matchedEmergency = EMERGENCY_KEYWORDS.filter((kw)=>combinedText.includes(kw));
    if (matchedEmergency.length > 0) {
        reasons.push(`Critical red-flag symptom: ${matchedEmergency.join(", ")}`);
        return {
            level: "EMERGENCY",
            badgeText: "🔴 Critical Emergency",
            badgeClass: "bg-red-100 text-red-700 border-red-300 animate-pulse font-bold",
            reasons,
            recommendedAction: "Immediate doctor assessment & ECG/vitals telemetry triage"
        };
    }
    // 3. Check Urgent keywords or high severity
    const matchedUrgent = URGENT_KEYWORDS.filter((kw)=>combinedText.includes(kw));
    if (matchedUrgent.length > 0 || severityScore >= 7) {
        if (matchedUrgent.length > 0) {
            reasons.push(`Urgent clinical keyword: ${matchedUrgent.join(", ")}`);
        }
        return {
            level: "URGENT",
            badgeText: "🟡 Urgent Priority",
            badgeClass: "bg-amber-100 text-amber-800 border-amber-300 font-semibold",
            reasons: reasons.length ? reasons : [
                "Moderate to high clinical severity score"
            ],
            recommendedAction: "Expedited OPD consultation within 15 minutes"
        };
    }
    // 4. Default Routine
    return {
        level: "ROUTINE",
        badgeText: "🟢 Routine",
        badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
        reasons: [
            "Standard ambulatory care presentation"
        ],
        recommendedAction: "Standard OPD queue order"
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_1_4433u._.js.map