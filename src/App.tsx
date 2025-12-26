import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Sticker, ShoppingBag, Menu, X, Wand2 } from 'lucide-react';

const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const columns = Math.floor(width / 20);
    const drops: number[] = [];
    const colors = ['#FF00FF', '#00FFFF', '#FFFF00', '#FF0099', '#CC00FF', '#00FF00']; // Lisa Frank Neons

    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = '15px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = String.fromCharCode(0x30A0 + Math.random() * 96); // Katakana
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        ctx.fillStyle = color;
        ctx.shadowBlur = 5;
        ctx.shadowColor = color;
        
        ctx.fillText(text, i * 20, drops[i] * 20);

        if (drops[i] * 20 > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40"
    />
  );
};

// Custom Button Component with Glitch/Neon effect
const NeonButton = ({ children, primary = false, onClick, icon: Icon }: { children: React.ReactNode, primary?: boolean, onClick?: () => void, icon?: any }) => (
  <button 
    onClick={onClick}
    className={`
      relative group overflow-hidden px-8 py-4 rounded-lg font-mono font-bold text-lg uppercase tracking-wider transition-all duration-300 transform hover:scale-105 hover:-translate-y-1
      ${primary 
        ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 text-white shadow-[0_0_20px_rgba(255,0,255,0.5)] border-2 border-transparent hover:shadow-[0_0_40px_rgba(255,0,255,0.8)]' 
        : 'bg-black text-cyan-400 border-2 border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)] hover:shadow-[0_0_20px_rgba(0,255,255,0.6)] hover:bg-cyan-900/20'
      }
    `}
  >
    <span className="relative z-10 flex items-center justify-center gap-2">
      {Icon && <Icon size={20} />}
      {children}
    </span>
    {/* Shine effect */}
    <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
  </button>
);

const ProductCard = ({ title, price, emoji, color }: { title: string, price: string, emoji: string, color: string }) => (
  <div className={`
    relative group bg-black/80 border-2 rounded-xl overflow-hidden backdrop-blur-sm transition-all duration-300 hover:scale-105
    ${color === 'pink' ? 'border-pink-500 shadow-[0_0_15px_rgba(255,0,255,0.3)]' : 
      color === 'cyan' ? 'border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.3)]' : 
      'border-yellow-400 shadow-[0_0_15px_rgba(255,255,0,0.3)]'}
  `}>
    <div className="h-48 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
      <span className="text-8xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transform group-hover:rotate-12 transition-transform duration-300">
        {emoji}
      </span>
      <div className="absolute top-2 right-2">
        <span className="bg-black/50 text-white text-xs font-mono px-2 py-1 rounded border border-white/20">
          HOLOGRAPHIC
        </span>
      </div>
    </div>
    <div className="p-4">
      <h3 className="text-xl font-bold text-white mb-1 font-mono">{title}</h3>
      <div className="flex justify-between items-center">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 font-bold text-lg">
          {price}
        </span>
        <button className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
          <ShoppingBag size={18} />
        </button>
      </div>
    </div>
  </div>
);

