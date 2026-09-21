"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Volume2, Mic } from "lucide-react";
import { useTTS } from "@/hooks/use-tts";
import { useSTT } from "@/hooks/use-stt";
import { useLanguage } from "@/hooks/use-language";
import type { HistoryQuestion as QuestionDef } from "@/lib/demo-history-data";

interface HistoryQuestionProps {
  question: QuestionDef;
  value: string | string[] | number;
  onChange: (val: string | string[] | number) => void;
}

export default function HistoryQuestion({
  question,
  value,
  onChange,
}: HistoryQuestionProps) {
  const { speak } = useTTS();
  const { lang, translate } = useLanguage();
  const [sliderVal, setSliderVal] = useState<number>(
    typeof value === "number" ? value : question.min ?? 1
  );

  const handleVoice = () => {
    speak(translate(question.question) + (question.description ? ". " + translate(question.description) : ""), lang);
  };

  const { isListening, startListening, stopListening } = useSTT({
    onTranscript: (spoken) => {
      onChange(spoken);
    },
  });

  // ── Text / Textarea ──────────────────────────────────────────────────
  if (question.type === "text" || question.type === "textarea") {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <Label className="text-base font-semibold text-slate-800 leading-snug">
            {translate(question.question)}
            {question.required && <span className="text-red-400 ml-1">*</span>}
          </Label>
          <div className="flex items-center gap-1">
            {/* Speech-to-Text Dictation */}
            <button
              type="button"
              aria-label={isListening ? "Stop voice dictation" : "Speak to answer with voice"}
              onClick={() => (isListening ? stopListening() : startListening())}
              className={`flex-shrink-0 p-2 rounded-lg transition-all min-h-[44px] min-w-[44px] flex items-center justify-center ${
                isListening
                  ? "bg-red-500 text-white animate-pulse shadow-md shadow-red-200"
                  : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50"
              }`}
              title={isListening ? "Listening... click to stop" : "Speak to type"}
            >
              <Mic className="h-4 w-4" />
            </button>

            {/* TTS Readout */}
            <button
              type="button"
              aria-label="Listen to this question"
              onClick={handleVoice}
              className="flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>
        </div>
        {isListening && (
          <p className="text-xs font-semibold text-red-500 flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            Listening to your microphone... speak clearly.
          </p>
        )}
        {question.type === "textarea" ? (
          <textarea
            value={String(value || "")}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder ? translate(question.placeholder) : ""}
            rows={3}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-base resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder:text-slate-300 transition-all"
            required={question.required}
          />
        ) : (
          <Input
            value={String(value || "")}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder ? translate(question.placeholder) : ""}
            className="h-14 text-base rounded-xl border-slate-200 focus-visible:ring-emerald-500 px-4 placeholder:text-slate-300"
            required={question.required}
          />
        )}
      </div>
    );
  }

  // ── Select / Radio ───────────────────────────────────────────────────
  if (question.type === "select" || question.type === "radio") {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <Label className="text-base font-semibold text-slate-800 leading-snug">
            {translate(question.question)}
            {question.required && <span className="text-red-400 ml-1">*</span>}
          </Label>
          <button
            type="button"
            aria-label="Listen to this question"
            onClick={handleVoice}
            className="flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(question.options || []).map((opt) => {
            const isSelected = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onChange(opt)}
                className={[
                  "px-4 py-3 rounded-xl border-2 text-sm font-medium text-left transition-all duration-150 min-h-[48px]",
                  isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/40",
                ].join(" ")}
              >
                {translate(opt)}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Multi-select (checkboxes) ────────────────────────────────────────
  if (question.type === "multiselect") {
    const selected = Array.isArray(value) ? (value as string[]) : [];
    const toggle = (opt: string) => {
      if (selected.includes(opt)) {
        onChange(selected.filter((s) => s !== opt));
      } else {
        onChange([...selected, opt]);
      }
    };

    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <Label className="text-base font-semibold text-slate-800 leading-snug">
            {translate(question.question)}
            {question.required && <span className="text-red-400 ml-1">*</span>}
          </Label>
          <button
            type="button"
            aria-label="Listen to this question"
            onClick={handleVoice}
            className="flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(question.options || []).map((opt) => {
            const isChecked = selected.includes(opt);
            return (
              <label
                key={opt}
                className={[
                  "flex items-center gap-3 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all duration-150 min-h-[48px]",
                  isChecked
                    ? "border-emerald-500 bg-emerald-50"
                    : "border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/40",
                ].join(" ")}
              >
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={() => toggle(opt)}
                  className="data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                />
                <span className={`text-sm font-medium ${isChecked ? "text-emerald-700" : "text-slate-600"}`}>
                  {translate(opt)}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Slider ───────────────────────────────────────────────────────────
  if (question.type === "slider") {
    const min = question.min ?? 1;
    const max = question.max ?? 10;

    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <Label className="text-base font-semibold text-slate-800 leading-snug">
            {translate(question.question)}
            {question.required && <span className="text-red-400 ml-1">*</span>}
          </Label>
          <button
            type="button"
            aria-label="Listen to this question"
            onClick={handleVoice}
            className="flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-between w-full text-sm text-slate-500">
            <span>Mild ({min})</span>
            <span className="text-2xl font-bold text-emerald-600">{sliderVal}</span>
            <span>Severe ({max})</span>
          </div>
          <input
            type="range"
            min={min}
            max={max}
            step={1}
            value={sliderVal}
            onChange={(e) => {
              const v = Number(e.target.value);
              setSliderVal(v);
              onChange(v);
            }}
            className="w-full h-3 rounded-full appearance-none cursor-pointer accent-emerald-500 bg-slate-200"
            style={{
              background: `linear-gradient(to right, #10B981 0%, #10B981 ${((sliderVal - min) / (max - min)) * 100}%, #e2e8f0 ${((sliderVal - min) / (max - min)) * 100}%, #e2e8f0 100%)`,
            }}
          />
        </div>
      </div>
    );
  }

  return null;
}
