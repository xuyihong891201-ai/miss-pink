import React, { useState, useRef, useEffect } from "react";
import { Sparkles, ArrowLeftRight } from "lucide-react";
import { motion } from "motion/react";

export function CompareSlider() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleStart = () => setIsDragging(true);
  const handleEnd = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleEnd);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleEnd);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging]);

  const triggerPreset = (percent: number) => {
    setSliderPosition(percent);
  };

  return (
    <section className="relative py-16 bg-[#0d090a] border-t border-[#1a1215] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Explanations */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-flex justify-center items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold tracking-widest text-[#f1abb9] bg-[#1a1215] border border-[#2c1c20] uppercase">
            🌟 Impactante Teste de Brilho · Antes / Depois
          </span>
          <h2 className="text-3xl sm:text-4xl text-[#f4e8e9] font-playfair font-medium tracking-tight leading-tight">
            Adeus Lábios Secos <br/>
            Deslize e Revele o <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f1abb9] via-pink-400 to-[#de765d] font-bold">Brilho Cristalino Parisiense</span>
          </h2>
          <p className="text-sm text-[#c3afb2] leading-relaxed">
            Tecnologia botânica de ponta desenvolvida em França: aplicação ultra-fluida que dispensa o uso de hidratante labial de suporte. No momento do toque, o Miss Pink liberta uma rede hídrica de absorção profunda que preenche as linhas e reflete um brilho espelhado tridimensional intocável.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-[#1a1215] p-4 rounded-2xl border border-[#2c1c20] shadow-xs">
              <span className="text-[10px] text-neutral-400 block uppercase tracking-wider font-mono">Antes / Pele Natural</span>
              <span className="text-xl font-bold font-mono text-neutral-500">32%</span>
              <span className="text-xs text-neutral-400 block mt-1">Lábios secos, baços, fissurados e desidratados</span>
            </div>
            <div className="bg-gradient-to-br from-[#24171b] to-[#1a1215] p-4 rounded-2xl border border-[#3d2429] shadow-xs">
              <span className="text-[10px] text-[#f1abb9] block uppercase tracking-wider font-mono">Depois / Miss Pink</span>
              <span className="text-xl font-black font-mono text-[#f1abb9] flex items-center gap-0.5">
                98% <Sparkles className="w-4 h-4 fill-[#f1abb9]/30 stroke-[#f1abb9] animate-pulse" />
              </span>
              <span className="text-xs text-[#f1abb9]/80 block mt-1">Lábios volumosos, reflexão espelhada e linhas ocultadas</span>
            </div>
          </div>

          {/* Quick preset triggers */}
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="text-xs text-neutral-400">Comparação Rápida:</span>
            {[20, 50, 80].map((pos) => (
              <button
                key={pos}
                onClick={() => triggerPreset(pos)}
                className={`px-3 py-1 text-xs rounded-full border transition-all duration-300 cursor-pointer ${
                  sliderPosition === pos
                    ? "bg-[#f1abb9] text-[#0d090a] border-[#f1abb9] font-bold shadow-sm"
                    : "bg-[#161113] text-[#c3afb2] border-[#2c1c20] hover:border-[#f1abb9]/50"
                }`}
              >
                {pos === 20 ? "Lóbulo Natural" : pos === 50 ? "Meio Brilho" : "Brilho Labial Total"}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Interactive Sliding Container */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div
            ref={containerRef}
            className="relative w-full aspect-16/10 rounded-2xl overflow-hidden border border-[#2c1c20] shadow-2xl select-none"
            onTouchStart={handleStart}
            onMouseDown={handleStart}
          >
            {/* 1. After (Gloss/Pink Highlight) Image - Background */}
            <img
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85"
              alt="After Miss Pink"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            
            {/* After Highlight Floating tag */}
            <div className="absolute right-4 top-4 z-10 bg-[#f1abb9] text-[#0d090a] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-widest backdrop-blur-md shadow-lg border border-white/20">
              DEPOIS: Micro-película Refletora (98% Humidade)
            </div>

            {/* 2. Before Image - Swiped Foreground */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80"
                alt="Before Dry Lips"
                className="absolute inset-y-0 left-0 w-full h-full object-cover max-w-none"
                style={{ width: containerRef.current?.getBoundingClientRect().width }}
                referrerPolicy="no-referrer"
              />
              
              {/* Before Highlight Floating tag */}
              <div className="absolute left-4 top-4 z-10 bg-neutral-900/80 text-neutral-300 text-[11px] px-3 py-1 rounded-full uppercase tracking-widest backdrop-blur-md border border-white/10">
                ANTES: Lábios Sequiosos (32% Humidade)
              </div>
            </div>

            {/* 3. Slider Handle Divider */}
            <div
              className="absolute inset-y-0 w-1 bg-gradient-to-b from-rose-400 via-white to-pink-500 cursor-ew-resize flex items-center justify-center z-20 shadow-md"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-10 h-10 rounded-full bg-[#1a1215] text-[#f4e8e9] border-2 border-[#f1abb9] shadow-xl flex items-center justify-center cursor-ew-resize hover:scale-115 transition-transform duration-200">
                <ArrowLeftRight className="w-4 h-4 text-[#f1abb9] animate-pulse" />
              </div>
            </div>
            
            {/* Water beads background effect details */}
            <div className="absolute bottom-4 left-4 right-4 z-10 p-2 text-center bg-black/60 backdrop-blur-sm rounded-lg text-white/90 text-xs">
              👈 Arraste a barra central para os lados para confirmar a transformação instantânea de Miss Pink 👉
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
