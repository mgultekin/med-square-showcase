import React from 'react';
import {
    Brain,
    Files,
    GitBranch,
    Database,
    ShieldCheck,
    Zap,
    ChevronRight,
    Play,
    FileText,
    Search,
    ArrowRight
} from 'lucide-react';

interface LandingPageProps {
    onLogin: () => void;
    onGuest: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin, onGuest }) => {
    return (
        <div className="min-h-screen bg-white font-sans text-[#1d1d1f]">
            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100/50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md">MS</div>
                        <span className="font-semibold text-lg tracking-tight">Med Square</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                        <a href="#features" className="hover:text-black transition-colors">Features</a>
                        <a href="#models" className="hover:text-black transition-colors">Models</a>
                        <a href="#research" className="hover:text-black transition-colors">Research</a>
                        <a href="#security" className="hover:text-black transition-colors">Security</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onGuest}
                            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-full transition-all"
                        >
                            Guest Mode
                        </button>
                        <button
                            onClick={onLogin}
                            className="px-4 py-2 text-sm font-medium bg-black text-white rounded-full hover:bg-gray-900 shadow-sm hover:shadow-md transition-all"
                        >
                            Sign In
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-8 border border-blue-100">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        New: Experimental Gemini 2.0 Flash Integration
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl mx-auto leading-tight">
                        The Operating System for <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Medical AI Research</span>
                    </h1>

                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        Benchmark top models like Med-Flamingo and LLaVA-Med side-by-side.
                        Analyze X-rays, summarize clinical notes, and stay ahead with real-time academic insights.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                        <button
                            onClick={onLogin}
                            className="h-12 px-8 rounded-full bg-black text-white font-medium hover:bg-gray-900 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        >
                            Start Researching <ChevronRight size={16} />
                        </button>
                        <button
                            onClick={onGuest}
                            className="h-12 px-8 rounded-full bg-gray-100 text-gray-900 font-medium hover:bg-gray-200 transition-all flex items-center gap-2"
                        >
                            <Play size={16} className="fill-current" /> Try Demo
                        </button>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative max-w-5xl mx-auto rounded-xl shadow-2xl border border-gray-200/50 bg-white p-2">
                        <img
                            src="/images/dashboard_new.jpg"
                            alt="Med Square Dashboard"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                </div>
            </section>

            {/* Model Ticker */}
            <div id="models" className="py-12 border-y border-gray-100 bg-[#FAFAFA]">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">Supported State-of-the-Art Models</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Gemini 2.0 Flash', 'GPT-4o', 'Hugging Face', 'Med-Flamingo', 'LLaVA-Med', 'BioMedCLIP'].map(model => (
                            <span key={model} className="text-xl font-bold font-mono text-gray-800">{model}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bento Grid Features */}
            <section id="features" className="py-24 max-w-7xl mx-auto px-6">
                <div className="mb-16 max-w-2xl">
                    <h2 className="text-4xl font-bold mb-4 tracking-tight">Everything you need to <br />generate and validate your hypotheses.</h2>
                    <p className="text-gray-500 text-lg">A unified workspace for multimodal medical analysis, designed for speed and privacy.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-6 h-auto md:h-[900px]">
                    {/* Main Feature: Model Catalog */}
                    <div className="md:col-span-2 row-span-2 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col relative overflow-hidden group">
                        <div className="p-8 pb-0 relative z-10">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 text-blue-600">
                                <Brain />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Comprehensive Model Catalog</h3>
                            <p className="text-gray-500 max-w-md">Access and test the industry's best medical models including Gemini 2.0 Flash, MedGemma, and LLaVA-Med. View readiness status and capabilities at a glance.</p>
                        </div>
                        <div className="flex-1 mt-8 w-full bg-white rounded-t-xl shadow-xl mx-auto w-[90%] border-l border-t border-r border-gray-200 overflow-hidden relative translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <img src="/images/models_hd.png" alt="Model Catalog" className="w-full h-full object-cover object-top" />
                        </div>
                    </div>

                    {/* Feature: Projects */}
                    <div className="bg-white rounded-3xl p-8 border border-gray-200 flex flex-col relative overflow-hidden group">
                        <div className="relative z-10 mb-6">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mb-4 text-gray-900">
                                <Files size={20} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Organized Workspaces</h3>
                            <p className="text-gray-500 text-sm">Keep your research structured with dedicated project spaces.</p>
                        </div>
                        <div className="absolute left-6 right-6 -bottom-4 shadow-2xl rounded-lg border border-gray-100 overflow-hidden group-hover:-translate-y-2 transition-transform duration-500">
                            <img src="/images/projects_hd.png" alt="Projects" className="w-full h-auto" />
                        </div>
                    </div>

                    {/* Feature: Security */}
                    <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100 flex flex-col relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 text-blue-600">
                                <ShieldCheck size={20} />
                            </div>
                            <h3 className="text-xl font-bold mb-2 h-max">BYO-Key Privacy</h3>
                            <p className="text-gray-600 text-sm mb-4">Your API keys are stored locally. Zero data retention on our end.</p>
                        </div>
                        <div className="absolute bottom-6 right-6 w-40 h-24 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden opacity-90 rotate-3 hover:rotate-0 transition-transform duration-300">
                            <img src="/images/settings.jpg" alt="Settings" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* New Research Feature Section */}
            <section id="research" className="py-24 bg-black text-white rounded-[3rem] mx-4 mb-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-300 text-xs font-medium mb-6">
                            <Zap size={12} className="text-yellow-400" /> New Feature
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Stay plugged into the <br /> <span className="text-blue-400">Academic Pulse</span>.</h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Don't just use models—understand the research behind them. Med Square now aggregates the latest arXiv and PubMed papers concerning medical AI.
                        </p>

                        <ul className="space-y-4 mb-10">
                            {[
                                'Real-time feeds from major journals',
                                'AI-generated summaries of complex papers',
                                'One-click "Chat with Paper" (Coming Soon)'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                                        <ChevronRight size={14} className="text-blue-400" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button disabled className="px-6 py-3 bg-white/10 text-gray-400 rounded-lg font-medium cursor-not-allowed border border-white/10">
                            Explore Research Hub (Coming Soon)
                        </button>
                    </div>

                    {/* Research Grid Mockup */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-blue-500 blur-[100px] opacity-20"></div>
                        <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-2xl">
                            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
                                <div className="flex items-center gap-2">
                                    <FileText size={18} className="text-blue-400" />
                                    <span className="font-semibold">Latest Papers</span>
                                </div>
                                <Search size={16} className="text-gray-600" />
                            </div>

                            <div className="space-y-4">
                                {[
                                    { title: 'Foundational Models in Pathology', author: 'Nature Medicine • 2h ago', tag: 'Pathology' },
                                    { title: 'Benchmarking LLaVA on USMLE', author: 'arXiv • 5h ago', tag: 'Benchmarks' },
                                    { title: 'Bias in Dermatology Datasets', author: 'Lancet Digital • 1d ago', tag: 'Ethics' },
                                ].map((paper, i) => (
                                    <div key={i} className="bg-gray-800/50 p-4 rounded-xl border border-gray-700/50 hover:bg-gray-800 transition-colors cursor-pointer group">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">{paper.tag}</span>
                                            <ArrowRight size={14} className="text-gray-600 group-hover:text-white transition-colors" />
                                        </div>
                                        <h4 className="font-medium text-sm mb-1">{paper.title}</h4>
                                        <p className="text-xs text-gray-500">{paper.author}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-50 border-t border-gray-200 py-12">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center text-white font-bold text-xs">MS</div>
                            <span className="font-semibold">Med Square</span>
                        </div>
                        <p className="text-sm text-gray-500">Accelerating medical discovery through accessible AI.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-black">Models</a></li>
                            <li><a href="#" className="hover:text-black">Research</a></li>
                            <li><a href="#" className="hover:text-black">Changelog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-black">About</a></li>
                            <li><a href="#" className="hover:text-black">Privacy</a></li>
                            <li><a href="#" className="hover:text-black">Terms</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Stay Updated</h4>
                        <div className="flex gap-2">
                            <input type="email" placeholder="Enter email" className="bg-white border-gray-200 rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-black transition-colors border" />
                            <button className="bg-black text-white rounded-lg px-3 py-2 text-sm">Submit</button>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-200 text-center text-sm text-gray-400">
                    © 2026 Med Square AI. All rights reserved. Research use only.
                </div>
            </footer>
        </div>
    );
};
