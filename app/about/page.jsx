"use client";
import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">FrostCouture</Link>
          <Link href="/" className="text-white/80 hover:text-white">Home</Link>
        </div>
      </nav>
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-white mb-8 text-center">About Us</h1>
          <div className="mb-8 rounded-2xl overflow-hidden h-64"><img src="https://images.unsplash.com/photo-1706760336786-a7345e9f3144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwxMHx8bWFrZSUyMGElMjBjb21wbGV0ZSUyMG1hcmtpbmclMjBmb3IlMjBzdHlsZSUyMGNvbHR0ZXMlMjBmb3IlMjB3aW50ZXJ8ZW58MHwwfHx8MTc2NTM1NDQ2Nnww&ixlib=rb-4.1.0&q=80&w=1080" alt="About" className="w-full h-full object-cover" /></div>
          <p className="text-xl text-white/70 mb-12">Curate your style online Color analysis 
Curate your style online Color analysis 

# The True Winter Palette - Everything you need to know by expert London Stylists

true-winter-color-palette
true winter color palette

Table of content

## In this article you will discover:

The True Winter palette,True Winter Makeup, Hair and Jewellery

Common characteristics of a True Winter

The benefits of using the True Winter palette for your wardrobe

The True Winter outfit secrets to looking effortless [...] Using a colour palette will also radically change the way you shop, as you will begin to shop w</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-4xl font-bold text-indigo-500">10M+</div>
              <div className="text-white/70">Users</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-4xl font-bold text-purple-500">99.9%</div>
              <div className="text-white/70">Uptime</div>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
              <div className="text-4xl font-bold text-indigo-500">24/7</div>
              <div className="text-white/70">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