export default function StickrBitchApp() {
  const [view, setView] = useState<'home' | 'collection' | 'generate'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-hidden">
      {/* Dynamic Background */}
      <MatrixRain />
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div 
            className="text-2xl font-black tracking-tighter text-white cursor-pointer flex items-center gap-2"
            onClick={() => setView('home')}
          >
            stickrbitch
          </div>
          
          <div className="hidden md:flex gap-8 font-mono text-sm uppercase tracking-widest text-cyan-400">
            <button onClick={() => setView('home')} className="hover:text-pink-500 transition-colors">Home</button>
            <button onClick={() => setView('collection')} className="hover:text-pink-500 transition-colors">Shop</button>
            <button onClick={() => setView('generate')} className="hover:text-pink-500 transition-colors">Custom</button>
            <button className="hover:text-pink-500 transition-colors">About Erin</button>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 pt-24 pb-20 container mx-auto px-4">
        
        {view === 'home' && (
          <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8 animate-fadeIn">
            
            {/* Logo Hero */}
            <div className="relative group perspective-1000">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition duration-500 animate-pulse"></div>
              <img 
                src="https://i.imgur.com/4zgxVcr.png" 
                alt="StickrBitch Logo" 
                className="relative w-full max-w-2xl mx-auto transform transition-transform duration-500 hover:scale-105 hover:rotate-1 drop-shadow-2xl"
              />
            </div>

            {/* Subtext 1 - Toned down */}
            <div className="space-y-2">
              <p className="font-mono text-gray-500 text-sm md:text-base tracking-widest italic opacity-60">
                Stickr? I barely know hr!
              </p>
            </div>

            {/* Subtext 2 (Prominent) */}
            <div className="max-w-3xl mx-auto py-4">
              <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]">
                  Tasteful stickrs
                </span>
                <span className="flex items-center justify-center gap-3 mt-2">
                   by Erin <Sparkles className="text-yellow-400 animate-spin-slow" size={40} />
                </span>
              </h1>
            </div>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-6 mt-8 w-full md:w-auto">
              <NeonButton primary onClick={() => setView('collection')} icon={Sticker}>
                View collection
              </NeonButton>
              <NeonButton onClick={() => setView('generate')} icon={Wand2}>
                Generate my own stickr
              </NeonButton>
            </div>

          </div>
        )}

        {view === 'collection' && (
          <div className="animate-fadeIn space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                THE COLLECTION
              </h2>
              <p className="font-mono text-pink-400">Limited drops from the cyber-void.</p>
              <button onClick={() => setView('home')} className="text-sm underline text-gray-400 hover:text-white">← Back</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <ProductCard title="Glitch Kitty" price="$4.20" emoji="🐱" color="pink" />
              <ProductCard title="Alien Superstar" price="$5.00" emoji="👽" color="cyan" />
              <ProductCard title="Retro Floppy" price="$3.50" emoji="💾" color="yellow" />
              <ProductCard title="Cyber Heart" price="$4.00" emoji="💖" color="pink" />
              <ProductCard title="Toxic Slime" price="$3.00" emoji="🧪" color="cyan" />
              <ProductCard title="Unicorn 3000" price="$6.66" emoji="🦄" color="pink" />
            </div>
          </div>
        )}

        {view === 'generate' && (
          <div className="animate-fadeIn max-w-4xl mx-auto text-center space-y-8">
            <div className="bg-black/80 border border-pink-500 p-8 rounded-2xl shadow-[0_0_50px_rgba(255,0,255,0.2)]">
              <Wand2 className="mx-auto text-cyan-400 mb-4" size={48} />
              <h2 className="text-4xl font-black text-white mb-4">STICKR GENERATOR V1.0</h2>
              <p className="font-mono text-gray-300 mb-8">
                Upload your vibe. We matrix-ify it. Then we print it.
              </p>
              
              <div className="aspect-video bg-gray-900 rounded-xl border-2 border-dashed border-gray-700 flex items-center justify-center mb-8 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
                 <div className="text-center z-10">
                   <p className="text-2xl font-bold text-gray-500 group-hover:text-pink-500 transition-colors cursor-pointer">
                     DRAG & DROP IMAGE HERE
                   </p>
                   <p className="text-sm font-mono text-gray-600 mt-2">or click to browse local drive</p>
                 </div>
              </div>

              <div className="flex justify-center gap-4">
                 <NeonButton primary>INITIATE UPLOAD</NeonButton>
                 <button 
                  onClick={() => setView('home')}
                  className="px-8 py-4 rounded-lg font-mono font-bold text-gray-500 hover:text-white transition-colors"
                 >
                   CANCEL
                 </button>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full bg-black/90 backdrop-blur-md border-t border-white/10 py-4 z-40">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-500">
          <p>© 2024 STICKRBITCH. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      <style>{`
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
        .animate-shine {
          animation: shine 1s;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}