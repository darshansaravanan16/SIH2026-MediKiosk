(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/history/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HistoryPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$JourneyProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/JourneyProgress.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HistoryQuestion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/HistoryQuestion.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-language.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/stethoscope.mjs [app-client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.mjs [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs [app-client] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pill.mjs [app-client] (ecmascript) <export default as Pill>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.mjs [app-client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.mjs [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/demo-history-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ayush$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ayush-data.ts [app-client] (ecmascript)");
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
// Map icon names to Lucide components
const ICONS = {
    Stethoscope: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"],
    Activity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
    ClipboardList: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
    Pill: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"],
    AlertTriangle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
    Users: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    Heart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"]
};
function HistoryPage() {
    _s();
    const [department, setDepartment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("general");
    const [sectionIdx, setSectionIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [answers, setAnswers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [showComplete, setShowComplete] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    const { translate } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    // Load any saved answers on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HistoryPage.useEffect": ()=>{
            const saved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loadAnswers"])();
            if (Object.keys(saved).length) setAnswers(saved);
        }
    }["HistoryPage.useEffect"], []);
    const activeSections = department === "ayush" ? [
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HISTORY_SECTIONS"].slice(0, 2),
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ayush$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AYUSH_SECTIONS"],
        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HISTORY_SECTIONS"].slice(2)
    ] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HISTORY_SECTIONS"];
    const section = activeSections[sectionIdx] || activeSections[0];
    const totalSections = activeSections.length;
    const progress = (sectionIdx + 1) / totalSections * 100;
    const IconComp = ICONS[section.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"];
    const updateAnswer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "HistoryPage.useCallback[updateAnswer]": (questionId, value)=>{
            setAnswers({
                "HistoryPage.useCallback[updateAnswer]": (prev)=>({
                        ...prev,
                        [questionId]: value
                    })
            }["HistoryPage.useCallback[updateAnswer]"]);
        }
    }["HistoryPage.useCallback[updateAnswer]"], []);
    const canProceed = ()=>{
        const required = section.questions.filter((q)=>q.required);
        return required.every((q)=>{
            const val = answers[q.id];
            if (val === undefined || val === null || val === "") return false;
            if (Array.isArray(val) && val.length === 0) return false;
            return true;
        });
    };
    const handleFillDemo = ()=>{
        const demoData = {
            cc_main: "Persistent throbbing headache with mild fever and dizziness",
            cc_duration: "4-7 days",
            hpi_severity: 7,
            hpi_character: "Throbbing",
            hpi_triggers: "Bright screen lights and loud noise worsen it; rest helps",
            hpi_associated: [
                "Fever",
                "Dizziness",
                "Fatigue"
            ],
            pmh_conditions: [
                "Hypertension"
            ],
            pmh_surgeries: "None reported",
            pmh_hospitalized: "No past hospitalizations",
            med_current: "Tab. Telmisartan 40mg once daily in the morning",
            med_compliance: "Regularly as prescribed",
            alg_known: [
                "Penicillin"
            ],
            alg_reaction: "Mild cutaneous rash and itching",
            fam_conditions: [
                "Diabetes",
                "Hypertension"
            ],
            life_smoking: "Non-smoker",
            life_alcohol: "Occasional social drinking",
            life_diet: "Balanced vegetarian diet",
            life_exercise: "Moderate brisk walking 30 mins, 4 days a week",
            prakriti_body_frame: "Medium, athletic, moderate build (Pitta)",
            prakriti_skin_temp: "Warm, reddish, prone to sweating/heat (Pitta)",
            prakriti_appetite: "Strong, intense, cannot tolerate skipping meals (Tikshna Agni / Pitta)",
            prakriti_sleep: "Moderate, sound (6-7 hrs), waking refreshed (Pitta)",
            ayush_koshta: "Regular, normal daily evacuation (Madhyama Koshta)",
            ayush_bala: 7,
            ayush_diet_pattern: [
                "Sweet (Madhura)",
                "Bitter (Tikta)"
            ]
        };
        setAnswers(demoData);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAnswers"])(demoData);
        toast({
            title: "Demo Symptoms Populated",
            description: "Sample medical interview answers loaded across all sections."
        });
    };
    const handleSkipSection = ()=>{
        // Fill in default non-complaint answers for this section if empty
        const updated = {
            ...answers
        };
        section.questions.forEach((q)=>{
            const val = updated[q.id];
            const isEmpty = val === undefined || val === null || val === "" || Array.isArray(val) && val.length === 0;
            if (q.required && isEmpty) {
                updated[q.id] = q.type === "slider" ? 1 : q.type === "multiselect" ? [
                    "None"
                ] : "Not specified";
            }
        });
        setAnswers(updated);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAnswers"])(updated);
        if (sectionIdx < totalSections - 1) {
            setSectionIdx(sectionIdx + 1);
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            setShowComplete(true);
        }
    };
    const handleNext = ()=>{
        if (!canProceed()) {
            // Auto-fill defaults for required questions so patient is never blocked
            const updated = {
                ...answers
            };
            section.questions.forEach((q)=>{
                const val = updated[q.id];
                const isEmpty = val === undefined || val === null || val === "" || Array.isArray(val) && val.length === 0;
                if (q.required && isEmpty) {
                    updated[q.id] = q.type === "slider" ? 1 : q.type === "multiselect" ? [
                        "None"
                    ] : "Not specified / None";
                }
            });
            setAnswers(updated);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAnswers"])(updated);
        } else {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAnswers"])(answers);
        }
        if (sectionIdx < totalSections - 1) {
            setSectionIdx(sectionIdx + 1);
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            // All sections done
            setShowComplete(true);
        }
    };
    const handleBack = ()=>{
        if (sectionIdx > 0) {
            setSectionIdx(sectionIdx - 1);
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } else {
            router.push("/consent");
        }
    };
    const handleContinueToDocuments = ()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAnswers"])(answers);
        toast({
            title: "Health History Saved",
            description: "Your medical history has been recorded securely."
        });
        router.push("/documents");
    };
    // ── Completion Screen ──────────────────────────────────────────────────
    if (showComplete) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-3xl mb-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$JourneyProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        currentStep: "history"
                    }, void 0, false, {
                        fileName: "[project]/src/app/history/page.tsx",
                        lineNumber: 189,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/history/page.tsx",
                    lineNumber: 188,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500"
                        }, void 0, false, {
                            fileName: "[project]/src/app/history/page.tsx",
                            lineNumber: 193,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-8 sm:p-10 flex flex-col items-center text-center gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                        className: "h-8 w-8 text-emerald-600"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 196,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/history/page.tsx",
                                    lineNumber: 195,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-bold text-[#0f2744]",
                                    children: "Health History Complete!"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/history/page.tsx",
                                    lineNumber: 198,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-slate-500 max-w-sm",
                                    children: "Thank you for providing your medical history. You can now upload any documents or skip to your summary."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/history/page.tsx",
                                    lineNumber: 201,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full grid grid-cols-2 gap-2 text-left",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HISTORY_SECTIONS"].map((s)=>{
                                        const SIcon = ICONS[s.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"];
                                        const answered = s.questions.filter((q)=>{
                                            const v = answers[q.id];
                                            return v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);
                                        }).length;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 text-sm",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SIcon, {
                                                    className: "h-4 w-4 text-emerald-600 flex-shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/history/page.tsx",
                                                    lineNumber: 218,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-slate-700 font-medium truncate",
                                                    children: s.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/history/page.tsx",
                                                    lineNumber: 219,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-auto text-emerald-600 text-xs font-semibold",
                                                    children: [
                                                        answered,
                                                        "/",
                                                        s.questions.length
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/history/page.tsx",
                                                    lineNumber: 220,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, s.key, true, {
                                            fileName: "[project]/src/app/history/page.tsx",
                                            lineNumber: 214,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/app/history/page.tsx",
                                    lineNumber: 206,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: handleContinueToDocuments,
                                    className: "w-full h-14 text-base font-semibold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2",
                                    children: [
                                        "Continue to Documents",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                            className: "h-5 w-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/history/page.tsx",
                                            lineNumber: 233,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/history/page.tsx",
                                    lineNumber: 228,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/history/page.tsx",
                            lineNumber: 194,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/history/page.tsx",
                    lineNumber: 192,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/history/page.tsx",
            lineNumber: 187,
            columnNumber: 7
        }, this);
    }
    // ── Question Screen ────────────────────────────────────────────────────
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-3xl mb-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$JourneyProgress$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    currentStep: "history"
                }, void 0, false, {
                    fileName: "[project]/src/app/history/page.tsx",
                    lineNumber: 246,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/history/page.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500"
                    }, void 0, false, {
                        fileName: "[project]/src/app/history/page.tsx",
                        lineNumber: 251,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 sm:p-8 flex flex-col gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between p-1 bg-slate-100 rounded-2xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>{
                                            setDepartment("general");
                                            setSectionIdx(0);
                                        },
                                        className: `flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${department === "general" ? "bg-white text-emerald-800 shadow-sm" : "text-slate-500 hover:text-slate-800"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                className: "h-3.5 w-3.5 text-emerald-600"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 268,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "General Medicine OPD"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 269,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 256,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>{
                                            setDepartment("ayush");
                                            setSectionIdx(0);
                                        },
                                        className: `flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${department === "ayush" ? "bg-white text-teal-800 shadow-sm" : "text-slate-500 hover:text-slate-800"}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                className: "h-3.5 w-3.5 text-teal-600"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 283,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "AYUSH / Integrative"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 284,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 271,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/history/page.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between text-xs font-medium text-slate-500",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Section ",
                                                    sectionIdx + 1,
                                                    " of ",
                                                    totalSections
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 291,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    Math.round(progress),
                                                    "% complete"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 294,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 290,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-2 bg-slate-100 rounded-full overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500 ease-out",
                                            style: {
                                                width: `${progress}%`
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/history/page.tsx",
                                            lineNumber: 297,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 296,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/history/page.tsx",
                                lineNumber: 289,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 flex-shrink-0",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComp, {
                                                    className: "h-5 w-5 text-emerald-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/history/page.tsx",
                                                    lineNumber: 308,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 307,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                        className: "text-xl sm:text-2xl font-bold text-[#0f2744]",
                                                        children: section.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/history/page.tsx",
                                                        lineNumber: 311,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-slate-500 mt-0.5",
                                                        children: section.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/history/page.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 310,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 306,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleFillDemo,
                                        className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold flex-shrink-0 transition-colors",
                                        title: "Pre-fill sample symptoms for quick demo",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                className: "h-3.5 w-3.5 text-emerald-600"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 325,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Fill Demo"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 326,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 319,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/history/page.tsx",
                                lineNumber: 305,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-6",
                                children: section.questions.map((q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HistoryQuestion$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        question: q,
                                        value: answers[q.id] ?? (q.type === "multiselect" ? [] : q.type === "slider" ? q.min ?? 1 : ""),
                                        onChange: (val)=>updateAnswer(q.id, val)
                                    }, q.id, false, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 333,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/history/page.tsx",
                                lineNumber: 331,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-2 pt-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                variant: "outline",
                                                onClick: handleBack,
                                                className: "flex-1 h-12 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 font-medium flex items-center justify-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                        className: "h-4 w-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/history/page.tsx",
                                                        lineNumber: 351,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Back"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 345,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                onClick: handleNext,
                                                className: "flex-[2] h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2",
                                                children: sectionIdx < totalSections - 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        translate("next_section"),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                            className: "h-4 w-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/history/page.tsx",
                                                            lineNumber: 362,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/history/page.tsx",
                                                    lineNumber: 360,
                                                    columnNumber: 19
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        translate("complete_history"),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                            className: "h-4 w-4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/history/page.tsx",
                                                            lineNumber: 367,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/history/page.tsx",
                                                    lineNumber: 365,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/history/page.tsx",
                                                lineNumber: 354,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 344,
                                        columnNumber: 13
                                    }, this),
                                    sectionIdx < totalSections - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleSkipSection,
                                        className: "text-xs text-slate-400 hover:text-emerald-600 transition-colors py-1 text-center font-medium",
                                        children: [
                                            translate("skip_section"),
                                            " →"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 373,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/history/page.tsx",
                                lineNumber: 343,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-center gap-1.5",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HISTORY_SECTIONS"].map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$history$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAnswers"])(answers);
                                            setSectionIdx(i);
                                        },
                                        "aria-label": `Go to ${s.title}`,
                                        className: [
                                            "h-2 rounded-full transition-all duration-300",
                                            i === sectionIdx ? "w-6 bg-emerald-500" : i < sectionIdx ? "w-2 bg-emerald-300" : "w-2 bg-slate-200"
                                        ].join(" ")
                                    }, s.key, false, {
                                        fileName: "[project]/src/app/history/page.tsx",
                                        lineNumber: 386,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/history/page.tsx",
                                lineNumber: 384,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/history/page.tsx",
                        lineNumber: 253,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/history/page.tsx",
                lineNumber: 250,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/history/page.tsx",
        lineNumber: 243,
        columnNumber: 5
    }, this);
}
_s(HistoryPage, "VauKZkJXQtilVv6VkgsSYcxE9oQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = HistoryPage;
var _c;
__turbopack_context__.k.register(_c, "HistoryPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/HistoryQuestion.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HistoryQuestion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/checkbox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-client] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.mjs [app-client] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$tts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-tts.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$stt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-stt.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-language.ts [app-client] (ecmascript)");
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
function HistoryQuestion({ question, value, onChange }) {
    _s();
    const { speak } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$tts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTTS"])();
    const { lang } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [sliderVal, setSliderVal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(typeof value === "number" ? value : question.min ?? 1);
    const handleVoice = ()=>{
        speak(question.question + (question.description ? ". " + question.description : ""), lang);
    };
    const { isListening, startListening, stopListening } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$stt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSTT"])({
        onTranscript: {
            "HistoryQuestion.useSTT": (spoken)=>{
                onChange(spoken);
            }
        }["HistoryQuestion.useSTT"]
    });
    // ── Text / Textarea ──────────────────────────────────────────────────
    if (question.type === "text" || question.type === "textarea") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                            className: "text-base font-semibold text-slate-800 leading-snug",
                            children: [
                                question.question,
                                question.required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-red-400 ml-1",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 47,
                                    columnNumber: 35
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-label": isListening ? "Stop voice dictation" : "Speak to answer with voice",
                                    onClick: ()=>isListening ? stopListening() : startListening(),
                                    className: `flex-shrink-0 p-2 rounded-lg transition-all min-h-[44px] min-w-[44px] flex items-center justify-center ${isListening ? "bg-red-500 text-white animate-pulse shadow-md shadow-red-200" : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"}`,
                                    title: isListening ? "Listening... click to stop" : "Speak to type",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HistoryQuestion.tsx",
                                        lineNumber: 62,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    "aria-label": "Listen to this question",
                                    onClick: handleVoice,
                                    className: "flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HistoryQuestion.tsx",
                                        lineNumber: 72,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 66,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this),
                isListening && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs font-semibold text-red-500 flex items-center gap-1.5 animate-pulse",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "w-2 h-2 rounded-full bg-red-500"
                        }, void 0, false, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 78,
                            columnNumber: 13
                        }, this),
                        "Listening to your microphone... speak clearly."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 77,
                    columnNumber: 11
                }, this),
                question.type === "textarea" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    value: String(value || ""),
                    onChange: (e)=>onChange(e.target.value),
                    placeholder: question.placeholder,
                    rows: 3,
                    className: "w-full rounded-xl border border-slate-200 px-4 py-3 text-base resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder:text-slate-300 transition-all",
                    required: question.required
                }, void 0, false, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 83,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                    value: String(value || ""),
                    onChange: (e)=>onChange(e.target.value),
                    placeholder: question.placeholder,
                    className: "h-14 text-base rounded-xl border-slate-200 focus-visible:ring-emerald-500 px-4 placeholder:text-slate-300",
                    required: question.required
                }, void 0, false, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 92,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HistoryQuestion.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this);
    }
    // ── Select / Radio ───────────────────────────────────────────────────
    if (question.type === "select" || question.type === "radio") {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                            className: "text-base font-semibold text-slate-800 leading-snug",
                            children: [
                                question.question,
                                question.required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-red-400 ml-1",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 111,
                                    columnNumber: 35
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 109,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-label": "Listen to this question",
                            onClick: handleVoice,
                            className: "flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HistoryQuestion.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 113,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 gap-2",
                    children: (question.options || []).map((opt)=>{
                        const isSelected = value === opt;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>onChange(opt),
                            className: [
                                "px-4 py-3 rounded-xl border-2 text-sm font-medium text-left transition-all duration-150 min-h-[48px]",
                                isSelected ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-slate-200 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/40"
                            ].join(" "),
                            children: opt
                        }, opt, false, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 126,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 122,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HistoryQuestion.tsx",
            lineNumber: 107,
            columnNumber: 7
        }, this);
    }
    // ── Multi-select (checkboxes) ────────────────────────────────────────
    if (question.type === "multiselect") {
        const selected = Array.isArray(value) ? value : [];
        const toggle = (opt)=>{
            if (selected.includes(opt)) {
                onChange(selected.filter((s)=>s !== opt));
            } else {
                onChange([
                    ...selected,
                    opt
                ]);
            }
        };
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                            className: "text-base font-semibold text-slate-800 leading-snug",
                            children: [
                                question.question,
                                question.required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-red-400 ml-1",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 162,
                                    columnNumber: 35
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 160,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-label": "Listen to this question",
                            onClick: handleVoice,
                            className: "flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HistoryQuestion.tsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 164,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 159,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 gap-2",
                    children: (question.options || []).map((opt)=>{
                        const isChecked = selected.includes(opt);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: [
                                "flex items-center gap-3 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all duration-150 min-h-[48px]",
                                isChecked ? "border-emerald-500 bg-emerald-50" : "border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/40"
                            ].join(" "),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                    checked: isChecked,
                                    onCheckedChange: ()=>toggle(opt),
                                    className: "data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 186,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: `text-sm font-medium ${isChecked ? "text-emerald-700" : "text-slate-600"}`,
                                    children: opt
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 191,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, opt, true, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 177,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 173,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HistoryQuestion.tsx",
            lineNumber: 158,
            columnNumber: 7
        }, this);
    }
    // ── Slider ───────────────────────────────────────────────────────────
    if (question.type === "slider") {
        const min = question.min ?? 1;
        const max = question.max ?? 10;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                            className: "text-base font-semibold text-slate-800 leading-snug",
                            children: [
                                question.question,
                                question.required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-red-400 ml-1",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 212,
                                    columnNumber: 35
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 210,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "aria-label": "Listen to this question",
                            onClick: handleVoice,
                            className: "flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HistoryQuestion.tsx",
                                lineNumber: 220,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 214,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 209,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between w-full text-sm text-slate-500",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        "Mild (",
                                        min,
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 225,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-2xl font-bold text-emerald-600",
                                    children: sliderVal
                                }, void 0, false, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 226,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        "Severe (",
                                        max,
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 224,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "range",
                            min: min,
                            max: max,
                            step: 1,
                            value: sliderVal,
                            onChange: (e)=>{
                                const v = Number(e.target.value);
                                setSliderVal(v);
                                onChange(v);
                            },
                            className: "w-full h-3 rounded-full appearance-none cursor-pointer accent-emerald-500 bg-slate-200",
                            style: {
                                background: `linear-gradient(to right, #10B981 0%, #10B981 ${(sliderVal - min) / (max - min) * 100}%, #e2e8f0 ${(sliderVal - min) / (max - min) * 100}%, #e2e8f0 100%)`
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/HistoryQuestion.tsx",
                            lineNumber: 229,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/HistoryQuestion.tsx",
                    lineNumber: 223,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/HistoryQuestion.tsx",
            lineNumber: 208,
            columnNumber: 7
        }, this);
    }
    return null;
}
_s(HistoryQuestion, "qkEi7U/DJAAe+fK8sGTvaBqSJ4k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$tts$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTTS"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$language$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$stt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSTT"]
    ];
});
_c = HistoryQuestion;
var _c;
__turbopack_context__.k.register(_c, "HistoryQuestion");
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
"[project]/src/components/ui/checkbox.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Checkbox",
    ()=>Checkbox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$checkbox$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Checkbox$3e$__ = __turbopack_context__.i("[project]/node_modules/@base-ui/react/checkbox/index.parts.mjs [app-client] (ecmascript) <export * as Checkbox>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/cn/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as CheckIcon>");
