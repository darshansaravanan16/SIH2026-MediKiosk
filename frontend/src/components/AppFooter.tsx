import { ShieldCheck, Lock } from "lucide-react";
import Link from "next/link";

export default function AppFooter() {
  return (
    <footer className="w-full border-t border-emerald-100 bg-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        {/* Links */}
        <div className="flex items-center gap-4">
          <Link href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</Link>
          <span>·</span>
          <Link href="#" className="hover:text-emerald-600 transition-colors">Consent Information</Link>
          <span>·</span>
          <Link href="#" className="hover:text-emerald-600 transition-colors">Help</Link>
        </div>

        {/* Session security */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-emerald-600 font-medium">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>DPDP Act 2023 Compliant</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Lock className="h-3 w-3" />
            <span>Encrypted Session</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
