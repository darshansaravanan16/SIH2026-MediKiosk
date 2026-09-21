(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/pharmacy/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PharmacyPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/use-toast.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pill.mjs [app-client] (ecmascript) <export default as Pill>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.mjs [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PackageCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package-check.mjs [app-client] (ecmascript) <export default as PackageCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/printer.mjs [app-client] (ecmascript) <export default as Printer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/smartphone.mjs [app-client] (ecmascript) <export default as Smartphone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pharmacy$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pharmacy-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function PharmacyPage() {
    _s();
    const [orders, setOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [activeFilter, setActiveFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [selectedOrderForLabel, setSelectedOrderForLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"])();
    const reloadOrders = ()=>{
        const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pharmacy$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPharmacyQueue"])();
        setOrders(list);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PharmacyPage.useEffect": ()=>{
            reloadOrders();
        }
    }["PharmacyPage.useEffect"], []);
    const handleStatusChange = (orderId, newStatus)=>{
        const updated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pharmacy$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDispenseStatus"])(orderId, newStatus);
        setOrders(updated);
        toast({
            title: "Dispensing Status Updated",
            description: `Order ${orderId} marked as ${newStatus.toUpperCase()}.`
        });
    };
    const pendingCount = orders.filter((o)=>o.status === "pending" || o.status === "packing").length;
    const readyCount = orders.filter((o)=>o.status === "ready").length;
    const dispensedCount = orders.filter((o)=>o.status === "dispensed").length;
    const filteredOrders = orders.filter((o)=>{
        if (activeFilter !== "all" && o.status !== activeFilter) return false;
        if (searchTerm.trim()) {
            const q = searchTerm.toLowerCase();
            return o.patientName.toLowerCase().includes(q) || o.tokenNumber.toLowerCase().includes(q) || o.abhaId.toLowerCase().includes(q);
        }
        return true;
    });
    const handleCopySms = (order)=>{
        const text = `AIIMS MediKiosk: Rx Ready for ${order.patientName} (Token ${order.tokenNumber}). Please collect from Pharmacy Counter 3.`;
        navigator.clipboard.writeText(text);
        toast({
            title: "SMS Alert Copied",
            description: "Ready-for-pickup SMS copied to clipboard."
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 bg-slate-50/60 px-4 sm:px-6 py-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-7xl mx-auto flex flex-col gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-200",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"], {
                                            className: "h-7 w-7"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 87,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                        className: "text-2xl font-bold text-[#0f2744]",
                                                        children: "Hospital Pharmacy Dispensing Desk"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 91,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200",
                                                        children: "Counter 3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 94,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 90,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-500 mt-0.5",
                                                children: [
                                                    "Central OPD Dispensary • Pharmacist: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "Rajesh Verma (Reg: PH-98214)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 99,
                                                        columnNumber: 54
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 98,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "outline",
                                    onClick: ()=>{
                                        reloadOrders();
                                        toast({
                                            title: "Refreshed",
                                            description: "Pharmacy queue updated."
                                        });
                                    },
                                    className: "h-10 px-3.5 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 text-xs flex items-center gap-1.5 font-medium",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                            className: "h-3.5 w-3.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this),
                                        "Sync Orders"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/pharmacy/page.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                            className: "h-6 w-6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 124,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold uppercase tracking-wider text-slate-400",
                                                children: "Pending Preparation"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 127,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-2xl font-bold text-slate-800 mt-0.5",
                                                children: [
                                                    pendingCount,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-normal text-slate-500",
                                                        children: "Prescriptions"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 131,
                                                        columnNumber: 32
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 130,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 126,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PackageCheck$3e$__["PackageCheck"], {
                                            className: "h-6 w-6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 138,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold uppercase tracking-wider text-slate-400",
                                                children: "Ready for Patient Pickup"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 141,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-2xl font-bold text-slate-800 mt-0.5",
                                                children: [
                                                    readyCount,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-normal text-slate-500",
                                                        children: "Tokens"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 145,
                                                        columnNumber: 30
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 144,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 140,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                            className: "h-6 w-6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 152,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 151,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs font-semibold uppercase tracking-wider text-slate-400",
                                                children: "Dispensed Today"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 155,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-2xl font-bold text-slate-800 mt-0.5",
                                                children: [
                                                    dispensedCount,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-normal text-slate-500",
                                                        children: "Fulfilled"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 159,
                                                        columnNumber: 34
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 158,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/pharmacy/page.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 border-b border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative w-full md:w-80",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 170,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                placeholder: "Search patient, token, ABHA...",
                                                value: searchTerm,
                                                onChange: (e)=>setSearchTerm(e.target.value),
                                                className: "pl-10 h-10 rounded-xl border-slate-200 text-xs"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 171,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 169,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex rounded-xl bg-slate-100 p-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setActiveFilter("all"),
                                                className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeFilter === "all" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"}`,
                                                children: [
                                                    "All (",
                                                    orders.length,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 180,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setActiveFilter("pending"),
                                                className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeFilter === "pending" ? "bg-white text-amber-700 shadow-sm" : "text-slate-500"}`,
                                                children: "Pending"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 189,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setActiveFilter("ready"),
                                                className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeFilter === "ready" ? "bg-white text-blue-700 shadow-sm" : "text-slate-500"}`,
                                                children: "Ready for Pickup"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 198,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setActiveFilter("dispensed"),
                                                className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeFilter === "dispensed" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}`,
                                                children: "Dispensed"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 207,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "divide-y divide-slate-100",
                                children: filteredOrders.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-12 text-center text-slate-400 text-sm",
                                    children: "No prescription orders match the current filter."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 222,
                                    columnNumber: 15
                                }, this) : filteredOrders.map((order)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-5 sm:p-6 hover:bg-slate-50/60 transition-colors flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start gap-4 flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 font-bold flex items-center justify-center text-sm border border-emerald-100 flex-shrink-0",
                                                        children: order.tokenNumber
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 232,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap items-center gap-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-base font-bold text-slate-800",
                                                                        children: order.patientName
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                        lineNumber: 238,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs text-slate-400",
                                                                        children: "•"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                        lineNumber: 241,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs text-slate-600 font-medium",
                                                                        children: [
                                                                            order.age,
                                                                            "y, ",
                                                                            order.gender
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                        lineNumber: 242,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-xs text-slate-400 font-mono",
                                                                        children: [
                                                                            "(",
                                                                            order.abhaId,
                                                                            ")"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                        lineNumber: 245,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: `px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${order.status === "dispensed" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : order.status === "ready" ? "bg-blue-50 text-blue-700 border border-blue-200" : order.status === "packing" ? "bg-purple-50 text-purple-700 border border-purple-200" : "bg-amber-50 text-amber-700 border border-amber-200"}`,
                                                                        children: order.status === "ready" ? "Ready at Counter 3" : order.status
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                        lineNumber: 248,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                lineNumber: 237,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap gap-2 mt-3",
                                                                children: order.prescriptions.map((rx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs flex flex-col gap-0.5",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-bold text-slate-800",
                                                                                children: rx.medication
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                                lineNumber: 270,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-slate-500 text-[11px]",
                                                                                children: [
                                                                                    rx.dosage,
                                                                                    " • ",
                                                                                    rx.frequency,
                                                                                    " • ",
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                        className: "text-slate-700",
                                                                                        children: rx.duration
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                                        lineNumber: 274,
                                                                                        columnNumber: 62
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                                lineNumber: 273,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, rx.id, true, {
                                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                        lineNumber: 266,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                lineNumber: 264,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 236,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 231,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        type: "button",
                                                        variant: "outline",
                                                        size: "sm",
                                                        onClick: ()=>handleCopySms(order),
                                                        className: "h-9 px-3 text-xs border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-1.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$smartphone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Smartphone$3e$__["Smartphone"], {
                                                                className: "h-3.5 w-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                lineNumber: 291,
                                                                columnNumber: 23
                                                            }, this),
                                                            "Copy SMS Slip"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 284,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        type: "button",
                                                        variant: "outline",
                                                        size: "sm",
                                                        onClick: ()=>setSelectedOrderForLabel(order),
                                                        className: "h-9 px-3 text-xs border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-1.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__["Printer"], {
                                                                className: "h-3.5 w-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                lineNumber: 302,
                                                                columnNumber: 23
                                                            }, this),
                                                            "Pill Box Label"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 21
                                                    }, this),
                                                    order.status === "pending" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        type: "button",
                                                        onClick: ()=>handleStatusChange(order.orderId, "packing"),
                                                        className: "h-9 px-3.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs rounded-xl shadow-sm",
                                                        children: "Start Packing"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 23
                                                    }, this),
                                                    order.status === "packing" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        type: "button",
                                                        onClick: ()=>handleStatusChange(order.orderId, "ready"),
                                                        className: "h-9 px-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-sm",
                                                        children: "Mark Ready for Pickup"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 317,
                                                        columnNumber: 23
                                                    }, this),
                                                    order.status === "ready" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        type: "button",
                                                        onClick: ()=>handleStatusChange(order.orderId, "dispensed"),
                                                        className: "h-9 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                className: "h-3.5 w-3.5 mr-1"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                                lineNumber: 332,
                                                                columnNumber: 25
                                                            }, this),
                                                            "Hand Over to Patient"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                                        lineNumber: 327,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                                lineNumber: 283,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, order.orderId, true, {
                                        fileName: "[project]/src/app/pharmacy/page.tsx",
                                        lineNumber: 227,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/pharmacy/page.tsx",
                                lineNumber: 220,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/pharmacy/page.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/pharmacy/page.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            selectedOrderForLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 flex flex-col gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between border-b border-slate-100 pb-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"], {
                                            className: "h-5 w-5 text-emerald-600"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 350,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-bold text-base text-slate-800",
                                            children: "Printable Pill Box Dispensing Label"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 351,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 349,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "ghost",
                                    size: "sm",
                                    onClick: ()=>setSelectedOrderForLabel(null),
                                    className: "text-slate-400 hover:text-slate-600",
                                    children: "✕"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 355,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/pharmacy/page.tsx",
                            lineNumber: 348,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-5 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col gap-3 font-mono text-xs text-slate-800",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between border-b border-slate-200 pb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-bold text-sm",
                                                    children: "AIIMS CENTRAL PHARMACY"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                                    lineNumber: 369,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-[11px] text-slate-500",
                                                    children: [
                                                        "Token: ",
                                                        selectedOrderForLabel.tokenNumber
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                                    lineNumber: 370,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 368,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-right text-[11px] text-slate-500",
                                            children: new Date().toLocaleDateString()
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 372,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 367,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-bold text-sm",
                                            children: [
                                                selectedOrderForLabel.patientName,
                                                " (",
                                                selectedOrderForLabel.age,
                                                "y/",
                                                selectedOrderForLabel.gender,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 376,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-slate-500",
                                            children: [
                                                "ABHA: ",
                                                selectedOrderForLabel.abhaId
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 377,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 375,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "divide-y divide-slate-200 pt-1",
                                    children: selectedOrderForLabel.prescriptions.map((rx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "py-2 flex flex-col gap-0.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "font-bold text-sm text-emerald-900",
                                                    children: rx.medication
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                                    lineNumber: 383,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-slate-600",
                                                    children: [
                                                        "Take: ",
                                                        rx.dosage,
                                                        " • ",
                                                        rx.frequency
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                                    lineNumber: 384,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-amber-800 font-sans text-[11px]",
                                                    children: [
                                                        "दवा लेने का समय: ",
                                                        rx.frequency.includes("After") ? "खाने के बाद" : "खाली पेट",
                                                        " • अवधि: ",
                                                        rx.duration
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                                    lineNumber: 385,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, rx.id, true, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 382,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 380,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[10px] text-slate-400 border-t border-slate-200 pt-2 text-center",
                                    children: "Keep out of reach of children • Store in a cool, dry place"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 392,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/pharmacy/page.tsx",
                            lineNumber: 366,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 justify-end pt-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    onClick: ()=>setSelectedOrderForLabel(null),
                                    className: "text-xs",
                                    children: "Close"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 398,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>{
                                        window.print();
                                        setSelectedOrderForLabel(null);
                                    },
                                    className: "bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$printer$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Printer$3e$__["Printer"], {
                                            className: "h-4 w-4 mr-1.5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/pharmacy/page.tsx",
                                            lineNumber: 412,
                                            columnNumber: 17
                                        }, this),
                                        "Print Label"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/pharmacy/page.tsx",
                                    lineNumber: 405,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/pharmacy/page.tsx",
                            lineNumber: 397,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/pharmacy/page.tsx",
                    lineNumber: 347,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/pharmacy/page.tsx",
                lineNumber: 346,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/pharmacy/page.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s(PharmacyPage, "GFcdCw+nwMxXsM3mcUc4iQaMDSE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$use$2d$toast$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = PharmacyPage;
var _c;
__turbopack_context__.k.register(_c, "PharmacyPage");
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
"[project]/src/lib/demo-doctor-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getConsultationQueue",
    ()=>getConsultationQueue,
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
            // Check if this patient already has an active consultation in queue
            const existingIdx = queue.findIndex((c)=>c.abhaId === p.abhaId);
            if (existingIdx !== -1) {
                // Update existing record with the latest kiosk answers
                queue[existingIdx].answers = currentAnswers;
                queue[existingIdx].documents = currentDocs;
                if (currentAnswers.cc_main) {
                    queue[existingIdx].chiefComplaint = String(currentAnswers.cc_main);
                }
                if (currentAnswers.hpi_severity) {
                    queue[existingIdx].severity = Number(currentAnswers.hpi_severity);
                }
            }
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
"[project]/src/lib/pharmacy-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getPharmacyQueue",
    ()=>getPharmacyQueue,
    "savePharmacyQueue",
    ()=>savePharmacyQueue,
    "updateDispenseStatus",
    ()=>updateDispenseStatus
]);
/**
 * Hospital Pharmacy Dispensing State Management.
 * Synchronizes with Doctor Consultation completions and manages dispensing workflow.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$doctor$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/demo-doctor-data.ts [app-client] (ecmascript)");
;
const PHARMACY_STORAGE_KEY = "medikiosk_pharmacy_orders";
const INITIAL_PHARMACY_ORDERS = [
    {
        orderId: "rx-ord-101",
        consultationId: "consult-003",
        tokenNumber: "T-103",
        patientName: "Amit Kumar",
        abhaId: "34-5678-9012-3456",
        age: "48",
        gender: "Male",
        doctorName: "Dr. Sanjay Gupta",
        status: "ready",
        orderedAt: new Date(Date.now() - 3600000).toISOString(),
        prescriptions: [
            {
                id: "rx-1",
                medication: "Tab. Metformin 500mg",
                dosage: "1 Tab",
                frequency: "1-0-1 (After Food)",
                duration: "90 Days"
            }
        ]
    }
];
function getPharmacyQueue() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const raw = localStorage.getItem(PHARMACY_STORAGE_KEY);
    let orders = raw ? JSON.parse(raw) : [
        ...INITIAL_PHARMACY_ORDERS
    ];
    // Auto-ingest completed consultations from Doctor Queue if not already in Pharmacy
    try {
        const consultations = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$demo$2d$doctor$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConsultationQueue"])();
        const completedWithRx = consultations.filter((c)=>c.status === "completed" && c.prescriptions.length > 0);
        for (const consult of completedWithRx){
            const exists = orders.some((o)=>o.consultationId === consult.id);
            if (!exists) {
                orders.unshift({
                    orderId: "rx-ord-" + consult.tokenNumber,
                    consultationId: consult.id,
                    tokenNumber: consult.tokenNumber,
                    patientName: consult.patientName,
                    abhaId: consult.abhaId,
                    age: consult.age,
                    gender: consult.gender,
                    doctorName: "Dr. Sanjay Gupta",
                    status: "pending",
                    orderedAt: consult.completedAt || new Date().toISOString(),
                    prescriptions: consult.prescriptions
                });
            }
        }
    } catch (e) {
        console.warn("Pharmacy sync warning:", e);
    }
    return orders;
}
function savePharmacyQueue(orders) {
    if ("TURBOPACK compile-time truthy", 1) {
        localStorage.setItem(PHARMACY_STORAGE_KEY, JSON.stringify(orders));
    }
}
function updateDispenseStatus(orderId, status, notes) {
    const queue = getPharmacyQueue();
    const updated = queue.map((order)=>{
        if (order.orderId === orderId) {
            return {
                ...order,
                status,
                pharmacistNotes: notes || order.pharmacistNotes,
                dispensedAt: status === "dispensed" ? new Date().toISOString() : order.dispensedAt
            };
        }
        return order;
    });
    savePharmacyQueue(updated);
    return updated;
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

//# sourceMappingURL=src_0yyc3-k._.js.map