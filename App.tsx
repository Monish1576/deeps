
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, useCallback } from 'react';
import { HeroScene } from './components/QuantumScene';
import { SurfaceCodeDiagram, TransformerDecoderDiagram, PerformanceMetricDiagram } from './components/Diagrams';
import { Timeline } from './components/Timeline';
import { ArrowDown, Menu, X, Target } from 'lucide-react';

const AuthorCard = ({ name, role, delay }: { name: string, role: string, delay: string }) => {
  return (
    <div className="flex flex-col group items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-xs hover:border-nobel-gold/50 opacity-0 animate-fade-in-up" style={{ animationDelay: delay }}>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-nobel-gold mb-4 opacity-60"></div>
      <p className="text-xs text-stone-500 font-bold uppercase tracking-widest text-center leading-relaxed">{role}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        if (!scrolled) setScrolled(true);
      } else {
        if (scrolled) setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const scrollToSection = useCallback((id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      // Fallback for browsers that don't support smooth scroll well
      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, '', `#${id}`);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white font-sans overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#F9F8F4]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div 
            className="flex items-center gap-4 cursor-pointer group" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1 transition-transform group-hover:scale-110">D</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-all duration-300 ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100 translate-x-0'}`}>
              DEEPTHI TALKS
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            {['introduction', 'strategy', 'analytics', 'contact'].map(sec => (
               <a 
                 key={sec} 
                 href={`#${sec}`} 
                 onClick={scrollToSection(sec)} 
                 className="hover:text-nobel-gold transition-colors cursor-pointer uppercase py-1 border-b border-transparent hover:border-nobel-gold/30"
               >
                 {sec === 'introduction' ? 'About' : sec.charAt(0).toUpperCase() + sec.slice(1)}
               </a>
            ))}
          </div>

          <button className="md:hidden text-stone-900 p-2 focus:outline-none" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          {['introduction', 'strategy', 'analytics', 'contact'].map(sec => (
             <a 
               key={sec} 
               href={`#${sec}`} 
               onClick={scrollToSection(sec)} 
               className="hover:text-nobel-gold transition-colors cursor-pointer uppercase"
             >
               {sec === 'introduction' ? 'About' : sec.charAt(0).toUpperCase() + sec.slice(1)}
             </a>
          ))}
      </div>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <HeroScene />
        </div>
        <div className="absolute inset-0 z-1 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.95)_0%,rgba(249,248,244,0.7)_50%,rgba(249,248,244,0.3)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-4 py-1.5 border border-nobel-gold text-nobel-gold text-[10px] tracking-[0.3em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/40 shadow-sm animate-fade-in">
            Portfolio
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium leading-tight md:leading-[0.9] mb-8 text-stone-900 drop-shadow-sm opacity-0 animate-fade-in-up">
            Deepthi Talks <br/><span className="italic font-normal text-stone-600 text-3xl md:text-5xl block mt-4">Digital Strategy & Brand Growth</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Data-driven marketing enthusiast skilled in creating engaging campaigns, analyzing performance metrics, and growing brand presence.
          </p>
          
          <div className="flex justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
             <button 
                onClick={scrollToSection('introduction')} 
                className="group flex flex-col items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-stone-500 hover:text-stone-900 transition-colors uppercase"
             >
                <span>EXPLORE WORK</span>
                <span className="p-3 border border-stone-300 rounded-full group-hover:border-stone-900 transition-all bg-white/50 group-hover:translate-y-1">
                    <ArrowDown size={14} />
                </span>
             </button>
          </div>
        </div>
      </header>

      <main>
        {/* About Section */}
        <section id="introduction" className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4 sticky top-32">
              <div className="inline-block mb-3 text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">Profile</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">The Attention Economy</h2>
              <div className="w-12 h-1 bg-nobel-gold mb-6"></div>
            </div>
            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                <span className="text-6xl float-left mr-4 mt-1 font-serif text-nobel-gold leading-[0.8]">I</span>n a scroll-driven world, attention is earned through relevance, not visibility alone. I focus on crafting content experiences that audiences connect with, interact with, and remember.
              </p>
              <p>
                Through community-led storytelling platforms and high-impact entrepreneurship campaigns under the IIT Bombay E-Cell ecosystem, I’ve learned to translate audience behaviour into meaningful digital engagement. My approach blends creative intuition with structured observation to build brand presence that is consistent, participatory, and growth-oriented.
              </p>
            </div>
          </div>
        </section>

        {/* Strategy Section */}
        <section id="strategy" className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-stone-50 text-stone-600 text-[10px] font-bold tracking-[0.15em] uppercase rounded-full mb-6 border border-stone-200">
                            <Target size={14}/> STRATEGY ENGINE
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">The Marketing Ecosystem</h2>
                        <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
                          <p>
                             Marketing, to me, is a connected journey — where content, communication, and community continuously influence one another.
                          </p>
                          <p>
                              While working on entrepreneurship campaigns and building a participation-driven storytelling platform, I focused on guiding audiences from awareness to active involvement. Each touchpoint — digital promotions, on-ground experiences, and visual narratives — was designed to strengthen recall and encourage interaction.
                          </p>
                        </div>
                    </div>
                    <div className="relative p-2 bg-[#F9F8F4] rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
                        <SurfaceCodeDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* Analytics Section */}
        <section id="analytics" className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-stone-600 blur-[120px] absolute -top-48 -left-48"></div>
                <div className="w-96 h-96 rounded-full bg-nobel-gold blur-[120px] absolute -bottom-48 -right-48"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                     <div className="order-2 lg:order-1">
                        <TransformerDecoderDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 text-nobel-gold text-[10px] font-bold tracking-[0.15em] uppercase rounded-full mb-6 border border-white/10">
                            DATA PIPELINE
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Advanced Optimization</h2>
                        <div className="space-y-6 text-lg text-stone-400 leading-relaxed">
                          <p>
                              Effective strategy is built on continuous refinement. By analysing cross-platform performance and real-time audience interaction, I adapt communication styles, visual formats, and campaign timing for stronger impact.
                          </p>
                          <p>
                              This iterative process ensures that every execution performs better than the previous one — creating a consistent and scalable growth pattern.
                          </p>
                        </div>
                     </div>
                </div>
            </div>
        </section>

        {/* Impact Section */}
        <section className="py-24 bg-[#F9F8F4]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="font-serif text-4xl md:text-5xl mb-8 text-stone-900">Measuring Impact</h2>
                    <div className="text-lg text-stone-600 leading-relaxed text-left max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-sm border border-stone-100">
                        <p className="mb-8 text-center text-xl font-light italic">
                            Impact is measured through participation, interaction, and retention — not impressions alone.
                        </p>
                        <p className="mb-6 font-bold text-stone-900 uppercase tracking-widest text-[10px] border-b border-stone-100 pb-2">Key Outcomes</p>
                        <ul className="space-y-6">
                            {[
                              "Contributing to a National Entrepreneurship Challenge team that secured All-India Rank 61",
                              "Driving high student turnout for entrepreneurship campaigns through targeted promotion",
                              "Converting audience-submitted stories into highly shareable short-form video content",
                              "Strengthening event visibility through structured communication and live anchoring"
                            ].map((text, i) => (
                              <li key={i} className="flex gap-5 items-start group">
                                <span className="text-nobel-gold font-bold mt-1 text-[10px] w-6 transition-transform group-hover:scale-125">0{i+1}</span>
                                <span className="text-sm font-medium text-stone-700">{text}</span>
                              </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="max-w-3xl mx-auto">
                    <PerformanceMetricDiagram />
                </div>
            </div>
        </section>

        {/* Growth Section */}
        <section id="contact" className="py-24 bg-white border-t border-stone-200">
             <div className="container mx-auto px-6 max-w-4xl">
                <div className="flex flex-col items-center text-center">
                    <div className="inline-block mb-3 text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">Growth</div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-8 text-stone-900">Scaling for the Future</h2>
                    <div className="space-y-6 text-lg text-stone-600 leading-relaxed mb-10">
                      <p>Sustainable growth is built by creating platforms people want to be part of. From positioning entrepreneurship initiatives to developing digital storytelling spaces, my focus is on systems that scale through consistency and trust.</p>
                      <p>Deepthi combines audience understanding, structured thinking, and expressive communication to turn ideas into high-impact experiences.</p>
                    </div>
                    
                    <div className="p-8 bg-[#F9F8F4] border border-stone-200 rounded-2xl border-l-8 border-l-nobel-gold shadow-sm w-full">
                        <p className="font-serif italic text-2xl text-stone-800 leading-tight">
                            "I bring ideas to life with clarity, creativity, and purpose — turning every project into an experience people genuinely connect with."
                        </p>
                    </div>
                </div>
             </div>
        </section>

        {/* Expertise Area */}
        <section id="authors" className="py-24 bg-[#F5F4F0] border-t border-stone-200">
           <div className="container mx-auto px-6 text-center">
                <div className="mb-16">
                    <div className="inline-block mb-3 text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">Expertise</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Key Focus Areas</h2>
                    <p className="text-stone-500 font-light">Mastery across the modern digital landscape.</p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
                    <AuthorCard name="Data Awareness" role="Reading audience behaviour to refine content." delay="0.1s" />
                    <AuthorCard name="Content Strategy" role="Designing narratives that drive interaction." delay="0.2s" />
                    <AuthorCard name="Community Growth" role="Building engagement through participatory experiences." delay="0.3s" />
                    <AuthorCard name="Brand Identity" role="Creating visually consistent presence." delay="0.4s" />
                </div>
           </div>
        </section>

        {/* Timeline Section */}
        <section id="timeline" className="py-24 bg-[#F5F4F0] border-t border-stone-200">
           <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <div className="inline-block mb-3 text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">Timeline</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Milestones</h2>
                    <p className="text-stone-500 font-light max-w-2xl mx-auto">A journey through key achievements and professional growth.</p>
                </div>
                <Timeline />
           </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-20 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-16">
            <div className="max-w-sm">
                <div className="text-white font-serif font-bold text-3xl mb-4 flex items-center gap-3">
                  <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white text-lg pb-0.5">D</div>
                  Deepthi Talks
                </div>
                <p className="text-sm leading-relaxed mb-6 font-light">
                  An interdisciplinary approach to digital strategy, combining data-driven insights with creative storytelling.
                </p>
                <div className="flex gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-nobel-gold"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-stone-700"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-stone-700"></div>
                </div>
            </div>
            
            <div className="flex flex-col items-start lg:items-end gap-10 w-full lg:w-auto">
                <div className="flex flex-col lg:flex-row gap-12 text-sm uppercase tracking-[0.2em] font-bold">
                    <a 
                      href="https://www.instagram.com/mee_kadha?igsh=anJkZXo0cTBlNnJ3" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-white hover:text-nobel-gold transition-colors duration-300"
                    >
                      Instagram
                    </a>
                </div>
                
                <div className="space-y-4 w-full lg:w-auto">
                    <div className="flex items-center gap-3 justify-start lg:justify-end">
                      <div className="h-px w-6 bg-stone-700"></div>
                      <p className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-bold">Contact</p>
                    </div>
                    <div className="text-left lg:text-right">
                      <p className="text-lg text-stone-300 font-serif italic">
                        Gmail: <a href="mailto:deeptivindula06@gmail.com" className="text-white hover:text-nobel-gold transition-all duration-300 underline decoration-stone-700 underline-offset-8">deeptivindula06@gmail.com</a>
                      </p>
                    </div>
                </div>
            </div>
        </div>
        <div className="container mx-auto px-6 text-center mt-20 pt-10 border-t border-white/5 text-[9px] uppercase tracking-[0.4em] text-stone-600">
            &copy; 2025 Deepthi Talks • Professional Digital Portfolio • All Rights Reserved
        </div>
      </footer>
    </div>
  );
};

export default App;
