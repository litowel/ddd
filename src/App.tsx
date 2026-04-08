import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Home, Building, Map, Globe2, CreditCard, Landmark, Phone, Play, Pause } from 'lucide-react';

// --- Cinematic Ad Component ---
const scenes = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1508062878650-88b52897f298?auto=format&fit=crop&w=1000&q=80", // Aerial sunset
    text: "BUILD YOUR DREAM AFFORDABLE ESTATE ANYWHERE IN THE WORLD",
    position: "top"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80", // Modern villas
    text: "WE DESIGN & DELIVER SMALL, MEDIUM & LARGE SCALE HOUSING PROJECTS",
    position: "middle"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1517737282969-95c52c6f6e52?auto=format&fit=crop&w=1000&q=80", // Community/People
    text: "Powered by International Project Funding Partners",
    position: "highlight"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80", // Interior
    text: "Container Homes | Smart Cities | Affordable Living",
    position: "bottom"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80", // Luxury exterior sunset
    text: "Call or WhatsApp\n+233 244 905505",
    position: "center"
  }
];

function CinematicAd() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length);
    }, 4000); // 4 seconds per scene = 20 seconds total
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="relative w-full max-w-[400px] mx-auto aspect-[9/16] bg-black rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[8px] border-slate-900 ring-1 ring-white/10">
      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 z-30 flex gap-2">
        {scenes.map((_, idx) => (
          <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              className="h-full bg-white"
              initial={{ width: idx < currentScene ? "100%" : "0%" }}
              animate={{ 
                width: idx === currentScene && isPlaying ? "100%" : 
                       idx < currentScene ? "100%" : "0%" 
              }}
              transition={{ 
                duration: idx === currentScene && isPlaying ? 4 : 0, 
                ease: "linear" 
              }}
            />
          </div>
        ))}
      </div>

      {/* Scenes */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Background Image with Slow Zoom */}
          <motion.img
            src={scenes[currentScene].image}
            alt="Scene"
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
            initial={{ scale: 1 }}
            animate={{ scale: 1.15 }}
            transition={{ duration: 6, ease: "linear" }}
          />
          
          {/* Golden Hour / Cinematic Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-orange-900/30 via-black/20 to-black/90 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>

          {/* Text Overlays */}
          <div className="absolute inset-0 flex flex-col p-8 z-20">
            {scenes[currentScene].position === 'top' && (
              <motion.h2 
                initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-12 text-3xl font-serif font-bold text-white leading-tight tracking-wide uppercase text-center"
              >
                {scenes[currentScene].text}
              </motion.h2>
            )}
            
            {scenes[currentScene].position === 'middle' && (
              <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
                className="m-auto text-2xl font-sans font-light text-white leading-relaxed tracking-widest uppercase text-center"
              >
                {scenes[currentScene].text}
              </motion.h2>
            )}

            {scenes[currentScene].position === 'highlight' && (
              <motion.div 
                initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
                className="m-auto bg-amber-500/90 backdrop-blur-md p-6 rounded-2xl border border-amber-400/50 shadow-2xl"
              >
                <h2 className="text-xl font-serif font-bold text-white leading-tight text-center">
                  {scenes[currentScene].text}
                </h2>
              </motion.div>
            )}

            {scenes[currentScene].position === 'bottom' && (
              <motion.h2 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-auto mb-12 text-xl font-sans font-medium text-amber-400 leading-tight tracking-widest uppercase text-center"
              >
                {scenes[currentScene].text}
              </motion.h2>
            )}

            {scenes[currentScene].position === 'center' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
                className="m-auto text-center"
              >
                <div className="w-20 h-20 mx-auto bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(245,158,11,0.5)]">
                  <Phone className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-white leading-tight whitespace-pre-line">
                  {scenes[currentScene].text}
                </h2>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-4 right-4 z-30 flex gap-3">
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/70 transition-colors border border-white/20"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-1" />}
        </button>
      </div>
    </div>
  );
}

