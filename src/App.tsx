import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, Menu, X, Sparkles, Droplets, 
  ArrowRight, ShieldCheck, Star, Trash2, 
  Camera, Heart, ChevronRight, Check, Compass, 
  Send, Users, Award, Play, MessageSquare, GlassWater
} from "lucide-react";

import { SHADES, GRWM_STEPS, REVIEWS, Shade, GRWMStep, Review } from "./data";
import { SparkleFlow, WaterDropsInteractive } from "./components/WaterEffects";
import { CompareSlider } from "./components/CompareSlider";
import { ShadePalette } from "./components/ShadePalette";
import { CheckoutGiftBox } from "./components/CheckoutGiftBox";

export default function App() {
  // Global States
  const [activeShade, setActiveShade] = useState<Shade>(SHADES[0]);
  const [cart, setCart] = useState<{ shade: Shade; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeGrwmStep, setActiveGrwmStep] = useState<number>(1);
  const [guestReviews, setGuestReviews] = useState<Review[]>(REVIEWS);
  const [language, setLanguage] = useState<"PT" | "FR">("PT");
  const [currency, setCurrency] = useState<"AOA" | "EUR">("AOA");
  
  // New review form
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewTone, setNewReviewTone] = useState("Pele Quente Dourada");
  const [newReviewShade, setNewReviewShade] = useState("01 Rose De Paresse");
  const [newReviewText, setNewReviewText] = useState("");
  const [hasSubmittedReview, setHasSubmittedReview] = useState(false);

  // Virtual Try-on simulated camera states
  const [virtualShade, setVirtualShade] = useState<Shade>(SHADES[0]);
  const [tryOnMode, setTryOnMode] = useState<"model" | "sketch">("model");

  // Auto-alert live guest viewing counters
  const [liveGuests, setLiveGuests] = useState(128);
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveGuests(g => Math.max(110, g + Math.floor(Math.random() * 9) - 4));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Cart operations
  const handleAddShadeToCart = (shade: Shade) => {
    setCart(prev => {
      const existing = prev.find(item => item.shade.id === shade.id);
      if (existing) {
        return prev.map(item => item.shade.id === shade.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { shade, quantity: 1 }];
    });
    // Micro interaction: automatic bubble open
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (shadeId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.shade.id === shadeId) {
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? { ...item, quantity: nextQty } : null;
      }
      return item;
    }).filter(Boolean) as typeof cart);
  };

  const handleRemoveCartItem = (shadeId: string) => {
    setCart(prev => prev.filter(item => item.shade.id !== shadeId));
  };

  // Pricing math helper
  const exchangeRate = 0.0011; // 14500 Kz = 16 EUR
  const formatPrice = (aoaVal: number) => {
    if (currency === "EUR") {
      return `€${(aoaVal * exchangeRate).toFixed(1)}`;
    }
    return `${aoaVal.toLocaleString()} Kz`;
  };

  const cartTotal = cart.reduce((acc, item) => acc + (14500 * item.quantity), 0);

  // Handle live test review post
  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;

    const added: Review = {
      id: Date.now(),
      name: newReviewName,
      skinTone: newReviewTone,
      rating: 5,
      text: newReviewText,
      shadePicked: newReviewShade,
      verified: true
    };

    setGuestReviews([added, ...guestReviews]);
    setHasSubmittedReview(true);
    setNewReviewName("");
    setNewReviewText("");
    setTimeout(() => setHasSubmittedReview(false), 4000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0d090a] text-[#f4e8e9]">
      {/* Sparkles flowing across background globally */}
      <SparkleFlow />

      {/* 1. Header (Floating Minimalist Navbar) */}
      <nav id="navbar" className="sticky top-0 z-50 bg-[#0d090a]/85 backdrop-blur-xl border-b border-[#2c1c20]/50 px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand / Minimal French vibe */}
          <div className="flex items-center gap-7">
            <a href="#" className="group flex flex-col">
              <span className="font-playfair text-xl sm:text-2xl font-bold tracking-widest text-[#f4e8e9] uppercase flex items-center gap-1">
                Miss <span className="text-[#f1abb9] font-extrabold">Pink</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest font-mono text-neutral-400 mt-[-2px]">
                La Grande Révolution · Paris
              </span>
            </a>

            {/* Live guests ticker (desktop only) */}
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono text-[#f1abb9] bg-[#1a1215] border border-[#2c1c20]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
              <span>{liveGuests} senhoras no site oficial de Angola</span>
            </span>
          </div>

          {/* Quick core anchor links */}
          <div className="hidden lg:flex items-center gap-8 text-xs font-semibold text-[#c3afb2] tracking-wider">
            <a href="#hero" className="hover:text-[#f1abb9] transition-colors uppercase">Brilho Sublime</a>
            <a href="#palettes" className="hover:text-[#f1abb9] transition-colors uppercase">Galeria Cores</a>
            <a href="#try-on" className="hover:text-[#f1abb9] transition-colors uppercase">Espelho Virtual</a>
            <a href="#experience" className="hover:text-[#f1abb9] transition-colors uppercase">Gotas 12h</a>
            <a href="#grwm" className="hover:text-[#f1abb9] transition-colors uppercase">Universo GRWM</a>
            <a href="#purchase" className="text-[#f1abb9] font-bold hover:text-pink-300 transition-colors uppercase flex items-center gap-1">
              <span>Personalizar Coffret VIP</span>
              <Sparkles className="w-3.5 h-3.5 fill-current text-[#f1abb9]" />
            </a>
          </div>

          {/* Right Header Panel: Cart trigger, language, currency toggle */}
          <div className="flex items-center gap-4">
            
            {/* Lang switcher toggle button */}
            <button
              onClick={() => setLanguage(language === "PT" ? "FR" : "PT")}
              className="text-[10px] font-bold px-2 py-1 bg-[#1a1215] border border-[#2c1c20] rounded-lg text-[#f4e8e9] hover:border-[#f1abb9] transition-colors cursor-pointer"
              title="Mudar Idioma"
            >
              {language === "PT" ? "PT (Angola)" : "FR / EN"}
            </button>

            {/* Currency switcher toggle */}
            <button
              onClick={() => setCurrency(currency === "AOA" ? "EUR" : "AOA")}
              className="text-[10px] font-bold px-2.5 py-1 bg-[#1a1215] border border-[#2c1c20] rounded-lg text-[#f4e8e9] hover:border-[#f1abb9] transition-colors font-mono cursor-pointer"
              title="Alternar Moeda"
            >
              {currency === "AOA" ? "Kz (AOA)" : "€ EUR"}
            </button>

            {/* High-end Cart hook with bouncy quantity dot */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 rounded-full bg-[#1a1215] border border-[#2c1c20] hover:border-[#f1abb9] text-[#f4e8e9] transition-all cursor-pointer shadow-md"
              aria-label="打开购物车"
            >
              <ShoppingBag className="w-5 h-5 text-[#f4e8e9]" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1.5 w-5 h-5 bg-[#f1abb9] text-[#0d090a] text-[10px] font-extrabold rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {cart.reduce((s, term) => s + term.quantity, 0)}
                </span>
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* 2. Interactive Shopping Cart Side Drawer Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            
            {/* Dark glass backdrop layout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Sidebar box */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-md h-full bg-[#100b0d] shadow-2xl flex flex-col border-l border-[#2c1c20] z-10 text-[#f4e8e9]"
            >
              {/* Sidebar Header */}
              <div className="p-6 border-b border-[#2c1c20] flex items-center justify-between bg-[#1a1215]">
                <div>
                  <h3 className="font-playfair text-xl font-bold text-[#f4e8e9] flex items-center gap-1.5">
                    <ShoppingBag className="w-5 h-5 text-[#f1abb9]" /> A Minha Mala de Batons
                  </h3>
                  <p className="text-[10px] text-neutral-400 font-mono tracking-widest mt-0.5">
                    MALA VIP SELECIONADA • EXCLUSIVO
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-[#2c1c20] rounded-full text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sidebar Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-[#1a1215] border border-dashed border-[#2c1c20] flex items-center justify-center text-[#f1abb9]">
                      <ShoppingBag className="w-9 h-9 stroke-1 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#f4e8e9]">A sua mala está vazia...</p>
                      <p className="text-xs text-[#c3afb2] max-w-xs leading-relaxed">
                        Ainda não adicionou nenhum tom de Miss Pink. Toque no mostruário de cores para começar e sinta o poder nutritivo imediato!
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        document.getElementById("palettes")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-6 py-2.5 bg-[#f1abb9] text-[#0d090a] rounded-xl text-xs font-bold hover:bg-pink-300 transition-colors"
                    >
                      Escolher o Meu Tom Inicial
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs text-neutral-400 flex items-center gap-1">
                      🚛 Linha de expedição especial ativa para Luanda e províncias.
                    </p>
                    {cart.map((item, idx) => (
                      <motion.div
                        key={`${item.shade.id}-${idx}`}
                        layout
                        className="p-4 rounded-2xl bg-[#140e11] border border-[#2c1c20] flex gap-3 h-auto relative overflow-hidden"
                      >
                        {/* Sample lipstick color swatch circle */}
                        <div 
                          className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center text-white font-mono text-[10px] font-bold shadow-inner relative"
                          style={{ backgroundColor: item.shade.colorCode }}
                        >
                          <div className="absolute top-1 left-1.5 w-3 h-1 bg-white/40 rounded-full" />
                          #{item.shade.id}
                        </div>

                        {/* Product Detail info */}
                        <div className="flex-grow space-y-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-bold text-xs text-[#f4e8e9]">{item.shade.name}</h4>
                              <p className="text-[10px] text-neutral-400 font-mono italic">{item.shade.frenchName}</p>
                            </div>
                            <button
                              onClick={() => handleRemoveCartItem(item.shade.id)}
                              className="text-neutral-400 hover:text-[#f1abb9] transition-colors cursor-pointer"
                              title="移除此唇色"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Controls Row */}
                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 bg-[#0d090a] rounded-lg border border-[#2c1c20]">
                              <button
                                onClick={() => handleUpdateCartQty(item.shade.id, -1)}
                                className="px-2 py-1 text-xs text-[#c3afb2] hover:text-white font-bold cursor-pointer"
                              >
                                -
                              </button>
                              <span className="px-2 text-xs font-mono font-bold text-[#f4e8e9]">{item.quantity}</span>
                              <button
                                onClick={() => handleUpdateCartQty(item.shade.id, 1)}
                                className="px-2 py-1 text-xs text-[#c3afb2] hover:text-white font-bold cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                            <span className="text-xs font-bold font-mono text-[#f4e8e9]">
                              {formatPrice(14500 * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sidebar Footer with Price Calculation */}
              {cart.length > 0 && (
                <div className="p-6 bg-[#1a1215] border-t border-[#2c1c20] space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-neutral-400">
                      <span>Total Parcial (Items Total):</span>
                      <span className="font-mono text-[#f4e8e9]">{formatPrice(cartTotal)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-400">
                      <span>Expedição Premium (S&H):</span>
                      <span className="text-[#f1abb9] font-bold">0 Kz (Cortesia Especial)</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold pt-1.5 border-t border-[#2c1c20] text-[#f4e8e9]">
                      <span>Total da Mala:</span>
                      <span className="text-lg font-mono text-[#f1abb9]">{formatPrice(cartTotal)}</span>
                    </div>
                  </div>

                  {/* Move to box customizer button */}
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      document.getElementById("purchase")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-3 bg-[#f1abb9] text-[#0d090a] font-extrabold text-xs rounded-xl shadow-lg hover:bg-pink-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                  >
                    <span>Personalizar o Meu Estojo VIP</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[9px] text-[#c3afb2] text-center uppercase tracking-widest leading-relaxed">
                    🌟 Fórmula de Prestígio Francesa • Brilho Real sem Sensação Pegajosa
                  </p>
                </div>
              )}

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* 3. Hero Section ("La Rosée de Paris" Gloss Showdown) */}
      <section id="hero" className="relative pt-8 pb-20 px-6 sm:px-8 lg:px-12 flex items-center overflow-hidden">
        
        {/* Extreme luxury color mesh gradient backdrop */}
        <div className="absolute top-10 right-20 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#3d2429]/30 via-[#1a1215]/40 to-[#0e0a0b]/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] rounded-full bg-[#130d0f]/20 blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Column (6 cols): Highly elegant brand copy focusing on "快速成妆、水润亮泽" */}
          <div className="lg:col-span-6 space-y-8 select-none">
            
            {/* Minimal French tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest text-[#f1abb9] bg-[#1a1215] border border-[#2c1c20] shadow-md uppercase">
              <Sparkles className="w-3 h-3 text-[#f1abb9] animate-spin" strokeWidth={1.5} />
              <span>ROUGE À LÈVRES HYDRATANT</span>
            </div>

            <div className="space-y-4">
              <div className="font-playfair text-xs italic tracking-widest text-neutral-400 uppercase">
                MISS PINK · COLLECTION EXCLUSIVE
              </div>
              <h1 className="text-4.5xl sm:text-6xl font-playfair font-medium tracking-tight text-[#f4e8e9] leading-none">
                Elegância <span className="text-[#f1abb9] font-serif italic">Simples</span><br/>
                <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-[#f1abb9] via-pink-400 to-[#de765d]">Lábios de Geléia</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-[#c3afb2] tracking-wide">
                Fixação Rápida · Brilho Incrível
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-lg">
                Desenvolvido para mulheres que apreciam a elegância minimalista de alta costura. O Lip Glaze Miss Pink espalha instantaneamente nos lábios uma cobertura 3D brilhante, tipo geléia. Com tecnologia inovadora de microfilmagem 3S, sela o óleo puro de Rosa de Damasco e o ácido hialurónico nas dobras labiais sob o sol brilhante de Angola, sem transferências.
              </p>
            </div>

            {/* Micro aesthetic attributes strip */}
            <div className="grid grid-cols-3 gap-3 border-t border-dashed border-[#2c1c20] pt-6">
              <div>
                <span className="block text-2xl font-extrabold font-mono text-[#f1abb9]">3S</span>
                <span className="text-[10px] text-[#c3afb2] block tracking-wide">Película Ativa Rápida</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold font-mono text-[#de765d]">12H</span>
                <span className="text-[10px] text-[#c3afb2] block tracking-wide">Lábios Hidratados</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-[#f4e8e9] flex items-center gap-0.5">
                  100%
                </span>
                <span className="text-[10px] text-[#c3afb2] block tracking-wide">Essência Rosa Búlgara</span>
              </div>
            </div>

            {/* CTA Interaction Row */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href="#palettes" 
                className="w-full sm:w-auto text-center px-8 py-4 bg-[#f1abb9] text-[#0d090a] font-bold text-xs rounded-2xl shadow-xl hover:bg-pink-350 transition-all cursor-pointer flex items-center justify-center gap-2 font-semibold"
              >
                <span>Explorar Tons Estelares</span>
                <ArrowRight className="w-4 h-4 text-[#0d090a]" />
              </a>

              <a 
                href="#try-on" 
                className="w-full sm:w-auto text-center px-8 py-4 bg-[#161113] border border-[#2c1c20] text-[#f4e8e9] font-bold text-xs rounded-2xl shadow-sm hover:border-[#f1abb9] hover:bg-[#1a1215] transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Camera className="w-4 h-4 text-[#f1abb9]" strokeWidth={1.8} />
                <span>Espelho Virtual VIP</span>
              </a>
            </div>

            {/* Bullet attributes labels */}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 text-[11px] text-neutral-400">
              <span className="flex items-center gap-1">✨ Sem sensação pegajosa</span>
              <span className="flex items-center gap-1">🌸 Pele sensível ok</span>
              <span className="flex items-center gap-1">🚀 Encomendas com Expedição VIP</span>
            </div>

          </div>

          {/* Hero Right Column (6 cols): Majestic Showcase of Selected Lipstick bottle & Water ripple graphics */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              
              {/* Back glowing aura */}
              <div 
                className="absolute inset-0 rounded-full blur-[90px] opacity-20 transition-colors duration-[1000ms]"
                style={{ backgroundColor: activeShade.colorCode }}
              />

              {/* Dynamic spinning glass tray with light leaks */}
              <div className="absolute inset-0 border border-[#2c1c20] rounded-full animate-spin-slow opacity-60 pointer-events-none bg-gradient-to-tr from-white/5 to-rose-950/10" />

              {/* Dynamic Crystalline Water droplets layered below bottle */}
              <div className="absolute top-10 left-10 w-6 h-6 rounded-full bg-[#1a1215]/70 border border-[#2c1c20] shadow-md backdrop-blur-[2px] animate-bounce" />
              <div className="absolute bottom-12 right-12 w-8 h-8 rounded-full bg-gradient-to-tr from-[#3d2429]/80 to-[#1a1215]/90 border border-[#2c1c20] shadow-lg blur-[0.5px] animate-pulse" />

              {/* Lipstick Glaze Showcase Card */}
              <motion.div 
                className="z-10 w-72 sm:w-85 p-6 rounded-3xl bg-[#1a1215]/85 border border-[#2c1c20] shadow-2xl backdrop-blur-md relative"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                
                {/* Micro gold crown stamp */}
                <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 text-xs">
                  ★
                </div>

                {/* Simulated glossy photo wrapper */}
                <div className="rounded-2xl overflow-hidden aspect-4/5 shadow-inner border border-[#2c1c20] relative">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={activeShade.id}
                      src={activeShade.image} 
                      alt="Miss Pink Lip Glaze" 
                      className="w-full h-full object-cover select-none"
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 1.1, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>

                  {/* Shimmer liquid visual overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-transparent to-transparent p-4 text-white">
                    <div className="text-[10px] uppercase font-mono tracking-widest text-[#f1abb9]">Active Shade</div>
                    <div className="text-base font-bold tracking-tight text-[#f4e8e9]">{activeShade.name}</div>
                    <div className="text-[9px] text-neutral-300 italic">{activeShade.frenchName}</div>
                  </div>
                </div>

                {/* Short benefit tagline below photo */}
                <div className="mt-4 flex justify-between items-center bg-[#0d090a]/80 p-2.5 rounded-xl border border-[#2c1c20]">
                  <span className="text-[10px] text-neutral-400 font-medium">Película 3S, brilho leve sem colar</span>
                  <button 
                    onClick={() => handleAddShadeToCart(activeShade)}
                    className="bg-[#f1abb9] text-[#0d090a] text-[10px] font-extrabold px-3 py-1.5 rounded-lg shadow hover:bg-pink-300 transition-colors cursor-pointer border-none"
                  >
                    Luxo Vip • 14.500 Kz
                  </button>
                </div>

              </motion.div>

              {/* Floating ingredient labels pointing to bottle */}
              <div className="absolute right-[-20px] top-[14%] bg-[#1a1215]/95 text-[#f4e8e9] text-[10px] font-extrabold p-2 rounded-xl shadow-lg border border-[#2c1c20] backdrop-blur-sm z-20">
                💧 Triplo Ácido Hialurónico (Hidratação 3D)
              </div>
              <div className="absolute left-[-20px] bottom-[20%] bg-[#1a1215]/95 text-[#f4e8e9] text-[10px] font-extrabold p-2 rounded-xl shadow-lg border border-[#2c1c20] backdrop-blur-sm z-20">
                🌹 Rosa de Damasco Rara (Suavização de Rugas)
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Luxury Aesthetic Badges Strip */}
      <section className="bg-[#140e11] py-10 px-6 sm:px-8 border-y border-[#2c1c20] text-white relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-4 max-w-sm">
            <div className="w-12 h-12 rounded-full bg-[#3d2429]/50 flex items-center justify-center text-[#f1abb9] border border-[#2c1c20]/50 shrink-0">
              <Award className="w-6 h-6 stroke-1.5" />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-tight text-neutral-100">Prémio de Estética em Paris</h4>
              <p className="text-[11px] text-neutral-400 mt-0.5">Engloba óleos essenciais nobres prensados a frio para proteger com total pureza sob o sol de Angola.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 max-w-sm">
            <div className="w-12 h-12 rounded-full bg-[#1a1215] flex items-center justify-center text-amber-400 border border-[#2c1c20] shrink-0">
              <Compass className="w-6 h-6 stroke-1.5" />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-tight text-neutral-100">Película Avançada 3S</h4>
              <p className="text-[11px] text-neutral-400 mt-0.5">Retenção de hidratação ultra ligeira e sem peso. Toque de seda não aderente e respirável.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 max-w-sm">
            <div className="w-12 h-12 rounded-full bg-[#3d2429]/50 flex items-center justify-center text-pink-300 border border-[#2c1c20]/50 shrink-0">
              <Users className="w-6 h-6 stroke-1.5" />
            </div>
            <div>
              <h4 className="font-bold text-sm tracking-tight text-neutral-100">99.2% Satisfação de Brilho</h4>
              <p className="text-[11px] text-neutral-400 mt-0.5">Avaliado como o tom perfeito de rosa e gloss de alta costura para todos os subtons de pele.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. Palette Component Area */}
      <ShadePalette 
        activeShadeId={activeShade.id} 
        onSelectShade={(shade) => {
          setActiveShade(shade);
          setVirtualShade(shade);
        }} 
        onAddToCart={handleAddShadeToCart}
      />

      {/* 6. Simulated Virtual Try-On Cameo Room ("虚拟试镜微镜") */}
      <section id="try-on" className="relative py-20 px-6 sm:px-8 bg-[#0d090a] border-t border-[#1a1215] text-white overflow-hidden">
        
        {/* Abstract camera aperture ring graphic in background */}
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full border border-[#2c1c20] pointer-events-none select-none z-0 opacity-40" />
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column (5 cols): Controls */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#f1abb9] bg-[#1a1215] border border-[#2c1c20] uppercase">
              <Camera className="w-3.5 h-3.5 text-[#f1abb9] animate-pulse" /> Espelho Virtual VIP
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-playfair font-medium tracking-tight leading-tight">
              Experimente Já <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f1abb9] via-pink-400 to-amber-300">Simulação de Cores</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Traga o brilho das passarelas francesas aos seus lábios. Selecione o tom que melhor se adapta à sua beleza e veja as tonalidades mudarem em tempo real. Pode refratar a luz com os modos de iluminação avançados.
            </p>

            {/* Simulated Live Shade Swapper */}
            <div className="space-y-3 pt-3">
              <span className="text-xs text-neutral-400 font-bold block">1. Alterar Tom de Batom:</span>
              <div className="grid grid-cols-2 gap-2">
                {SHADES.map((sh) => {
                  const isChecked = virtualShade.id === sh.id;
                  return (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setVirtualShade(sh)}
                      className={`px-3 py-2 text-xs rounded-xl flex items-center gap-2 border text-left transition-all duration-300 cursor-pointer ${
                        isChecked
                          ? "border-[#f1abb9] bg-[#3d2429]/60 text-white"
                          : "border-[#2c1c20] bg-[#140e11] hover:bg-[#1a1215] text-[#c3afb2]"
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full shrink-0 shadow-inner" style={{ backgroundColor: sh.colorCode }} />
                      <div className="truncate">
                        <div className="font-bold text-[11px]">#{sh.id} {sh.name}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Layout simulation mode toggle */}
            <div className="space-y-2 pt-1">
              <span className="text-xs text-neutral-400 font-bold block">2. Modo de Iluminação:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTryOnMode("model")}
                  className={`flex-1 py-2 text-xs rounded-lg border font-semibold transition-all cursor-pointer ${
                    tryOnMode === "model" ? "bg-[#f1abb9] text-[#0d090a] border-[#f1abb9]" : "bg-[#1a1215] text-[#c3afb2] border-[#2c1c20] hover:text-white hover:bg-[#24171b]"
                  }`}
                >
                  Brancura de Alta Passarela (Model)
                </button>
                <button
                  type="button"
                  onClick={() => setTryOnMode("sketch")}
                  className={`flex-1 py-2 text-xs rounded-lg border font-semibold transition-all cursor-pointer ${
                    tryOnMode === "sketch" ? "bg-[#f1abb9] text-[#0d090a] border-[#f1abb9]" : "bg-[#1a1215] text-[#c3afb2] border-[#2c1c20] hover:text-white hover:bg-[#24171b]"
                  }`}
                >
                  Esboço de Arte Minimalista (Art)
                </button>
              </div>
            </div>

            {/* Live active shade details indicator */}
            <div className="p-4 bg-[#140e11] border border-[#2c1c20] rounded-2xl">
              <div className="flex items-center gap-1.5 text-xs text-[#f1abb9] font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#f1abb9]" />
                <span>Estado de Refração de Brilho:</span>
              </div>
              <p className="text-[11px] text-neutral-400 mt-1 italic">
                “ Escolheu 【{virtualShade.name}】. Utilizando filme selado 3D microcristalino, realçará um estilo elegante com atmosfera 【{virtualShade.personality}】.”
              </p>
            </div>
            
            {/* CTA directly matching simulation */}
            <button
              onClick={() => handleAddShadeToCart(virtualShade)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-500 hover:from-rose-500 hover:to-pink-400 text-white font-extrabold text-xs shadow-md cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2 border-none"
            >
              <span>Reservar Este Tom • 14.500 Kz</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

          </div>

          {/* Right Column (7 cols): Camera Viewport Mockup */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Camera Viewport frame */}
            <div className="relative w-full max-w-lg aspect-16/11 rounded-3xl overflow-hidden border-4 border-[#2c1c20] bg-neutral-950 shadow-2xl flex flex-col justify-between">
              
              {/* Camera header overlays */}
              <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-black/85 to-transparent p-4 flex justify-between items-center z-10 text-[10px] uppercase font-mono tracking-widest text-[#f1abb9]">
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="w-2 h-2 rounded-full bg-red-650 animate-ping inline-block" />
                  LIVE SHADE TRIAL OVERLAY
                </span>
                <span>ISO 128 / APERTURE F1.8</span>
              </div>

              {/* 1. Model display background */}
              {tryOnMode === "model" ? (
                <div className="absolute inset-0 w-full h-full">
                  {/* Chic model image close up */}
                  <img
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85"
                    alt="Try-on Model"
                    className="w-full h-full object-cover grayscale brightness-75 saturate-[0.6] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Translucent colored liquid overlay representing LIP COLOR specifically */}
                  <div 
                    className="absolute bottom-[35%] left-[45%] w-18 h-7 rounded-full blur-[2.5px] opacity-75 mix-blend-color transition-colors duration-500" 
                    style={{ backgroundColor: virtualShade.colorCode }}
                  />
                  {/* Subtle shine gloss highlight */}
                  <div className="absolute bottom-[36%] left-[48%] w-8 h-1 rounded-full bg-white/70 opacity-80 blur-[0.5px]" />
                </div>
              ) : (
                // 2. Artistic minimalist sketch background representation
                <div className="absolute inset-0 w-full h-full bg-[#0e0a0b] flex flex-col items-center justify-center p-8">
                  {/* Artistic SVG Face line schematic */}
                  <svg className="w-48 h-48 text-[#2c1c20] stroke-current animate-pulse-slow transition-all duration-500" fill="none" viewBox="0 0 100 100" strokeWidth="1">
                    <path d="M50,15 A15,15 0 0,0 35,30 A15,15 0 0,0 50,45 A15,15 0 0,0 65,30 Z" />
                    {/* Jaw/cheeks schematic */}
                    <path d="M20,30 L25,75 L50,90 L75,75 L80,30" />
                    {/* Lips shape highlighting customizable colors inside simulation */}
                    <motion.path 
                      d="M32,60 Q43,55 50,57 Q57,55 68,60 Q50,69 32,60" 
                      fill={virtualShade.colorCode}
                      className="transition-colors duration-500 opacity-80"
                    />
                    <motion.path 
                      d="M32,60 Q50,69 68,60 Q50,72 32,60" 
                      fill={virtualShade.colorCode}
                      className="transition-colors duration-500 opacity-90"
                    />
                    {/* High gloss spots inside illustration */}
                    <path d="M42,61 Q50,63 58,61" stroke="#ffffff" strokeWidth="1.5" />
                  </svg>
                  
                  <span className="text-[10px] text-neutral-500 font-mono text-center tracking-widest mt-4">
                    MATTE SURFACE SCHEMATIC COLOR PROFILE
                  </span>
                </div>
              )}

              {/* Water Gloss shimmer filter overlays */}
              <div className="absolute inset-0 pointer-events-none border border-rose-500/10 shadow-[inset_0_0_80px_rgba(244,143,177,0.1)] z-10" />

              {/* Camera footer overlay labels */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-4 flex justify-between items-end z-10">
                <div>
                  <div className="text-[9px] text-neutral-500">Tom de Batom em Teste:</div>
                  <div className="text-sm font-semibold flex items-center gap-1 text-[#f4e8e9]">
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: virtualShade.colorCode }} />
                    #{virtualShade.id} {virtualShade.name}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] bg-[#3d2429] text-[#f1abb9] font-bold border border-[#f1abb9]/35 px-2 py-0.5 rounded">
                    Brilho Ativo Ativado
                  </span>
                </div>
              </div>

            </div>

            <p className="text-xs text-neutral-500 max-w-lg text-center mt-3 leading-relaxed font-mono">
              ★ Notas de simulação: Esta sala virtual simula em macro o filme brilhante e a refração com alto luxo.
            </p>
          </div>

        </div>
      </section>

      {/* 7. Moisture Compare Slider Section */}
      <CompareSlider />

      {/* 8. GRWM (Get Ready With Me Timeline Module) */}
      <section id="grwm" className="relative py-24 px-6 sm:px-8 bg-[#0d090a] overflow-hidden border-t border-[#1a1215]">
        <div className="max-w-6xl mx-auto z-10 relative">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#f1abb9] bg-[#1a1215] border border-[#2c1c20] uppercase">
              ☕ GRWM · Estilo de Vida Luxuoso
            </span>
            <h2 className="text-3.5xl sm:text-5xl font-playfair font-medium tracking-tight text-[#f4e8e9] mt-4 leading-tight">
              Sol da Manhã, Gala e <span className="font-semibold text-[#f1abb9] italic">o Meu Tom de Paris</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c3afb2] mt-3 leading-relaxed">
              Siga os passos da elegância europeia e descubra como o Lip Glaze Miss Pink responde a cada momento especial do dia com reflexos cristalinos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Timeline Left: Steps picker (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {GRWM_STEPS.map((step) => {
                const isActive = step.id === activeGrwmStep;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveGrwmStep(step.id)}
                    className={`p-5 rounded-2.5xl border-2 transition-all duration-300 cursor-pointer text-left relative overflow-hidden ${
                      isActive
                        ? "border-[#f1abb9] bg-[#24171b] shadow-xl scale-[1.02]"
                        : "border-[#2c1c20] bg-[#140e11] hover:border-[#3d2429]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black font-mono text-[#f1abb9] bg-[#3d2429] px-2 py-0.5 rounded-md">
                        {step.time}
                      </span>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#de765d] italic">
                        {step.frenchTitle}
                      </span>
                    </div>

                    <h3 className="font-bold text-[#f4e8e9] text-sm mt-2">{step.activity}</h3>
                    <p className="text-xs text-[#c3afb2] mt-1.5 leading-relaxed truncate">
                      {step.description}
                    </p>

                    {isActive && (
                      <div className="absolute right-3 bottom-3 text-[#f1abb9]">
                        <ArrowRight className="w-4 h-4 animate-bounce" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Timeline Right: Exquisite lifestyle visual and matching tip (7 cols) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {GRWM_STEPS.map((step) => {
                  if (step.id !== activeGrwmStep) return null;
                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="space-y-6"
                    >
                      <div className="relative aspect-16/10 rounded-3.5xl overflow-hidden shadow-2xl border border-[#2c1c20]">
                        <img
                          src={step.image}
                          alt={step.activity}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {/* Elegant overlay card blur details */}
                        <div className="absolute bottom-4 left-4 right-4 bg-[#1a1215]/85 p-4 rounded-2.5xl backdrop-blur-md border border-[#2c1c20] max-w-md">
                          <span className="text-[10px] text-[#f1abb9] uppercase font-mono font-bold tracking-widest">
                            Chic Living • Grwm Lesson
                          </span>
                          <p className="text-[11px] text-[#f4e8e9] leading-relaxed mt-1 font-serif">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Professional tips highlight block */}
                      <div className="p-5 rounded-2.5xl bg-[#140e11] border border-[#2c1c20] space-y-2">
                        <div className="flex items-center gap-1.5 text-xs text-[#f1abb9] font-bold">
                          <Sparkles className="w-4 h-4 text-[#f1abb9]" />
                          <span>Conselho Secreto de Beleza Francesa:</span>
                        </div>
                        <p className="text-xs text-[#c3afb2] leading-relaxed font-serif">
                          {step.tip}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* 9. Interactive Water Ingredient Drops */}
      <section id="experience" className="relative py-24 px-6 sm:px-8 bg-[#0d090a] border-t border-b border-[#1a1215]">
        <div className="max-w-6xl mx-auto">
          <WaterDropsInteractive />
        </div>
      </section>

      {/* 10. Custom Gift Box Booking Area */}
      <CheckoutGiftBox onAddShadeToCart={handleAddShadeToCart} />

      {/* 11. Customer reviews and LIVE submission board */}
      <section className="relative py-20 px-6 sm:px-8 bg-[#0d090a] overflow-hidden border-t border-[#1a1215]">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex gap-1 items-center px-3 py-1.5 rounded-full text-xs font-semibold text-[#f1abb9] bg-[#1a1215] border border-[#2c1c20]">
              <MessageSquare className="w-3.5 h-3.5 text-[#f1abb9]" /> Opiniões do Nosso Salão VIP
            </span>
            <h2 className="text-3.5xl sm:text-5xl font-playfair font-medium tracking-tight text-[#f4e8e9] mt-4 leading-tight">
              O Que Dizem as Nossas <span className="font-semibold text-[#f1abb9]">Graciosas Clientes</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c3afb2] mt-2 leading-relaxed">
              Consenso de milhares de senhoras sofisticadas que atestam hidratação e durabilidade requintadas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Col: Existing Reviews List (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <AnimatePresence>
                {guestReviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 bg-[#1a1215] rounded-2.5xl border border-[#2c1c20] space-y-3 relative overflow-hidden text-[#f4e8e9]"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-[#f4e8e9] text-xs flex items-center gap-1.5">
                          {rev.name}
                          {rev.verified && (
                            <span className="text-[9px] bg-[#3d2429] text-[#f1abb9] px-1.5 py-0.5 rounded font-black uppercase border border-[#f1abb9]/20">
                              Compradora VIP Verified
                            </span>
                          )}
                        </h4>
                        <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{rev.skinTone}</p>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-[#c3afb2] leading-relaxed font-serif">
                      “ {rev.text} ”
                    </p>

                    <span className="inline-block text-[10px] font-bold bg-[#0d090a] text-[#c3afb2] px-2.5 py-1 rounded-full border border-[#2c1c20]">
                      Tom Escolhido: {rev.shadePicked}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Right Col: Write My custom Review Form (5 cols) */}
            <div className="lg:col-span-5 bg-[#140e11] p-6 rounded-3.5xl border border-[#2c1c20] shadow-inner space-y-4 text-[#f4e8e9]">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#f1abb9] uppercase tracking-widest font-mono">
                  Post Your Glow Feed
                </span>
                <h3 className="font-semibold text-[#f4e8e9] text-base">Partilhe a Sua Opinião</h3>
                <p className="text-xs text-[#c3afb2]">
                  A sua experiência de hidratção profunda é valiosa para nós. Publique o seu comentário livremente!
                </p>
              </div>

              <form onSubmit={handlePostReview} className="space-y-3">
                <div>
                  <label className="block text-[10px] text-neutral-450 uppercase font-mono tracking-widest mb-1 font-semibold">O Seu Nome / Apelido:</label>
                  <input
                    required
                    type="text"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="Ex: Sofie"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#0d090a] border border-[#2c1c20] text-white focus:outline-none focus:border-[#f1abb9]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase font-mono tracking-widest mb-1 font-semibold">Tom de Pele:</label>
                    <select
                      value={newReviewTone}
                      onChange={(e) => setNewReviewTone(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 rounded-xl bg-[#0d090a] border border-[#2c1c20] text-[#f4e8e9] focus:outline-none"
                    >
                      <option value="Pele Quente Dourada">Pele Quente Dourada</option>
                      <option value="Pele Retinta Profunda">Pele Retinta Profunda</option>
                      <option value="Pele Negra Mate Escura">Pele Negra Mate Escura</option>
                      <option value="Subtom Canela Luminoso">Subtom Canela Luminoso</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-neutral-400 uppercase font-mono tracking-widest mb-1 font-semibold">Tom Experimentado:</label>
                    <select
                      value={newReviewShade}
                      onChange={(e) => setNewReviewShade(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 rounded-xl bg-[#0d090a] border border-[#2c1c20] text-[#f4e8e9] focus:outline-none"
                    >
                      {SHADES.map(s => (
                        <option key={s.id} value={`${s.id} ${s.frenchName}`}>
                          #{s.id} {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-neutral-400 uppercase font-mono tracking-widest mb-1 font-semibold">Descrição da Experiência (Brilho/Hidratação):</label>
                  <textarea
                    required
                    rows={3}
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    placeholder="Como se sente com a hidratação? O brilho espelhado dura o dia todo?"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#0d090a] border border-[#2c1c20] text-white focus:outline-none focus:border-[#f1abb9] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#f1abb9] border-none text-[#0d090a] font-bold text-xs hover:bg-pink-300 transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md active:scale-98"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submeter a Minha Avaliação (Add Review)</span>
                </button>

                <AnimatePresence>
                  {hasSubmittedReview && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-center text-emerald-400 font-bold bg-emerald-950/40 py-2 rounded-lg border border-emerald-900"
                    >
                      ✨ A sua avaliação foi carregada com sucesso no Salão Central!
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>

          </div>

        </div>
      </section>

      {/* 12. Footnotes & Luxury Assurances */}
      <footer className="bg-[#0b0708] text-white pt-20 pb-10 px-6 sm:px-8 border-t border-[#1a1215] text-center relative select-none">
        
        {/* Extreme minimal graphic outline decoration */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#f1abb9]/30 to-transparent" />

        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            <div className="space-y-3">
              <h4 className="font-playfair text-lg font-bold tracking-widest text-[#f1abb9] uppercase">
                Miss Pink
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
                Integre o luxo francês e a elegância cosmopolita no seu ritual diário de beleza. Brilho real sem colar, hidratação de 12 horas e toque sedoso marcante.
              </p>
            </div>

            <div className="space-y-4">
              <h5 className="text-xs font-bold text-neutral-300 uppercase tracking-widest">Salões de Prestígio</h5>
              <div className="space-y-2 text-xs text-neutral-400">
                <p>📍 12 RUE DES SULY, PARIS (Boutique Flagship)</p>
                <p>📍 THE ROSE GARDEN, MONTAIGNE (Boutique Montaigne)</p>
                <p>📞 Linha VIP Central: +33 (0) 1 42 68 59 00</p>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-xs font-bold text-neutral-300 uppercase tracking-widest">Resultados de Alta Tecnologia</h5>
              <div className="space-y-2 text-xs text-neutral-400">
                <p>🔬 High-Tech Microfilm Lock Technology</p>
                <p>🌱 100% Vegan / Cruelty-Free certified</p>
                <p>🧪 Dermatologicamente Testado (Lábios OK)</p>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="text-xs font-bold text-neutral-300 uppercase tracking-widest font-mono">NEWSLETTER</h5>
              <p className="text-xs text-neutral-400">
                Assine para receber pré-lançamentos de tons de alta costura, convites para o salão e privilégios especiais Miss Pink em Angola.
              </p>
              <div className="flex bg-[#0d090a] rounded-xl overflow-hidden border border-[#2c1c20] p-1">
                <input
                  type="email"
                  placeholder="name@marie.club"
                  className="bg-transparent text-xs px-3 py-2 w-full focus:outline-none text-white text-left"
                />
                <button
                  onClick={() => alert("Bem-vinda ao círculo VIP Miss Pink!")}
                  className="px-4 py-2 bg-[#f1abb9] text-[#0d090a] rounded-lg text-xs font-bold hover:bg-pink-300 transition-colors whitespace-nowrap cursor-pointer border-none"
                >
                  Subscrever
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#1a1215] flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
            <div>
              <p>© 2026 MISS PINK COSMÉTIQUES PARIS INC. TODOS OS DIREITOS RESERVADOS.</p>
              <p className="mt-1">
                Ingredientes puros franceses • Entrega priorizada para Luanda e Províncias de Angola
              </p>
            </div>
            
            <div className="flex gap-4">
              <a href="#navbar" className="hover:text-white transition-colors">Voltar ao Topo (Top)</a>
              <span>·</span>
              <span className="text-[#f1abb9]">Brilho Sublime, Fixação Natural</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
