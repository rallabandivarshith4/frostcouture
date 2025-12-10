"use client";
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <style jsx global>{`
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(99,102,241,0.5); } 50% { box-shadow: 0 0 40px rgba(99,102,241,0.8); } }
        @keyframes slideIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-slide-in { animation: slideIn 0.6s ease-out; }
        html { scroll-behavior: smooth; }
      `}</style>
      <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">FrostCouture</div>
          <div className="hidden md:flex gap-6 text-white/80">
            <a href="#home" className="hover:text-indigo-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Home</a>
            <a href="#features" className="hover:text-indigo-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Features</a>
            <a href="#about" className="hover:text-indigo-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">About</a>
            <a href="#testimonials" className="hover:text-indigo-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Testimonials</a>
            <a href="#pricing" className="hover:text-indigo-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Pricing</a>
            <a href="#contact" className="hover:text-indigo-500 hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.8)] transition-all">Contact</a>
          </div>
          <Link href="/login" className="px-6 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:scale-110 hover:shadow-[0_0_30px_rgba(99,102,241,0.8)] transition-all duration-300">Sign In</Link>
        </div>
      </nav>

      <section id="home" className="pt-32 pb-20 px-6 animate-slide-in relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1621948667693-f26261df6d24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw1fHxtYWtlJTIwYSUyMGNvbXBsZXRlJTIwbWFya2luZyUyMGZvciUyMHN0eWxlJTIwY29sdHRlcyUyMGZvciUyMHdpbnRlcnxlbnwwfDB8fHwxNzY1MzU0NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Hero" className="w-full h-full object-cover" /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/90 via-indigo-900/70 to-indigo-900"></div>
        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-block px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/50 text-indigo-500 text-sm font-semibold mb-4 animate-float">🚀 Next Generation Platform</div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white animate-slide-in">FrostCouture</h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto animate-slide-in">Curate your style online Color analysis 
Curate your style online Color analysis 

# The True Winter Palette - Everything you need to know by expert London Stylists

true-winter-color-palette
true win</p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold hover:scale-110 hover:shadow-[0_0_40px_rgba(99,102,241,0.8)] transition-all duration-300">Get Started</button>
            <button className="px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-all duration-300">Watch Demo</button>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">Key Features</h2>
          <p className="text-xl text-white/70 text-center mb-16">Discover what makes us different</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🚀</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-500 transition-colors">Color Focused Winter</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">] The aim of colour analysis is to make your features the main focus of your look, rather than the clothes themselves</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">⚡</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-500 transition-colors">Winter Subgroup Guide</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">] In colour analysis, Winter people are divided into three further subgroups, each characterised by a dominant feature</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🎯</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-500 transition-colors">Unique Features, Still Winter</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">Don?t worry if one of your features differs from the general descriptions, as you may still fit the color season</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">💎</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-500 transition-colors">Embrace Winter Variations</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">Don’t worry if one of your features differs from the general descriptions, as you may still fit the color season</p>
            </div>

            <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-500 hover:scale-105 hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-2xl mb-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">🔥</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-500 transition-colors">Bold Winter Palette</h3>
              <p className="text-white/70 group-hover:text-white/90 transition-colors">The only palette with true white and black in it, it also features the strongest variants of red, green, pink and blue</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">About FrostCouture</h2>
            <p className="text-lg text-white/70">Curate your style online Color analysis 
Curate your style online Color analysis 

# The True Winter Palette - Everything you need to know by expert London Stylists

true-winter-color-palette
true winter color palette

Table of content

## In this article you will discover:

The True Winter palette,True Winter Makeup, Hair and Jewellery

Common characteristics of a True Winter

The benefits of using the True Winter palette for your wardrobe