// --- Main App ---
export default function App() {
  const [posterError, setPosterError] = useState(false);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900 font-sans selection:bg-amber-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-2xl font-bold tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-500 rounded-sm flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            UpFrica<span className="text-amber-500">.</span>
          </div>
          <a href="#contact" className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-full hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
            Contact Us
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Copy */}
            <div className="relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100/50 text-amber-900 text-sm font-semibold tracking-wide uppercase mb-8 border border-amber-200"
              >
                <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                Global Housing Initiative
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-serif text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6 text-slate-900"
              >
                Affordable <br/>
                <span className="text-amber-600">Smart Housing</span> <br/>
                <span className="text-slate-400 italic font-light text-4xl lg:text-6xl">Anywhere in the World.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed"
              >
                Experience the future of living with our luxury container homes and prefabricated architecture. Sustainable, beautiful, and built to last.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="p-8 rounded-3xl bg-slate-900 text-white shadow-2xl relative overflow-hidden group max-w-md"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
                <h3 className="text-xl font-serif font-semibold mb-3 text-amber-400 uppercase tracking-widest text-sm">Exclusive Offer</h3>
                <p className="text-3xl font-light tracking-tight">
                  👉 Buy <span className="font-bold">2</span> Homes,<br/> Get <span className="font-bold text-amber-400">1 FREE</span>
                </p>
              </motion.div>
            </div>

            {/* Right: Cinematic Ad */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative lg:h-[800px] flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-amber-500/10 blur-3xl rounded-full"></div>
              <CinematicAd />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section 2: Offerings (Prefab/Container Focus) */}
      <section className="py-32 bg-white relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-slate-900">We design and deliver.</h2>
            <p className="text-slate-500 text-xl font-light leading-relaxed">
              From luxury container homes to sprawling prefabricated communities, our smart housing solutions scale to your vision with unprecedented speed and elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Small Affordable Homes", icon: Home, desc: "Compact, efficient, and smart living spaces built from premium repurposed containers.", img: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=1200&q=80" },
              { title: "Family Houses", icon: Building, desc: "Spacious, light-filled prefabricated designs for growing families with modern wood and glass finishes.", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80" },
              { title: "Apartment Buildings", icon: Building2, desc: "Low to medium-rise (3-6 floors) modular structures optimized for rapid deployment and high ROI.", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" },
              { title: "Full Estate Communities", icon: Map, desc: "Master-planned smart cities featuring paved roads, solar street lights, and elegant security gates.", img: "https://images.unsplash.com/photo-1613490900233-141c5560d75d?auto=format&fit=crop&w=1200&q=80" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="group relative rounded-[2rem] overflow-hidden bg-slate-100 aspect-[4/3] md:aspect-[16/10] shadow-xl"
              >
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-6 text-white border border-white/20">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-300 text-lg font-light max-w-md">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Features */}
      <section className="py-32 bg-slate-900 text-white overflow-hidden relative">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {[
              { title: "Global Delivery", icon: Globe2, desc: "We build and deliver prefabricated smart homes anywhere in the world, handling logistics from factory to foundation." },
              { title: "Flexible Payments", icon: CreditCard, desc: "Tailored payment plans designed to make your dream container home or investment a reality without financial stress." },
              { title: "Project Funding Support", icon: Landmark, desc: "Access to international financing options and expert guidance for large-scale estate and smart city projects." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="relative"
              >
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-8">
                  <feature.icon className="w-8 h-8 text-amber-500" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{feature.title}</h3>
                <p className="text-slate-400 text-lg font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Poster & CTA Section */}
      <section id="contact" className="py-32 bg-slate-900 relative overflow-hidden border-t border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: CTA Text */}
            <div className="text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-400 text-sm font-semibold tracking-wide uppercase mb-8 border border-amber-500/20"
              >
                Limited Time Offer
              </motion.div>
              <h2 className="font-serif text-5xl md:text-7xl font-bold mb-8 text-white">Worldwide Shipment Available!</h2>
              <p className="text-2xl text-slate-300 mb-8 font-light leading-relaxed">
                Prices from <strong className="text-amber-400 font-bold text-4xl block mt-2">ONLY $5000</strong>
              </p>
              <ul className="space-y-4 mb-12">
                <li className="flex items-center gap-3 text-slate-300 text-lg">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">✓</div>
                  Buy 2 Container Houses, Get 1 FREE
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-lg">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">✓</div>
                  Flexible Payment Terms & Options
                </li>
                <li className="flex items-center gap-3 text-slate-300 text-lg">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">✓</div>
                  Global Delivery & Logistics Handled
                </li>
              </ul>
              
              <motion.a 
                href="https://wa.me/233244905505"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-10 py-6 rounded-full bg-amber-500 text-slate-900 text-xl font-bold shadow-2xl shadow-amber-500/20 hover:bg-amber-400 transition-all"
              >
                <Phone className="w-6 h-6" />
                Call or WhatsApp +233 244 905 505
              </motion.a>
            </div>

            {/* Right: The Poster Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-[2rem]"></div>
              {!posterError ? (
                <img 
                  src="/promo-poster.jpg" 
                  alt="Buy 2 Get 1 Free Container Houses Promotional Poster" 
                  className="relative w-full h-auto rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-slate-800"
                  onError={() => setPosterError(true)}
                />
              ) : (
                <div className="relative w-full aspect-[2/3] bg-slate-800 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-dashed border-slate-600 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4">
                    <Building2 className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Poster Placeholder</h3>
                  <p className="text-slate-400 text-sm">
                    Upload your image to the <code className="text-amber-400 font-mono">public</code> folder and name it <code className="text-amber-400 font-mono">promo-poster.jpg</code> to see it here.
                  </p>
                </div>
              )}
            </motion.div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 bg-white text-center text-slate-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Building2 className="w-5 h-5 text-amber-500" />
          <span className="font-serif font-bold text-lg text-slate-900">UpFrica.</span>
        </div>
        <p>© {new Date().getFullYear()} UpFrica Global Housing Initiative. All rights reserved.</p>
      </footer>
    </div>
  );
}
