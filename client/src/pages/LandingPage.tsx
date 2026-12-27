import React from 'react';
import { Link } from 'react-router';
import { Clock, FileText, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen text-slate-100 flex flex-col items-center justify-center p-6 py-12">
      <div className="max-w-2xl w-full">
        {/* Top Badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-400/25 text-brand-300 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            PPT Round 1 Portal
          </span>
        </div>

        {/* Hero Heading */}
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-brand-300 via-brand-400 to-accent-400 bg-clip-text text-transparent">
            CodeMerge V2.0
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-200 mb-2">
            Submission Portal
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Submit your team&apos;s presentation for CodeMerge V2.0 PPT Round 1.
          </p>
        </div>

        {/* Rules Card */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl p-6 md:p-8 mb-5 shadow-2xl shadow-black/40">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-300 mb-4">
            Submission Rules
          </h3>
          <ul className="space-y-3 text-slate-300 text-sm md:text-base">
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-400 flex-shrink-0" />
              Follow the PPT guidelines shared in the WhatsApp group
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-400 flex-shrink-0" />
              All team details must be entered correctly
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-400 flex-shrink-0" />
              Upload the final version of your presentation
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-400 flex-shrink-0" />
              Only one submission per team is allowed
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-400 flex-shrink-0" />
              Late or incomplete submissions will not be accepted
            </li>
          </ul>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl p-4 flex items-center shadow-lg shadow-black/30">
            <div className="p-3 bg-brand-500/10 border border-brand-400/20 rounded-xl text-brand-300 mr-4">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5">
                Deadline
              </p>
              <p className="text-sm font-semibold text-slate-100">
                06 September 2026 — 09:00 PM IST
              </p>
            </div>
          </div>
          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl p-4 flex items-center shadow-lg shadow-black/30">
            <div className="p-3 bg-accent-500/10 border border-accent-400/20 rounded-xl text-accent-400 mr-4">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5">
                File Info
              </p>
              <p className="text-sm font-semibold text-slate-100">
                PDF, PPTX • Max 10 MB
              </p>
            </div>
          </div>
        </div>

        {/* Public Test Account Details */}
        <div className="bg-gradient-to-br from-brand-950/60 to-slate-900/70 backdrop-blur-md border border-brand-400/30 rounded-2xl p-5 mb-8 shadow-lg shadow-brand-950/40">
          <div className="flex items-center gap-2 text-brand-300 mb-3">
            <ShieldCheck className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">
              Demo / Test Account Details
            </h3>
          </div>
          <p className="text-xs text-slate-400 mb-3">
            Want to try out the submission portal? Use the sample team details below:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl px-3.5 py-2.5">
              <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Team</p>
              <p className="text-slate-100 font-semibold mt-0.5">Test Dummy</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl px-3.5 py-2.5">
              <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Email</p>
              <p className="text-slate-100 font-medium mt-0.5 truncate">test@codemerge.dev</p>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl px-3.5 py-2.5">
              <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Contact</p>
              <p className="text-slate-100 font-medium mt-0.5">9876543210</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/submit"
            className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-400 hover:to-accent-400 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-brand-500/25 hover:shadow-brand-400/35"
          >
            Proceed to Submission
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
          <Link
            to="/admin/login"
            className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-4 bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700/70 text-slate-300 hover:text-white font-semibold rounded-xl transition-colors text-sm"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
}
