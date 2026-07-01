import React from "react";

export default function Admin() {
  return (
    <div className="flex h-screen w-full bg-slate-950 font-sans text-slate-200 overflow-hidden">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
              P
            </div>
            <span className="text-xl font-semibold tracking-tight text-white">
              Portfolio OS
            </span>
          </div>
          <div className="mt-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
            Admin Console v1.0
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <div className="bg-indigo-600/10 text-indigo-400 px-4 py-2.5 rounded-lg flex items-center gap-3 border border-indigo-500/20 shadow-sm cursor-pointer">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
            Dashboard
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Projects
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Experience
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Certifications
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Case Studies
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Industries
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Testimonials
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Contact Form
          </div>
          <div className="hover:bg-slate-800 text-slate-400 px-4 py-2.5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer">
            Settings
          </div>
        </nav>
        <div className="p-4 mt-auto">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
              <span className="text-xs font-medium text-slate-300">
                API Gateway Online
              </span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              uptime: 142h 12m
            </div>
          </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col p-8 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 overflow-y-auto">
        <header className="flex justify-between items-end mb-10 shrink-0">
          <div className="space-y-1">
            <h1 className="text-4xl font-light text-white tracking-tight">
              System <span className="font-bold">Overview</span>
            </h1>
            <p className="text-slate-400 text-sm">
              Manage your dynamic portfolio content and backend endpoints.
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="h-10 w-10 rounded-full border-2 border-slate-700 bg-slate-800 flex items-center justify-center font-bold text-indigo-400">
              JD
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-white">John Doe</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                Super Admin
              </div>
            </div>
          </div>
        </header>
        <div className="grid grid-cols-4 gap-6 mb-8 shrink-0">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2">
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              Total Projects
            </div>
            <div className="text-3xl font-bold text-white">12</div>
            <div className="text-xs text-emerald-500">+2 this month</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2">
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              Experience Nodes
            </div>
            <div className="text-3xl font-bold text-white">4</div>
            <div className="text-xs text-slate-500">Latest: 2024</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2">
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              Form Inquiries
            </div>
            <div className="text-3xl font-bold text-white">28</div>
            <div className="text-xs text-indigo-400 font-medium italic underline">
              Review Inbox
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-2">
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              Rate Limiter Status
            </div>
            <div className="text-3xl font-bold text-white">Active</div>
            <div className="text-xs text-slate-500">0.02% Spam Blocked</div>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-3 gap-8 min-h-0">
          <section className="col-span-2 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <h2 className="text-lg font-bold text-white">
                Projects Module{" "}
                <span className="text-slate-500 font-normal ml-2 text-sm">
                  Latest entries
                </span>
              </h2>
              <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors shadow-lg shadow-indigo-900/20 cursor-pointer">
                + NEW PROJECT
              </button>
            </div>
            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              {[
                { id: 1, title: 'Neural Analytics Dashboard', stack: 'NestJS / MongoDB / React', status: 'Published', statusColor: 'emerald' },
                { id: 2, title: 'CryptoWallet Engine', stack: 'Express / JWT / Mongoose', status: 'Draft', statusColor: 'amber' },
                { id: 3, title: 'IoT Home Bridge', stack: 'TypeScript / Redis / NestJS', status: 'Published', statusColor: 'emerald' },
              ].map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 bg-slate-950/50 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center font-mono text-indigo-400 group-hover:scale-110 transition-transform">
                      #{project.id}
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">
                        {project.title}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">
                        {project.stack}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className={`px-3 py-1 bg-${project.statusColor}-500/10 text-${project.statusColor}-500 rounded-full text-[10px] font-bold uppercase`}>
                      {project.status}
                    </div>
                    <div className="text-slate-400 text-sm">→</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">
              Schema Validation
            </h3>
            <div className="flex-1 space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">About Me Schema</span>
                  <span className="text-indigo-400">Valid</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Project DTO Coverage</span>
                  <span className="text-indigo-400">92%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[92%] shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
                </div>
              </div>
              <div className="mt-auto pt-6 border-t border-slate-800 space-y-4">
                <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/20">
                  <div className="text-indigo-400 text-xs font-bold mb-1 italic">
                    Architecture Note
                  </div>
                  <p className="text-[10px] leading-relaxed text-slate-400">
                    NestJS modules are currently using Mongoose models with
                    class-validator decorators for strict type safety and
                    request validation.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="p-2 bg-slate-950 rounded border border-slate-800">
                    Node: v20.11
                  </div>
                  <div className="p-2 bg-slate-950 rounded border border-slate-800">
                    DB: MongoDB
                  </div>
                  <div className="p-2 bg-slate-950 rounded border border-slate-800">
                    Auth: JWT
                  </div>
                  <div className="p-2 bg-slate-950 rounded border border-slate-800">
                    Nest: 10.3
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
