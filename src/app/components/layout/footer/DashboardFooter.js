"use client";
import Link from 'next/link';
import { useT } from '@/app/i18n';

export default function DashboardFooter() {
  const tr = useT();
    return (
        <footer className="bg-white border-t border-slate-100 py-6">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        <Link href="/about" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-500 transition-colors">{tr("About Story")}</Link>
                        <Link href="/safety" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-500 transition-colors">{tr("Safety Hub")}</Link>
                        <Link href="/privacy" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-500 transition-colors">{tr("Privacy Policy")}</Link>
                        <Link href="/terms" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-500 transition-colors">{tr("Terms of Service")}</Link>
                        <Link href="/cookies" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-500 transition-colors">{tr("Cookie Settings")}</Link>
                </div>
            </div>
        </footer>
    );
}