"use client";
;
;
;
;
function Checkbox({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$checkbox$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Checkbox$3e$__["Checkbox"].Root, {
        "data-slot": "checkbox",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary", className),
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$checkbox$2f$index$2e$parts$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Checkbox$3e$__["Checkbox"].Indicator, {
            "data-slot": "checkbox-indicator",
            className: "grid place-content-center text-current transition-none [&>svg]:size-3.5",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {}, void 0, false, {
                fileName: "[project]/src/components/ui/checkbox.tsx",
                lineNumber: 21,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/checkbox.tsx",
            lineNumber: 17,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/checkbox.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = Checkbox;
;
var _c;
__turbopack_context__.k.register(_c, "Checkbox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$input$2f$Input$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@base-ui/react/input/Input.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/cn/dist/index.js [app-client] (ecmascript) <locals>");
;
;
;
function Input({ className, type, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$base$2d$ui$2f$react$2f$input$2f$Input$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
        type: type,
        "data-slot": "input",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/input.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Input;
;
var _c;
__turbopack_context__.k.register(_c, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/label.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Label",
    ()=>Label
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/cn/dist/index.js [app-client] (ecmascript) <locals>");
"use client";
;
;
function Label({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        "data-slot": "label",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/label.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = Label;
;
var _c;
__turbopack_context__.k.register(_c, "Label");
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
"[project]/src/hooks/use-stt.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useSTT",
    ()=>useSTT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useSTT(options) {
    _s();
    const [isListening, setIsListening] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [transcript, setTranscript] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isSupported, setIsSupported] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const recognitionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSTT.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            // Check browser support
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (!SpeechRecognition) {
                setIsSupported(false);
                return;
            }
            try {
                const recognition = new SpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = true;
                recognition.lang = options?.lang || "en-IN";
                recognition.onstart = ({
                    "useSTT.useEffect": ()=>{
                        setIsListening(true);
                    }
                })["useSTT.useEffect"];
                recognition.onresult = ({
                    "useSTT.useEffect": (event)=>{
                        let current = "";
                        for(let i = 0; i < event.results.length; i++){
                            current += event.results[i][0].transcript;
                        }
                        setTranscript(current);
                        if (options?.onTranscript) {
                            options.onTranscript(current);
                        }
                    }
                })["useSTT.useEffect"];
                recognition.onerror = ({
                    "useSTT.useEffect": (event)=>{
                        console.warn("Speech recognition error:", event.error);
                        setIsListening(false);
                    }
                })["useSTT.useEffect"];
                recognition.onend = ({
                    "useSTT.useEffect": ()=>{
                        setIsListening(false);
                    }
                })["useSTT.useEffect"];
                recognitionRef.current = recognition;
            } catch (e) {
                setIsSupported(false);
            }
            return ({
                "useSTT.useEffect": ()=>{
                    if (recognitionRef.current) {
                        recognitionRef.current.abort();
                    }
                }
            })["useSTT.useEffect"];
        }
    }["useSTT.useEffect"], [
        options?.lang
    ]);
    const startListening = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSTT.useCallback[startListening]": ()=>{
            if (!recognitionRef.current) return;
            try {
                setTranscript("");
                recognitionRef.current.start();
            } catch (e) {
                // If already started, restart
                recognitionRef.current.stop();
                setTimeout({
                    "useSTT.useCallback[startListening]": ()=>{
                        try {
                            recognitionRef.current.start();
                        } catch  {}
                    }
                }["useSTT.useCallback[startListening]"], 100);
            }
        }
    }["useSTT.useCallback[startListening]"], []);
    const stopListening = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSTT.useCallback[stopListening]": ()=>{
            if (!recognitionRef.current) return;
            recognitionRef.current.stop();
            setIsListening(false);
        }
    }["useSTT.useCallback[stopListening]"], []);
    return {
        isListening,
        transcript,
        isSupported,
        startListening,
        stopListening
    };
}
_s(useSTT, "rtr/HSp6DcXRaqnh7cyV9XMhJm0=");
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
"[project]/src/lib/ayush-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Module: AYUSH / Ayurvedic Clinical & Integrative Medicine Engine.
 * Implements Dashavidha Pariksha, Prakriti Dosha assessment, and classical formulations.
 */ __turbopack_context__.s([
    "AYUSH_FORMULATIONS",
    ()=>AYUSH_FORMULATIONS,
    "AYUSH_SECTIONS",
    ()=>AYUSH_SECTIONS,
    "calculatePrakriti",
    ()=>calculatePrakriti
]);
const AYUSH_FORMULATIONS = [
    {
        id: "ayush-rx-1",
        name: "Maharasnadi Kwath / Kashayam",
        category: "Kashayam",
        dosage: "15ml with 45ml boiled warm water BD",
        anupana: "Warm Water",
        indication: "Vata Vyadhi, Cervicogenic headache, joint stiffness"
    },
    {
        id: "ayush-rx-2",
        name: "Tribhuvankirti Ras",
        category: "Vati/Gutika",
        dosage: "1 Vati (125mg) BD after food",
        anupana: "Honey or Ginger Juice",
        indication: "Jwara (Fever), Pratishyaya (Rhinitis), Kaphaja headache"
    },
    {
        id: "ayush-rx-3",
        name: "Sitopaladi Churna",
        category: "Churna",
        dosage: "3g TDS with Honey and Ghee",
        anupana: "Honey",
        indication: "Kasa (Cough), Shwasa (Breathlessness), Respiratory irritation"
    },
    {
        id: "ayush-rx-4",
        name: "Shankha Vati",
        category: "Vati/Gutika",
        dosage: "1-2 Vati BD after meals",
        anupana: "Lukewarm Water",
        indication: "Agnimandya (Indigestion), Amlapitta (Hyperacidity), Shula"
    },
    {
        id: "ayush-rx-5",
        name: "Dashamularishta",
        category: "Asava/Arishta",
        dosage: "20ml with equal water twice daily",
        anupana: "Water",
        indication: "Dhatukshaya, fatigue, post-febrile convalescence"
    },
    {
        id: "ayush-rx-6",
        name: "Ksheerabala 101 Avarthana",
        category: "Taila",
        dosage: "10 drops in warm milk at bedtime / Nasya 2 drops",
        anupana: "Warm Milk",
        indication: "Vata-Pittaja Shirashula (Migraine), Insomnia, Neuro-fatigue"
    }
];
const AYUSH_SECTIONS = [
    {
        key: "ayush_prakriti",
        title: "Prakriti & Dosha Constitution",
        description: "Ayurvedic constitutional assessment (Vata - Pitta - Kapha).",
        icon: "Heart",
        questions: [
            {
                id: "prakriti_body_frame",
                question: "How would you describe your natural body frame and build?",
                type: "select",
                options: [
                    "Thin, lean, prominent joints (Vata)",
                    "Medium, athletic, moderate build (Pitta)",
                    "Broad, sturdy, well-developed (Kapha)"
                ],
                required: true
            },
            {
                id: "prakriti_skin_temp",
                question: "What is your typical skin texture and body warmth?",
                type: "select",
                options: [
                    "Dry, rough, tends to feel cold (Vata)",
                    "Warm, reddish, prone to sweating/heat (Pitta)",
                    "Soft, smooth, cool, and oily (Kapha)"
                ],
                required: true
            },
            {
                id: "prakriti_appetite",
                question: "How is your natural hunger and digestive pattern (Agni)?",
                type: "select",
                options: [
                    "Variable & unpredictable hunger (Vishama Agni / Vata)",
                    "Strong, intense, cannot tolerate skipping meals (Tikshna Agni / Pitta)",
                    "Slow, steady, can easily skip meals (Manda Agni / Kapha)"
                ],
                required: true
            },
            {
                id: "prakriti_sleep",
                question: "How is your sleep pattern?",
                type: "select",
                options: [
                    "Light, interrupted, tends to wake up easily (Vata)",
                    "Moderate, sound (6-7 hrs), waking refreshed (Pitta)",
                    "Deep, heavy, hard to wake up early (Kapha)"
                ]
            }
        ]
    },
    {
        key: "ayush_dashavidha",
        title: "Dashavidha Pariksha (Clinical Examination)",
        description: "Assessment of Agni, Koshta, Bala, and Satva.",
        icon: "Activity",
        questions: [
            {
                id: "ayush_koshta",
                question: "How are your bowel habits (Koshta)?",
                type: "select",
                options: [
                    "Hard, dry stools, prone to constipation (Krura Koshta)",
                    "Soft, frequent, loose stools with mild laxatives (Mridu Koshta)",
                    "Regular, normal daily evacuation (Madhyama Koshta)"
                ],
                required: true
            },
            {
                id: "ayush_bala",
                question: "How is your physical stamina and energy level (Bala)?",
                type: "slider",
                min: 1,
                max: 10,
                description: "1 = Very low / exhausted, 10 = Excellent physical vigor"
            },
            {
                id: "ayush_diet_pattern",
                question: "Which tastes (Rasa) and food types do you naturally crave?",
                type: "multiselect",
                options: [
                    "Sweet (Madhura)",
                    "Sour (Amla)",
                    "Salty (Lavana)",
                    "Pungent/Spicy (Katu)",
                    "Bitter (Tikta)",
                    "Astringent (Kashaya)"
                ]
            }
        ]
    }
];
function calculatePrakriti(answers) {
    let vata = 0;
    let pitta = 0;
    let kapha = 0;
    const check = (val)=>{
        if (!val || typeof val !== "string") return;
        if (val.includes("Vata")) vata += 1;
        if (val.includes("Pitta")) pitta += 1;
        if (val.includes("Kapha")) kapha += 1;
    };
    check(answers.prakriti_body_frame);
    check(answers.prakriti_skin_temp);
    check(answers.prakriti_appetite);
    check(answers.prakriti_sleep);
    const total = vata + pitta + kapha || 3;
    const vataPct = Math.round(vata / total * 100) || 45;
    const pittaPct = Math.round(pitta / total * 100) || 35;
    const kaphaPct = 100 - (vataPct + pittaPct) || 20;
    let dominant = "Vata-Pitta";
    if (vataPct >= 50) dominant = "Vata Pradhana";
    else if (pittaPct >= 50) dominant = "Pitta Pradhana";
    else if (kaphaPct >= 50) dominant = "Kapha Pradhana";
    else if (vataPct > kaphaPct && pittaPct > kaphaPct) dominant = "Vata-Pitta Dwidoshaja";
    else if (pittaPct > vataPct && kaphaPct > vataPct) dominant = "Pitta-Kapha Dwidoshaja";
    else dominant = "Sama Doshaja (Balanced)";
    return {
        vata: vataPct,
        pitta: pittaPct,
        kapha: kaphaPct,
        dominantPrakriti: dominant
    };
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
]);

//# sourceMappingURL=src_20j1thj._.js.map