The True Winter outfit secrets to looking effortless [</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-300">
                <div className="text-3xl font-bold text-indigo-500">99.9%</div>
                <div className="text-white/70">Uptime</div>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300">
                <div className="text-3xl font-bold text-purple-500">10M+</div>
                <div className="text-white/70">Users</div>
              </div>
            </div>
          </div>
          <div className="h-96 rounded-2xl overflow-hidden border border-white/10 animate-float"><img src="https://images.unsplash.com/photo-1621256259566-4d7df990d3fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHwxfHxtYWtlJTIwYSUyMGNvbXBsZXRlJTIwbWFya2luZyUyMGZvciUyMHN0eWxlJTIwY29sdHRlcyUyMGZvciUyMHdpbnRlcnxlbnwwfDB8fHwxNzY1MzU0NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="About" className="w-full h-full object-cover" /></div>
        </div>
      </section>

      <section id="testimonials" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">What Our Clients Say</h2>
          <p className="text-xl text-white/70 text-center mb-16">Trusted by thousands worldwide</p>
          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-500 hover:scale-105">
              <h3 className="text-xl font-bold text-indigo-500 mb-3">Game Changer</h3>
              <div className="flex gap-1 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-white/80 mb-6 italic">"Absolutely game-changing platform! Increased our productivity by 300%."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1733527281272-6c7da772159f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw2fHxtYWtlJTIwYSUyMGNvbXBsZXRlJTIwbWFya2luZyUyMGZvciUyMHN0eWxlJTIwY29sdHRlcyUyMGZvciUyMHdpbnRlcnxlbnwwfDB8fHwxNzY1MzU0NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Sarah Johnson" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold">Sarah Johnson</div>
                  <div className="text-white/60 text-sm">CEO at TechCorp</div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-500 hover:scale-105">
              <h3 className="text-xl font-bold text-indigo-500 mb-3">Exceeded Expectations</h3>
              <div className="flex gap-1 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-white/80 mb-6 italic">"Best investment we made this year. The ROI was immediate."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1585573507759-4526f6b448e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw3fHxtYWtlJTIwYSUyMGNvbXBsZXRlJTIwbWFya2luZyUyMGZvciUyMHN0eWxlJTIwY29sdHRlcyUyMGZvciUyMHdpbnRlcnxlbnwwfDB8fHwxNzY1MzU0NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Michael Chen" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold">Michael Chen</div>
                  <div className="text-white/60 text-sm">Product Manager</div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] transition-all duration-500 hover:scale-105">
              <h3 className="text-xl font-bold text-indigo-500 mb-3">Outstanding Results</h3>
              <div className="flex gap-1 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-white/80 mb-6 italic">"Intuitive, powerful, and exactly what we needed to scale."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1733527277837-69c29a5d2984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw4fHxtYWtlJTIwYSUyMGNvbXBsZXRlJTIwbWFya2luZyUyMGZvciUyMHN0eWxlJTIwY29sdHRlcyUyMGZvciUyMHdpbnRlcnxlbnwwfDB8fHwxNzY1MzU0NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Emily Rodriguez" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="text-white font-bold">Emily Rodriguez</div>
                  <div className="text-white/60 text-sm">Startup Founder</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"><img src="https://images.unsplash.com/photo-1645747908580-1c9fdc4e2fac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw5fHxtYWtlJTIwYSUyMGNvbXBsZXRlJTIwbWFya2luZyUyMGZvciUyMHN0eWxlJTIwY29sdHRlcyUyMGZvciUyMHdpbnRlcnxlbnwwfDB8fHwxNzY1MzU0NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Pricing" className="w-full h-full object-cover" /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900 via-transparent to-indigo-900"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">Simple Pricing</h2>
          <p className="text-xl text-white/70 text-center mb-16">Choose the plan that fits your needs</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] hover:scale-105 transition-all duration-500">
              <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
              <div className="text-4xl font-bold text-white mb-6">$29<span className="text-lg text-white/60">/mo</span></div>
              <ul className="space-y-3 text-white/70 mb-8">
                <li>✓ 10 Projects</li>
                <li>✓ 100GB Storage</li>
                <li>✓ Email Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-indigo-500 hover:border-indigo-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.8)] transition-all">Get Started</button>
            </div>
            <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-2 border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.6)] scale-105 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-bold animate-glow">POPULAR</div>
              <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
              <div className="text-4xl font-bold text-white mb-6">$99<span className="text-lg text-white/60">/mo</span></div>
              <ul className="space-y-3 text-white/70 mb-8">
                <li>✓ Unlimited Projects</li>
                <li>✓ 1TB Storage</li>
                <li>✓ Priority Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:scale-110 hover:shadow-[0_0_30px_rgba(99,102,241,0.9)] transition-all">Get Started</button>
            </div>
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:scale-105 transition-all duration-500">
              <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
              <div className="text-4xl font-bold text-white mb-6">Custom</div>
              <ul className="space-y-3 text-white/70 mb-8">
                <li>✓ Everything in Pro</li>
                <li>✓ Custom Solutions</li>
                <li>✓ Dedicated Support</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-purple-500 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-all">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-white/70 text-center mb-12">We'd love to hear from you</p>
          <form className="space-y-6 p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.4)] transition-all duration-500">
            <input type="text" placeholder="Name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all" />
            <input type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all" />
            <textarea rows={6} placeholder="Message" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 outline-none focus:border-indigo-500 focus:shadow-[0_0_20px_rgba(99,102,241,0.5)] transition-all resize-none"></textarea>
            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold hover:scale-105 hover:shadow-[0_0_40px_rgba(99,102,241,0.8)] transition-all">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="py-12 px-6 bg-slate-900/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-white/60">
          <p>&copy; 2024 FrostCouture. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}