import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Droplets, Heart } from "lucide-react";

// Individual Sparkle Type
interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

// 1. Shimmer/Sparkle system across absolute background
export function SparkleFlow() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    // Generate random spark positions
    const items = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      size: Math.random() * 16 + 8, // 8px to 24px
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 3,
    }));
    setSparkles(items);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {sparkles.map((sp) => (
        <motion.svg
          key={sp.id}
          className="absolute text-[#f1abb9]/40 fill-current"
          style={{
            left: `${sp.x}%`,
            top: `${sp.y}%`,
            width: sp.size,
            height: sp.size,
          }}
          initial={{ opacity: 0, scale: 0.2, rotate: 0 }}
          animate={{
            opacity: [0, 0.7, 0.7, 0],
            scale: [0.3, 1.2, 0.8, 0.3],
            rotate: [0, 90, 180, 270],
            y: [0, -50, -100],
          }}
          transition={{
            duration: sp.duration,
            repeat: Infinity,
            delay: sp.delay,
            ease: "easeInOut",
          }}
          viewBox="0 0 24 24"
        >
          {/* Elegant sparkle path */}
          <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
        </motion.svg>
      ))}

      {/* Gentle floating dust/orbs for luxury atmosphere */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full bg-gradient-to-r from-pink-500/5 to-[#f1abb9]/5 blur-[4px]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 40 + 20}px`,
            height: `${Math.random() * 40 + 20}px`,
          }}
          animate={{
            y: [0, -40, 20, 0],
            x: [0, 20, -20, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: Math.random() * 8 + 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// 2. Interactive Dewdrops
interface WaterDrop {
  id: number;
  label: string;
  description: string;
  detail: string;
  x: number; // grid layout coordinates
  y: number;
  size: number;
  scale: number;
  color: string;
}

export function WaterDropsInteractive() {
  const [drops, setDrops] = useState<WaterDrop[]>([
    {
      id: 1,
      label: "Ácido Hialurónico Triplo",
      description: "Hidratação de Volume Profundo",
      detail: "Micro-moléculas ativadas que penetram instantaneamente na pele, suavizando fissuras labiais e ressecamento para restaurar um volume natural e sedutor.",
      x: 20,
      y: 35,
      size: 110,
      scale: 1,
      color: "from-neutral-900/90 to-rose-950/20",
    },
    {
      id: 2,
      label: "Rosa de Damasco (Bulgária)",
      description: "Aroma Notável & Antioxidante",
      detail: "Essência pura de pétalas de Rosa Búlgara que nutre e regenera intensamente, defendendo os seus lábios de oxidações e agressões externas ao longo do dia.",
      x: 75,
      y: 20,
      size: 125,
      scale: 1,
      color: "from-neutral-900/90 to-pink-950/30",
    },
    {
      id: 3,
      label: "Barreira Microfilm 3S",
      description: "Aceleração de Brilho Sem Esforço",
      detail: "Filtro protetor ultra-leve e elástico de tecnologia francesa. Agiliza a fixação de cor em 95% mais rápido, preservando o brilho espelhado e impedindo transferências.",
      x: 48,
      y: 65,
      size: 140,
      scale: 1,
      color: "from-neutral-900/95 to-rose-950/40",
    },
    {
      id: 4,
      label: "Óleo de Meadowfoam",
      description: "Proteção de Humidade 12h",
      detail: "Um extraordinário lípido natural que substitui óleos minerais sintéticos pesados. Garante maciez respirável e sela os nutrientes labiais de forma intransferível por 12 horas.",
      x: 82,
      y: 70,
      size: 105,
      scale: 1,
      color: "from-neutral-900/80 to-amber-950/20",
    }
  ]);

  const [activeDrop, setActiveDrop] = useState<WaterDrop | null>(null);
  const [poppedIds, setPoppedIds] = useState<number[]>([]);
  const [splashCount, setSplashCount] = useState(1);

  const handlePop = (drop: WaterDrop) => {
    setActiveDrop(drop);
    // Click action adds active item, does a tiny scale up
    setDrops(prev => prev.map(d => d.id === drop.id ? { ...d, scale: 1.15 } : d));
  };

  const handleLeaveDrop = (id: number) => {
    setDrops(prev => prev.map(d => d.id === id ? { ...d, scale: 1 } : d));
  };

  const popFully = (id: number) => {
    if (poppedIds.includes(id)) return;
    setPoppedIds(prev => [...prev, id]);
    setSplashCount(c => c + 1);
    // Re-spawn water drop after 4 seconds
    setTimeout(() => {
      setPoppedIds(prev => prev.filter(pId => pId !== id));
    }, 4500);
  };

  return (
    <div className="relative w-full min-h-[480px] bg-gradient-to-b from-[#1a1215] to-[#0d090a] px-4 py-8 rounded-3xl border border-[#2c1c20] shadow-inner overflow-hidden flex flex-col justify-between">
      
      {/* Crystalline fluid mesh styling behind droplets */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(61,36,41,0.3),transparent_70%)] pointer-events-none" />

      {/* SVG Liquid Filter for glass morphism blur drops */}
      <svg className="hidden">
        <defs>
          <filter id="glass-drops">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className="z-10 max-w-lg mb-4 text-center sm:text-left">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#3d2429] text-[#f1abb9] mb-2 border border-[#3d2429]">
          <Droplets className="w-3.5 h-3.5" /> Laboratório Sensorial de Hidratação
        </span>
        <h3 className="font-playfair text-2xl sm:text-3xl font-medium tracking-tight text-[#f4e8e9]">
          Toque nas gotas e descubra o segredo de <span className="text-[#f1abb9] font-semibold underline decoration-[#f1abb9]/40 decoration-wavy underline-offset-4">12h de Brilho</span>
        </h3>
        <p className="text-sm mt-2 text-[#c3afb2] leading-relaxed">
          Passe o cursor ou clique nas bolhas suspensas! Elas fundem micropartículas seladoras de água; clique nas bolhas para as fazer "eclodir" e libertar agentes de nutrição profunda.
        </p>
      </div>

      <div className="relative flex-1 min-h-[290px] border border-dashed border-[#2c1c20]/60 rounded-2xl bg-black/25 backdrop-blur-[1px] my-4 overflow-hidden">
        <AnimatePresence>
          {drops.map((drop) => {
            const isPopped = poppedIds.includes(drop.id);
            if (isPopped) return null;

            return (
              <motion.div
                key={drop.id}
                id={`water-drop-${drop.id}`}
                className="absolute cursor-pointer select-none group"
                style={{
                  left: `${drop.x}%`,
                  top: `${drop.y}%`,
                  width: drop.size,
                  height: drop.size,
                  transform: "translate(-50%, -50%)"
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: 1,
                  scale: drop.scale,
                  y: [0, -8, 4, -4, 0],
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{
                  scale: { type: "spring", stiffness: 200, damping: 10 },
                  y: {
                    duration: 5 + drop.id,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                onClick={() => handlePop(drop)}
                onMouseEnter={() => handlePop(drop)}
                onMouseLeave={() => handleLeaveDrop(drop.id)}
              >
                {/* Simulated high-end liquid water drop bubble using clean gradient and double border reflection */}
                <div className={`relative w-full h-full rounded-full bg-gradient-to-tr ${drop.color} hover:shadow-2xl border-2 border-white/10 shadow-[inset_0_-8px_16px_rgba(241,171,185,0.05),0_6px_20px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center text-center p-3 transition-shadow duration-300 backdrop-blur-[8px]`}>
                  {/* Outer glassy reflection highlight */}
                  <div className="absolute top-2 left-3 w-1/3 h-1/4 bg-white/20 rounded-full rotate-[-15deg] blur-[1px]" />
                  <div className="absolute bottom-2 right-4 w-1/4 h-1/5 bg-white/10 rounded-full rotate-[-45deg] blur-[2px]" />
                  
                  {/* Labels */}
                  <span className="text-xs font-semibold text-[#f4e8e9] tracking-wide">{drop.label}</span>
                  <span className="text-[10px] text-[#c3afb2] scale-90 whitespace-nowrap mt-0.5">{drop.description}</span>
                  
                  {/* Click to Pop instruction indicator */}
                  <motion.button 
                    onClick={(e) => {
                      e.stopPropagation();
                      popFully(drop.id);
                    }}
                    className="absolute -bottom-2 right-1/2 translate-x-1/2 scale-75 opacity-0 group-hover:opacity-100 z-20 bg-[#f1abb9] text-[#0d090a] rounded-full p-1.5 shadow-md flex items-center justify-center transition-opacity duration-300 hover:bg-pink-300"
                    title="Clique para detonar a bolha de hidratação"
                  >
                    <Sparkles className="w-3 h-3 text-[#0d090a]" />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Dynamic Water splash particle triggers upon popping */}
        <AnimatePresence>
          {poppedIds.map((pId) => (
            <motion.div
              key={`splash-${pId}-${splashCount}`}
              className="absolute pointer-events-none z-30"
              style={{
                left: `${drops.find(d => d.id === pId)?.x || 50}%`,
                top: `${drops.find(d => d.id === pId)?.y || 50}%`,
              }}
              initial={{ opacity: 1, scale: 0.1 }}
              animate={{ opacity: 0, scale: 1.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Perfect ring of splash points */}
              {Array.from({ length: 8 }).map((_, idx) => {
                const angle = (idx * 360) / 8;
                const radians = (angle * Math.PI) / 180;
                const distance = 80;
                const targetX = Math.cos(radians) * distance;
                const targetY = Math.sin(radians) * distance;

                return (
                  <motion.div
                    key={idx}
                    className="absolute w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#f1abb9] to-white border border-white/20 shadow-lg blur-[0.5px]"
                    animate={{
                      x: [0, targetX],
                      y: [0, targetY],
                      opacity: [1, 0]
                    }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut"
                    }}
                  />
                );
              })}
              <div className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-bold text-[#f1abb9] bg-[#1a1215] shadow-xl px-2 py-1 rounded-full border border-[#2c1c20]">
                💦 Película Ativa de Hidratação Ativada!
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Detail Showcase Area */}
      <div className="z-10 w-full min-h-[96px] bg-[#1a1215]/85 backdrop-blur-md border border-[#2c1c20] rounded-2xl p-4 shadow-sm flex items-start gap-3 transition-all duration-500">
        <div className="p-2.5 rounded-xl bg-[#f1abb9] text-[#0d090a] flex items-center justify-center shrink-0 shadow-lg shadow-[#3d2429]">
          <Heart className="w-5 h-5 fill-current animate-pulse text-[#0d090a]" />
        </div>
        <div>
          <h4 className="font-semibold text-[#f4e8e9] text-sm flex items-center gap-2">
            {activeDrop ? `${activeDrop.label} · ${activeDrop.description}` : "Segredo Fitoterápico: Tecnologia de Micro-Partículas Hidratantes"}
            <span className="text-[10px] bg-[#3d2429] text-[#f1abb9] px-1.5 py-0.5 rounded-full font-normal border border-[#3d2429]">
              {activeDrop ? "Interativo" : "Clique nas Gotas"}
            </span>
          </h4>
          <p className="text-xs text-[#c3afb2] mt-1 leading-relaxed">
            {activeDrop 
              ? activeDrop.detail 
              : "Inovação labial premium Miss Pink: Um complexo biocompatível de Ácido Hialurónico e Óleo de Meadowfoam que, ao entrar em contacto com a barreira labial, organiza-se de imediato numa malha protetora invisível, restaurando preenchimento, acabamento espelhado e 12h de vitalidade."}
          </p>
        </div>
      </div>
    </div>
  );
}
