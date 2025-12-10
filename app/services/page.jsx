"use client";
import Link from 'next/link';

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">FrostCouture</Link>
          <Link href="/" className="text-white/80 hover:text-white">Home</Link>
        </div>
      </nav>
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-16 text-center">Our Services</h1>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">📊</div>
              <h3 className="text-2xl font-bold text-white mb-4">Color Focused Winter</h3>
              <p className="text-white/70">] The aim of colour analysis is to make your features the main focus of your look, rather than the c</p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">🔧</div>
              <h3 className="text-2xl font-bold text-white mb-4">Winter Subgroup Guide</h3>
              <p className="text-white/70">] In colour analysis, Winter people are divided into three further subgroups, each characterised by </p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">💻</div>
              <h3 className="text-2xl font-bold text-white mb-4">Unique Features, Still Winter</h3>
              <p className="text-white/70">Don?t worry if one of your features differs from the general descriptions, as you may still fit the </p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">🛡️</div>
              <h3 className="text-2xl font-bold text-white mb-4">Embrace Winter Variations</h3>
              <p className="text-white/70">Don’t worry if one of your features differs from the general descriptions, as you may still fit the </p>
            </div>
<div className="p-8 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition group">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-all">🌐</div>
              <h3 className="text-2xl font-bold text-white mb-4">Bold Winter Palette</h3>
              <p className="text-white/70">The only palette with true white and black in it, it also features the strongest variants of red, gr</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
