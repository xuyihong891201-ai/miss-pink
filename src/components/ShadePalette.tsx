import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, Heart, Share2, Eye, ShieldCheck, ShoppingBag } from "lucide-react";
import { SHADES, Shade } from "../data";

interface ShadePaletteProps {
  activeShadeId: string;
  onSelectShade: (shade: Shade) => void;
  onAddToCart: (shade: Shade) => void;
}

export function ShadePalette({ activeShadeId, onSelectShade, onAddToCart }: ShadePaletteProps) {
  const activeShade = SHADES.find(s => s.id === activeShadeId) || SHADES[0];
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  // Copy mock coupon/share link
  const handleShare = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="palettes" className="relative py-24 px-6 sm:px-8 bg-[#0d090a] border-t border-[#1a1215] overflow-hidden">
      {/* Dynamic ambient backdrop light that matches selected shade color code! */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[160px] opacity-[0.08] pointer-events-none transition-all duration-[800ms]"
        style={{ backgroundColor: activeShade.colorCode }}
      />

      <div className="max-w-6xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Luxury Lip Gloss Visual Presentation & Swatch Closeups (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative group">
              
              {/* Main product mockup layout container */}
              <div className="relative aspect-square sm:aspect-4/3 rounded-3.5xl overflow-hidden shadow-2xl border border-[#2c1c20] bg-neutral-900 transition-all duration-700">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeShade.id}
                    src={activeShade.image}
                    alt={activeShade.name}
                    className="absolute inset-0 w-full h-full object-cover select-none"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {/* Aesthetic Gradient for overlay shadows */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-black/30 to-transparent pointer-events-none" />

                {/* Absolute Labels on Image */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white z-10">
                  <div className="space-y-1">
                    <span className="bg-white/10 backdrop-blur-md text-[#f1abb9] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/10">
                      Glow de Assinatura #{activeShade.id}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-playfair font-bold tracking-tight text-[#f4e8e9]">
                      {activeShade.name}
                    </h3>
                    <p className="text-xs text-[#f1abb9] font-mono italic">{activeShade.frenchName}</p>
                  </div>
                  <div className="shrink-0 mb-1">
                    <span className="text-white/60 text-[10px] block font-mono text-right uppercase">Preço de Salão</span>
                    <span className="text-2xl font-black font-mono text-[#f1abb9]">14.500 Kz</span>
                  </div>
                </div>

                {/* Luxury Glass overlay Badge */}
                <div className="absolute top-6 left-6 bg-neutral-900/90 text-[#f4e8e9] text-[10px] font-bold px-3 py-1.5 rounded-2xl shadow-lg flex items-center gap-1.5 backdrop-blur-md border border-[#2c1c20] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#f1abb9] animate-ping" /> 
                  Premium Gelée Collection
                </div>
              </div>

              {/* Holographic Glowing shadow behind image */}
              <div 
                className="absolute -inset-1 rounded-3.5xl -z-10 blur-xl opacity-15 transition-all duration-[800ms]"
                style={{ backgroundColor: activeShade.colorCode }}
              />
            </div>

            {/* Sub swatches & Texture Closeups */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden aspect-video border border-[#2c1c20] shadow-sm">
                <img
                  src={activeShade.swatchImage}
                  alt="Micro Texture close-up"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/45 flex items-end p-2 justify-between">
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">Zoom Suavidade Labial</span>
                  <Eye className="w-3.5 h-3.5 text-[#f4e8e9]" />
                </div>
              </div>
              
              {/* Luxury Guarantee Cards */}
              <div className="bg-gradient-to-br from-[#24171b] to-[#1a1215] border border-[#3d2429] p-4 rounded-2xl flex flex-col justify-between">
                <span className="text-[10px] text-[#f1abb9] font-mono font-medium block">QUALIDADE ASSEGURADA</span>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-[#f4e8e9] flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#f1abb9]" /> Ingredientes de França
                  </h4>
                  <p className="text-[10px] text-[#c3afb2] leading-tight">Óleo de Rosa de Damasco natural no lugar de silicones pesados, perfeito para peles sensíveis.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Content Details + Shade Interactive Toggles (6 cols) */}
          <div className="lg:col-span-6 space-y-8 lg:pl-4">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-[#f1abb9] bg-[#1a1215] border border-[#2c1c20] uppercase">
                🎨 Alta Costura Francesa · Escolha Livre
              </span>
              <h2 className="text-3xl sm:text-4xl text-[#f4e8e9] font-playfair font-medium tracking-tight leading-tight">
                Encontre o Seu Tom Inspirador<br/>
                Para Brilhar Sob a <span className="font-semibold text-[#f1abb9]">Luz Angolana</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#c3afb2] leading-relaxed">
                Texturas leves e puras que se organizam de imediato numa malha de hidratação contínua e brilho de alta fidelidade.
              </p>
            </div>

            {/* 4 Shades Selection Rows */}
            <div className="space-y-3">
              <span className="text-xs text-neutral-400 block font-semibold mb-2">Toque para selecionar um tom:</span>
              <div className="grid grid-cols-2 gap-3.5">
                {SHADES.map((shade) => {
                  const isSelected = shade.id === activeShadeId;
                  return (
                    <button
                      key={shade.id}
                      type="button"
                      onClick={() => onSelectShade(shade)}
                      className={`relative p-3.5 text-left rounded-2.5xl transition-all duration-300 flex items-center gap-3 border-2 cursor-pointer ${
                        isSelected
                          ? "border-[#f1abb9] bg-[#24171b] shadow-md scale-[1.02]"
                          : "border-[#2c1c20] bg-[#1a1215]/60 hover:border-[#3d2429] text-[#c3afb2]"
                      }`}
                    >
                      {/* Interactive Liquid Dot */}
                      <span 
                        className="w-5 h-5 rounded-full shrink-0 border border-white/10 shadow-inner flex items-center justify-center"
                        style={{ backgroundColor: shade.colorCode }}
                      >
                        {isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                        )}
                      </span>
                      <div className="truncate">
                        <div className="text-xs font-extrabold text-[#f4e8e9] flex items-center gap-1">
                          #{shade.id} {shade.name}
                        </div>
                        <div className="text-[10px] text-neutral-400 font-mono italic truncate">{shade.frenchName}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Shade Detailed Features Display Card */}
            <div className="p-6 rounded-3xl border border-[#2c1c20] bg-[#1a1215] space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#f1abb9]">Personalidade do Tom</span>
                  <div className="text-sm font-black text-[#f4e8e9] mt-1">{activeShade.personality}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400">Rácio de Água</span>
                  <div className="text-xs font-semibold text-[#f4e8e9]">1:1 Equilíbrio Ativo</div>
                </div>
              </div>

              <p className="text-xs text-[#c3afb2] leading-relaxed italic bg-[#0d090a]/80 p-3.5 rounded-2xl border border-[#2c1c20]">
                “ {activeShade.description} ”
              </p>

              {/* GRWM Advice block */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 block font-semibold">Conselhos de Beleza GRWM:</span>
                <p className="text-xs text-[#c3afb2] leading-relaxed bg-[#24171b]/60 p-3.5 rounded-2xl border border-[#3d2429]">
                  ⚡ <strong className="text-[#f4e8e9]">Dica de Estilo:</strong> {activeShade.grwmTips}
                </p>
              </div>
            </div>

            {/* Bottom Actions of Palace Section */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <button
                onClick={() => onAddToCart(activeShade)}
                className="w-full sm:flex-1 py-4 px-6 rounded-2xl bg-[#f1abb9] text-[#0d090a] font-bold text-xs shadow-xl hover:bg-pink-300 cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2 group"
              >
                <ShoppingBag className="w-4 h-4 text-[#0d090a] stroke-2 group-hover:rotate-12 transition-transform" />
                <span>Adicionar à Mala • 14.500 Kz</span>
              </button>

              <button
                onClick={() => {
                  const target = document.getElementById("purchase");
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto py-4 px-6 rounded-2xl bg-[#1a1215] text-[#f4e8e9] border border-[#2c1c20] font-bold text-xs shadow-xl hover:bg-[#24171b] cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-1.5"
              >
                <span>Encomendar Com Caixa de Presente</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Utility heart & share */}
              <div className="flex items-center gap-2 scroll-pt-20">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-3 rounded-2xl border transition-colors cursor-pointer ${
                    isLiked ? "bg-[#3d2429] text-[#f1abb9] border-[#f1abb9]" : "bg-[#1a1215] text-neutral-400 border-[#2c1c20] hover:border-[#f1abb9]/55"
                  }`}
                  title="Guardar Favoritos"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? "fill-[#f1abb9]" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="p-3 bg-[#1a1215] text-neutral-400 border border-[#2c1c20] rounded-2xl hover:border-[#f1abb9]/55 cursor-pointer transition-all relative"
                  title="Partilhar"
                >
                  {copied ? (
                    <span className="absolute -top-7 right-1/2 translate-x-1/2 bg-neutral-900 text-white text-[9px] py-1 px-1.5 rounded whitespace-nowrap">
                      Link copiado!
                    </span>
                  ) : null}
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
