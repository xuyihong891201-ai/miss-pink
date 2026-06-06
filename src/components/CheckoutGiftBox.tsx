import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Gift, Check, ShoppingBag, 
  Heart, CreditCard, ChevronRight, PenTool, 
  MapPin, CheckCircle2, TicketPercent, Download, Trash2, ShieldCheck, Eye, EyeOff
} from "lucide-react";
import { SHADES, Shade } from "../data";

interface OrderData {
  packageType: string;
  price: number;
  shades: string[];
  cardTo: string;
  cardFrom: string;
  cardMessage: string;
  cardTheme: string;
  customerName: string;
  customerPhone: string;
  customerProvince: string;
  customerAddress: string;
}

interface SavedLead {
  id: string;
  customerName: string;
  customerPhone: string;
  province: string;
  customerAddress: string;
  packageType: string;
  price: number;
  shades: string;
  cardTo: string;
  cardFrom: string;
  cardMessage: string;
  date: string;
}

export function CheckoutGiftBox({ onAddShadeToCart }: { onAddShadeToCart: (shade: Shade) => void }) {
  // Angola Provinces List
  const angolaProvinces = [
    "Luanda", "Benguela", "Huambo", "Cabinda", "Huíla (Lubango)", "Namibe", 
    "Malanje", "Uíge", "Cuanza Sul", "Cuanza Norte", "Bié", "Moxico", 
    "Lunda Sul", "Lunda Norte", "Zaire", "Cunene", "Cuando Cubango", "Bengo"
  ];

  // Packages config translated & priced in Kwanza (Kz)
  const packages = [
    {
      id: "single",
      title: "Unidade Solo de Luxo",
      sub: "Luxe Single Series",
      price: 14500,
      originalPrice: 20000,
      badge: "Iniciação Exclusiva",
      allowedCount: 1,
      giftDescription: "Oferta: Amostra Especial de Perfume de Salão Francês 1.5ml",
      desc: "Frasco clássico de acabamento em vidro cristalino temperado, envolto em bolsa macia de veludo ecológico."
    },
    {
      id: "duo",
      title: "Coffret Duplo de Romance",
      sub: "Romantic Duo Set",
      price: 26000,
      originalPrice: 40000,
      badge: "Recomendado Vendas · Poupe 14.000 Kz",
      allowedCount: 2,
      giftDescription: "Oferta: Máscara Facial de Seda + Cartão de Cera Customizado + Fita de Laço de Cetim",
      desc: "Customize os seus dois tons favoritos. Apresentado na elegante caixa cartonada com dobras manuais."
    },
    {
      id: "all",
      title: "Coleção Completa Paris Quartet",
      sub: "Paris Quartet Complete Series",
      price: 48000,
      originalPrice: 80000,
      badge: "Preço de Importador · Poupe 32.000 Kz",
      allowedCount: 4,
      giftDescription: "Oferta: Nécessaire Vintage em Couro Macio + Pincel de Seda Aplicador Premium",
      desc: "A coleção definitiva que reúne as quatro cores estelares de Paris para transições de charme sem esforço."
    }
  ];

  // States
  const [selectedPackId, setSelectedPackId] = useState("duo");
  const [chosenShades, setChosenShades] = useState<string[]>(["01", "04"]); // Default active shades
  const [cardTheme, setCardTheme] = useState("rose"); // rose, gold, minimalist
  const [cardTo, setCardTo] = useState("Chère Marie");
  const [cardFrom, setCardFrom] = useState("Avec Amour");
  const [cardMessage, setCardMessage] = useState("Que o brilho cristalino preencha os teus lábios e que a tua presença ilumine os dias como as rosas mais raras.");
  
  // Checkout form fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerProvince, setCustomerProvince] = useState("Luanda");
  const [customerAddress, setCustomerAddress] = useState("");
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState<OrderData | null>(null);

  // Admin Leads Panel states
  const [savedLeads, setSavedLeads] = useState<SavedLead[]>([]);
  const [isAdminVisible, setIsAdminVisible] = useState(false);

  const selectedPack = packages.find(p => p.id === selectedPackId)!;

  // Sync leads on mount
  useEffect(() => {
    const leads = localStorage.getItem("leads_miss_pink");
    if (leads) {
      try {
        setSavedLeads(JSON.parse(leads));
      } catch (err) {
        console.error("Erro ao carregar leads", err);
      }
    }
  }, []);

  // Manage shades selection inside bundle
  const toggleShadeInBundle = (shadeId: string) => {
    const limit = selectedPack.allowedCount;
    if (limit === 4) {
      // quartet has all four
      return;
    }
    
    if (chosenShades.includes(shadeId)) {
      if (chosenShades.length > 1) {
        setChosenShades(chosenShades.filter(id => id !== shadeId));
      }
    } else {
      if (chosenShades.length < limit) {
        setChosenShades([...chosenShades, shadeId]);
      } else {
        if (limit === 1) {
          setChosenShades([shadeId]);
        } else {
          setChosenShades([chosenShades[1], shadeId]);
        }
      }
    }
  };

  // Sync chosen shades array size on packaging choice
  const selectPackage = (packId: string) => {
    setSelectedPackId(packId);
    if (packId === "single") {
      setChosenShades([chosenShades[0] || "01"]);
    } else if (packId === "duo") {
      setChosenShades(["01", chosenShades[1] || "04"]);
    } else if (packId === "all") {
      setChosenShades(["01", "02", "03", "04"]);
    }
  };

  // Handle Order Submit & Save Lead Info
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) {
      alert("Por favor, preencha todas as credenciais de expedição recomendadas.");
      return;
    }
    
    setIsOrdering(true);
    setTimeout(() => {
      const shadesList = chosenShades.map(id => SHADES.find(s => s.id === id)?.name || id);
      const receipt: OrderData = {
        packageType: selectedPack.title,
        price: selectedPack.price,
        shades: shadesList,
        cardTo,
        cardFrom,
        cardMessage,
        cardTheme,
        customerName,
        customerPhone,
        customerProvince,
        customerAddress
      };

      // Add to sales leads database
      const newLead: SavedLead = {
        id: "MP-" + Date.now().toString().slice(-6),
        customerName,
        customerPhone,
        province: customerProvince,
        customerAddress,
        packageType: selectedPack.title,
        price: selectedPack.price,
        shades: shadesList.join(" + "),
        cardTo,
        cardFrom,
        cardMessage,
        date: new Date().toLocaleString("pt-AO")
      };

      const updatedLeads = [newLead, ...savedLeads];
      setSavedLeads(updatedLeads);
      localStorage.setItem("leads_miss_pink", JSON.stringify(updatedLeads));

      setOrderReceipt(receipt);
      setIsOrdering(false);
    }, 1200);
  };

  const resetOrder = () => {
    setOrderReceipt(null);
    setCustomerName("");
    setCustomerPhone("");
    setCustomerAddress("");
  };

  // Delete a lead (Admin function)
  const handleDeleteLead = (id: string) => {
    const updated = savedLeads.filter(l => l.id !== id);
    setSavedLeads(updated);
    localStorage.setItem("leads_miss_pink", JSON.stringify(updated));
  };

  // Clear all leads (Admin function)
  const handleClearAllLeads = () => {
    if (window.confirm("Pretende realmente limpar toda a lista de pedidos recebidos?")) {
      setSavedLeads([]);
      localStorage.removeItem("leads_miss_pink");
    }
  };

  // Export Leads to CSV with Excel BOM compatibility
  const exportLeadsToCSV = () => {
    if (savedLeads.length === 0) {
      alert("Não existem pedidos registados no momento para poder exportar.");
      return;
    }
    const headers = [
      "ID Pedido", "Nome Cliente", "Telemovel", "Província", 
      "Endereço e Bairro", "Combinação Encomenda", "Preço (Kz)", 
      "Tons Escolhidos", "De", "Para", "Mensagem Cartão", "Data Hora"
    ];
    
    const rows = savedLeads.map(l => [
      l.id,
      l.customerName,
      l.customerPhone,
      l.province,
      l.customerAddress,
      l.packageType,
      l.price,
      l.shades,
      l.cardFrom,
      l.cardTo,
      l.cardMessage,
      l.date
    ]);

    // Build perfect CSV matching Excel standard
    const csvContent = "\uFEFF" + [
      headers.join(","),
      ...rows.map(row => row.map(cell => {
        const str = String(cell || "").replace(/"/g, '""');
        return `"${str}"`;
      }).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `PEDIDOS_LEADS_MISS_PINK_ANGOLA_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Card background theme styles (optimized for Elegant Dark contrasts)
  const cardThemesConfig = {
    rose: {
      bg: "bg-[#24171b] text-[#f4e8e9] border-[#3d2429]",
      accent: "border-[#f1abb9] bg-[#3d2429]/50",
      lbl: "Selo de Cera Rosado",
      stamp: "🌹 (Avec Amour)"
    },
    gold: {
      bg: "bg-[#241f17] text-[#f4eedf] border-[#3d3121]",
      accent: "border-amber-400 bg-[#3d3121]/50",
      lbl: "Selo de Cera Ouro Imperial",
      stamp: "👑 (Pour Claire)"
    },
    minimal: {
      bg: "bg-[#130d0f] text-[#f4e8e9] border-[#2c1c20]",
      accent: "border-neutral-500 bg-neutral-800/40",
      lbl: "Fita de Cetim Branca",
      stamp: "⚜️ (Simple Chic)"
    }
  };

  return (
    <section id="purchase" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0d090a] to-[#161113] border-t border-[#1a1215] overflow-hidden">
      
      {/* Visual luxury circle accents */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full bg-[#3d2429]/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-amber-500/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider bg-[#1a1215] border border-[#2c1c20] text-[#f1abb9] shadow-sm uppercase">
            <Gift className="w-3.5 h-3.5" /> MISS PINK CAIXA DE PRESENTE EXCLUSIVA
          </span>
          <h2 className="text-3.5xl sm:text-5xl font-playfair font-medium tracking-tight text-[#f4e8e9] mt-4 leading-tight">
            Estojo de Alta Costura · <span className="font-semibold text-[#f1abb9] underline decoration-[#f1abb9] decoration-4">Personalize Já</span> o Seu Visual
          </h2>
          <p className="text-sm sm:text-base text-[#c3afb2] mt-3 leading-relaxed">
            Embalamos a essência do romance parisiense especialmente para si ou para oferecer a quem mais ama. Faça a sua escolha e inclua fita de seda e selo de cera manuscrito.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!orderReceipt ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT FORM / CONTROLS: 8 cols */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* 1. Step: Select Package Type */}
                <div className="bg-[#1a1215] p-6 rounded-3xl border border-[#2c1c20] shadow-sm space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#f1abb9] text-[#0d090a] text-xs font-bold flex items-center justify-center">1</span>
                    <h3 className="font-semibold text-[#f4e8e9] text-base">Selecione o Conjunto Desejado (Package Offer)</h3>
                  </div>
                  
                  <div className="space-y-3">
                    {packages.map((pack) => {
                      const isSelected = selectedPackId === pack.id;
                      return (
                        <div
                          key={pack.id}
                          onClick={() => selectPackage(pack.id)}
                          className={`relative p-5 rounded-2.5xl border-2 transition-all duration-300 cursor-pointer ${
                            isSelected 
                              ? "border-[#f1abb9] bg-[#24171b] shadow-md"
                              : "border-[#2c1c20]/80 bg-[#140e11] hover:border-[#3d2429]"
                          }`}
                        >
                          {pack.badge && (
                            <span className="absolute -top-3.5 right-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm tracking-wide">
                              {pack.badge}
                            </span>
                          )}
                          <div className="flex items-start justify-between">
                            <div className="space-y-1">
                              <h4 className="font-bold text-[#f4e8e9] text-sm sm:text-base flex items-center gap-1.5">
                                {pack.title}
                                {isSelected && <CheckCircle2 className="w-4 h-4 text-[#f1abb9]" />}
                              </h4>
                              <p className="text-xs text-neutral-400 font-mono italic">{pack.sub}</p>
                              <p className="text-xs text-[#c3afb2] leading-relaxed pt-1">{pack.desc}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-xs text-neutral-500 line-through">{pack.originalPrice.toLocaleString()} Kz</span>
                              <div className="text-xl sm:text-2xl font-black text-[#f1abb9] font-mono">{pack.price.toLocaleString()} Kz</div>
                            </div>
                          </div>

                          {/* Dynamic Gift info box */}
                          <div className="mt-3 pt-3 border-t border-dashed border-[#2c1c20] flex items-center gap-2 text-xs text-neutral-400">
                            <span className="bg-[#3d2429] text-[#f1abb9] px-1.5 py-0.5 rounded-md font-bold scale-90 shrink-0">Oferta</span>
                            <span className="truncate text-[#f4e8e9] font-medium">{pack.giftDescription}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Step: Choose Shades Included */}
                <div className="bg-[#1a1215] p-6 rounded-3xl border border-[#2c1c20] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <span className="w-6 h-6 rounded-full bg-[#f1abb9] text-[#0d090a] text-xs font-bold flex items-center justify-center">2</span>
                       <h3 className="font-semibold text-[#f4e8e9] text-base">Escolha os Seus Tons (Customize Shades)</h3>
                    </div>
                    <span className="text-xs text-[#f1abb9] bg-[#3d2429] px-2.5 py-1 rounded-full font-medium">
                      Selecionado: {chosenShades.length} / {selectedPack.allowedCount} Batom(s)
                    </span>
                  </div>

                  <p className="text-xs text-[#c3afb2]">
                    {selectedPackId === "all" 
                      ? "A Coleção Completa Paris Quartet inclui automaticamente todas as 4 cores estelares sem necessidade de seleção." 
                      : `Toque nas cores abaixo para selecionar as ${selectedPack.allowedCount} unidade(s) incluída(s) no seu Coffret:`}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {SHADES.map((shade) => {
                      const isPicked = chosenShades.includes(shade.id);
                      const isDisabled = selectedPackId === "all";

                      return (
                        <div
                          key={shade.id}
                          onClick={() => !isDisabled && toggleShadeInBundle(shade.id)}
                          className={`relative p-3.5 rounded-2xl border-2 transition-all duration-300 ${
                            isDisabled ? "cursor-default opacity-85" : "cursor-pointer"
                          } ${
                            isPicked 
                              ? "border-[#f1abb9] bg-[#24171b]" 
                              : "border-[#2c1c20] bg-[#140e11] hover:border-[#3d2429]"
                          } flex flex-col items-center text-center`}
                        >
                          {/* Colored Liquid Circle */}
                          <div 
                            className="w-10 h-10 rounded-full shadow-inner relative flex items-center justify-center mb-2" 
                            style={{ 
                              backgroundColor: shade.colorCode,
                              boxShadow: `inset 0 4px 6px ${shade.glowColor}`
                            }}
                          >
                            <div className="absolute top-1 left-2 w-2.5 h-2.5 rounded-full bg-white/50 blur-[0.5px]" />
                            {isPicked && <Check className="w-5 h-5 text-white drop-shadow-sm font-bold" />}
                          </div>

                          <span className="text-xs font-extrabold text-[#f4e8e9] truncate max-w-full">{shade.name}</span>
                          <span className="text-[10px] text-neutral-400 font-mono italic truncate max-w-full mt-0.5">{shade.frenchName}</span>
                          
                          {/* Mini code tag */}
                          <div className="absolute top-1 right-2 bg-neutral-900 text-white rounded font-mono text-[9px] px-1 scale-90">
                            #{shade.id}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Step: Customized Greeting Hand-written card with micro stamp wax seal */}
                <div className="bg-[#1a1215] p-6 rounded-3xl border border-[#2c1c20] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <span className="w-6 h-6 rounded-full bg-[#f1abb9] text-[#0d090a] text-xs font-bold flex items-center justify-center">3</span>
                       <h3 className="font-semibold text-[#f4e8e9] text-base">Mensagem Customizada (Luxury Wax Card)</h3>
                    </div>
                    <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full font-semibold">Selo Confeccionado à Mão</span>
                  </div>

                  <p className="text-xs text-[#c3afb2]">
                    O nosso mestre calígrafo irá redigir à mão a sua mensagem especial utilizando uma caneta de aparo tradicional em papel texturado de algodão luxuoso.
                  </p>

                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(cardThemesConfig).map(([themeKey, config]) => {
                      const isActive = cardTheme === themeKey;
                      return (
                        <button
                          key={themeKey}
                          type="button"
                          onClick={() => setCardTheme(themeKey)}
                          className={`px-3 py-2 text-xs rounded-xl border text-center font-medium transition-all duration-300 cursor-pointer ${
                            isActive 
                              ? "bg-[#f1abb9] text-[#0d090a] border-[#f1abb9] font-bold shadow-md"
                              : "bg-[#140e11] text-[#c3afb2] border-[#2c1c20] hover:border-[#f1abb9]/40"
                          }`}
                        >
                          {config.lbl}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-neutral-400 uppercase tracking-widest font-mono mb-1">Para (À / To):</label>
                      <input
                        type="text"
                        value={cardTo}
                        onChange={(e) => setCardTo(e.target.value)}
                        placeholder="Ex: Jandira"
                        className="w-full text-xs text-[#f4e8e9] font-medium px-3 py-2 rounded-xl bg-[#0d090a] border border-[#2c1c20] focus:outline-none focus:border-[#f1abb9]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-neutral-400 uppercase tracking-widest font-mono mb-1">De (De / From):</label>
                      <input
                        type="text"
                        value={cardFrom}
                        onChange={(e) => setCardFrom(e.target.value)}
                        placeholder="Ex: Carlos"
                        className="w-full text-xs text-[#f4e8e9] font-medium px-3 py-2 rounded-xl bg-[#0d090a] border border-[#2c1c20] focus:outline-none focus:border-[#f1abb9]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-neutral-400 uppercase tracking-widest font-mono mb-1">Textos d'Afeto (Message):</label>
                    <textarea
                      rows={2}
                      value={cardMessage}
                      onChange={(e) => setCardMessage(e.target.value)}
                      placeholder="Redija uma breve dedicatória especial..."
                      className="w-full text-xs text-[#f4e8e9] px-3 py-2 rounded-xl bg-[#0d090a] border border-[#2c1c20] focus:outline-none focus:border-[#f1abb9] resize-none"
                    />
                  </div>
                </div>

              </div>

              {/* RIGHT LIVE ORDER SUM & DELIVER SUITE: 5 cols */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                
                {/* Simulated Realtime Card + Giftbox visual */}
                <div className={`p-6 rounded-3xl border-2 shadow-xl ${cardThemesConfig[cardTheme as keyof typeof cardThemesConfig].bg} transition-colors duration-500 relative overflow-hidden`}>
                  {/* Elegantly printed watermarks */}
                  <div className="absolute right-4 bottom-4 text-7xl select-none opacity-20 filter grayscale">
                    {cardThemesConfig[cardTheme as keyof typeof cardThemesConfig].stamp.split(" ")[0]}
                  </div>

                  <div className="flex justify-between items-start mb-6">
                    <span className="family-playfair tracking-widest uppercase font-mono text-[10px] text-neutral-400">
                      ★ Miss Pink Luxury Card
                    </span>
                    <span className="font-bold text-xs bg-neutral-900/60 text-[#f4e8e9] px-2 py-0.5 rounded border border-[#2c1c20] scale-90">
                      {cardThemesConfig[cardTheme as keyof typeof cardThemesConfig].lbl} Concluído
                    </span>
                  </div>

                  <div className="space-y-4 font-serif">
                    <div className="text-sm font-semibold border-b border-dashed border-[#2c1c20]/50 pb-1">
                      To: <span className="font-playfair tracking-wide text-rose-300">{cardTo || "Destinatário"}</span>
                    </div>
                    
                    <p className="text-xs leading-relaxed italic whitespace-pre-wrap font-serif min-h-[50px]">
                      「 {cardMessage || "Que a sua vida seja um reflexo de beleza..."} 」
                    </p>

                    <div className="text-right text-xs font-semibold pt-1 border-t border-dashed border-[#2c1c20]/50">
                      From: <span className="font-playfair text-[#f1abb9]">{cardFrom || "Remetente"}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-between items-center bg-[#0d090a]/80 p-2.5 rounded-2xl border border-[#2c1c20]/60">
                    <div className="text-[10px] text-neutral-400">
                      <div>Tons incluídos:</div>
                      <div className="font-bold text-[#f1abb9]">
                        {chosenShades.map(id => `#${id}`).join(", ")}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[9px] text-neutral-400">Rácio de Reserva</div>
                      <div className="text-sm font-extrabold text-[#f4e8e9]">{selectedPack.price.toLocaleString()} Kz</div>
                    </div>
                  </div>
                </div>

                {/* Instant Deliver Order Address Form */}
                <form onSubmit={handlePlaceOrder} className="bg-[#140e11] text-white p-6 rounded-3.5xl border border-[#2c1c20] shadow-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#f1abb9] bg-[#3d2429] px-2.5 py-1 rounded-full flex items-center gap-1 border border-[#3d2429]">
                      <TicketPercent className="w-3 h-3 text-[#f1abb9]" />
                      Expedição Especial · Encomenda Premium
                    </span>
                    <span className="text-sm font-bold text-neutral-400">Angola</span>
                  </div>

                  <h3 className="font-semibold text-white text-base">Inscrição de Destino (Shipment Details)</h3>

                  <div className="space-y-3">
                    <div>
                      <input
                        required
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Nome Completo do Cliente"
                        className="w-full text-xs text-white placeholder-neutral-500 px-4 py-3 rounded-xl bg-[#0d090a] border border-[#2c1c20] focus:outline-none focus:border-[#f1abb9]"
                      />
                    </div>
                    <div>
                      <input
                        required
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Telemóvel ou WhatsApp (Ex: +244 9xx xxx xxx)"
                        className="w-full text-xs text-white placeholder-neutral-500 px-4 py-3 rounded-xl bg-[#0d090a] border border-[#2c1c20] focus:outline-none focus:border-[#f1abb9]"
                      />
                    </div>
                    
                    {/* Angola Provinces Pick list */}
                    <div className="space-y-1">
                      <label className="block text-[10px] text-neutral-400 uppercase tracking-widest font-semibold font-mono">Província de Angola:</label>
                      <select
                        value={customerProvince}
                        onChange={(e) => setCustomerProvince(e.target.value)}
                        className="w-full text-xs text-white px-4 py-3 rounded-xl bg-[#0d090a] border border-[#2c1c20] focus:outline-none focus:border-[#f1abb9]"
                      >
                        {angolaProvinces.map(prov => (
                          <option key={prov} value={prov} className="bg-neutral-900">{prov}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <input
                        required
                        type="text"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder="Endereço, Bairro e Município (Ex: Miramar, Rua das Flores nº 12)"
                        className="w-full text-xs text-white placeholder-neutral-500 px-4 py-3 rounded-xl bg-[#0d090a] border border-[#2c1c20] focus:outline-none focus:border-[#f1abb9]"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-800 space-y-2">
                    <div className="flex justify-between text-xs text-neutral-300">
                      <span>Seleção Elegante:</span>
                      <span>{selectedPack.title}</span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-300">
                      <span>Expedição Premium:</span>
                      <span className="text-amber-400">Grátis (Taxa Importação Incluída)</span>
                    </div>
                    <div className="flex justify-between items-center text-sm font-bold pt-1">
                      <span>Total Estimado:</span>
                      <span className="text-xl font-mono text-[#f1abb9]">{selectedPack.price.toLocaleString()} Kz</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isOrdering}
                    className="relative w-full py-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-extrabold text-sm shadow-xl shadow-rose-950/40 hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group active:scale-98 border-none"
                  >
                    {isOrdering ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        A preparar caixa artesanal...
                      </span>
                    ) : (
                      <>
                        <ShoppingBag className="w-4.5 h-4.5 text-white stroke-2 group-hover:scale-110 transition-transform duration-200" />
                        <span>Fechar Pedido de Encomenda • {selectedPack.price.toLocaleString()} Kz</span>
                      </>
                    )}
                  </button>
                  <div className="text-[10px] text-neutral-500 text-center uppercase tracking-widest pt-1">
                    🔒 PRIVACIDADE ASSEGURADA / EXPEDIÇÃO DIRETA PARIS-LUANDA
                  </div>
                </form>

              </div>

            </div>
          ) : (
            // Order placed success state modal
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-xl mx-auto bg-[#1a1215] border border-[#2c1c20] shadow-2xl rounded-3.5xl p-8 text-center space-y-6 relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-2.5 bg-gradient-to-r from-rose-500 via-[#f1abb9] to-amber-300" />
              
              <div className="w-20 h-20 rounded-full bg-[#24171b] border border-[#3d2429] mx-auto flex items-center justify-center text-[#f1abb9] shadow-lg">
                <CheckCircle2 className="w-12 h-12 stroke-1.5" />
              </div>

              <div className="space-y-2">
                <h3 className="font-playfair text-2xl font-bold text-[#f4e8e9]">
                  Parabéns! Encomenda Registada com Sucesso
                </h3>
                <p className="text-xs text-[#f1abb9] font-semibold tracking-wider uppercase font-mono">
                  MISS PINK PARIS · ANGOLA SPECIAL EDITION
                </p>
                <p className="text-xs text-[#c3afb2]">
                  Concluiremos a embalagem manual com fita rosa de cetim em menos de 2 horas. Entraremos em contacto via Telemóvel/WhatsApp para ultimar a entrega célere no seu endereço.
                </p>
              </div>

              {/* Order bill card */}
              <div className="bg-[#0d090a] p-6 rounded-2.5xl border border-[#2c1c20] text-left text-xs space-y-3 relative">
                {/* Simulated signature stamp */}
                <div className="absolute right-6 bottom-4 border-2 border-rose-400/35 text-rose-400/40 font-mono text-[9px] font-bold p-1 px-1.5 rounded rotate-[-12deg] tracking-wider">
                  MISS PINK AUTHENTIC APPROVED
                </div>

                <div className="flex justify-between border-b border-[#2c1c20] pb-2 text-[#c3afb2]">
                  <span>ID do Pedido:</span>
                  <span className="font-mono font-bold text-[#f4e8e9]">MP-2026-{Math.floor(Math.random() * 900000 + 100000)}</span>
                </div>
                <div className="flex justify-between text-[#c3afb2]">
                  <span>Nome do Cliente:</span>
                  <span className="font-bold text-[#f4e8e9]">{orderReceipt.customerName}</span>
                </div>
                <div className="flex justify-between text-[#c3afb2]">
                  <span>Telemóvel/WhatsApp:</span>
                  <span className="font-bold text-[#f4e8e9]">{orderReceipt.customerPhone}</span>
                </div>
                <div className="flex justify-between text-[#c3afb2]">
                  <span>Estilo do Coffret:</span>
                  <span className="font-bold text-[#f4e8e9]">{orderReceipt.packageType}</span>
                </div>
                <div className="flex justify-between text-[#c3afb2]">
                  <span>Tons Solicitados:</span>
                  <span className="font-bold text-[#f1abb9]">{orderReceipt.shades.join(", ")}</span>
                </div>
                <div className="flex justify-between text-[#c3afb2]">
                  <span>Tema do Cartão caligrafado:</span>
                  <span className="font-bold text-[#f4e8e9]">{cardThemesConfig[orderReceipt.cardTheme as keyof typeof cardThemesConfig]?.lbl}</span>
                </div>
                <div className="flex justify-between text-[#c3afb2]">
                  <span>Localidade:</span>
                  <span className="font-bold text-[#f4e8e9]">{orderReceipt.customerProvince}</span>
                </div>
                <div className="flex justify-between text-[#c3afb2]">
                  <span>Endereço de Entrega:</span>
                  <span className="font-bold text-[#f4e8e9] truncate max-w-[280px]">{orderReceipt.customerAddress}</span>
                </div>
                <div className="flex justify-between border-t border-[#2c1c20] pt-2 font-bold text-sm text-[#f4e8e9]">
                  <span>Valor Estimado da Encomenda:</span>
                  <span className="text-[#f1abb9]">{orderReceipt.price.toLocaleString()} Kz</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={resetOrder}
                  className="flex-1 py-3.5 rounded-xl border border-[#2c1c20] text-[#c3afb2] bg-[#140e11] font-bold text-xs hover:bg-[#1a1215] transition-colors duration-200 cursor-pointer"
                >
                  Configurar Outro Estojo de Luxo
                </button>
                <button
                  type="button"
                  onClick={() => alert("As informações de entrega foram guardadas de forma segura. Faremos contacto telefónico em breve!")}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-505 text-[#0d090a] font-bold text-xs shadow-md shadow-pink-950/20 hover:brightness-105 transition-all duration-200 cursor-pointer border-none"
                >
                  Concluído
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ----------------- ADMIN LEADS MANAGER & EXPORTER SECTION ----------------- */}
        <div className="mt-16 pt-12 border-t border-[#2c1c20]/60 max-w-5xl mx-auto">
          <div className="bg-[#140e11] border border-[#2c1c20] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs uppercase font-mono tracking-widest text-[#f1abb9] font-bold">Consola do Vendedor</span>
                </div>
                <h3 className="text-xl font-bold text-[#f4e8e9] font-playfair">Ficha Técnica & Base de Encomendas</h3>
                <p className="text-xs text-[#c3afb2]">
                  Exclusivo para o proprietário da landing page. Controle todos os dados dos clientes e exporte diretamente para o seu Excel de vendas.
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAdminVisible(!isAdminVisible)}
                  className="px-4 py-2 bg-[#1a1215] hover:bg-[#24171b] border border-[#2c1c20] hover:border-[#3d2429] text-xs text-[#f4e8e9] rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  {isAdminVisible ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5 text-[#f1abb9]" />
                      <span>Ocultar Base de Dados</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 text-[#f1abb9]" />
                      <span>Ver Encomendas ({savedLeads.length})</span>
                    </>
                  )}
                </button>

                {savedLeads.length > 0 && isAdminVisible && (
                  <button
                    type="button"
                    onClick={exportLeadsToCSV}
                    className="px-4 py-2 bg-[#f1abb9] hover:bg-pink-300 text-[#0d090a] border-none text-xs rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0d090a]" />
                    <span>Exportar para Excel (CSV)</span>
                  </button>
                )}
              </div>
            </div>

            <AnimatePresence>
              {isAdminVisible && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden space-y-4 pt-2"
                >
                  {savedLeads.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl bg-[#0d090a] border border-[#2c1c20] text-xs text-neutral-500 font-serif italic">
                      "Sem encomendas registadas de momento. Os novos formulários respondidos pelos clientes angolanos aparecerão aqui em tempo real."
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Metric widgets */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-2">
                        <div className="bg-[#0d090a] p-3 rounded-xl border border-[#2c1c20]">
                          <span className="text-[9px] text-neutral-500 uppercase block font-mono">Total Pedidos</span>
                          <span className="text-lg font-bold font-mono text-[#f4e8e9]">{savedLeads.length}</span>
                        </div>
                        <div className="bg-[#0d090a] p-3 rounded-xl border border-[#2c1c20]">
                          <span className="text-[9px] text-neutral-500 uppercase block font-mono">Província Top</span>
                          <span className="text-lg font-bold text-[#f1abb9] truncate block">
                            {
                              Array.from(new Set(savedLeads.map(s => s.province)))
                                .map(p => ({ p, count: savedLeads.filter(l => l.province === p).length }))
                                .sort((a,b) => b.count - a.count)[0]?.p || "Adicionado"
                            }
                          </span>
                        </div>
                        <div className="bg-[#0d090a] p-3 rounded-xl border border-[#2c1c20]">
                          <span className="text-[9px] text-neutral-500 uppercase block font-mono">Faturação Prevista</span>
                          <span className="text-lg font-bold font-mono text-amber-400">
                            {savedLeads.reduce((acc, curr) => acc + curr.price, 0).toLocaleString()} Kz
                          </span>
                        </div>
                        <div className="bg-[#0d090a] p-3 rounded-xl border border-[#2c1c20] flex items-end justify-between">
                          <div>
                            <span className="text-[9px] text-neutral-500 uppercase block font-mono">Mais Ação</span>
                          </div>
                          <button
                            type="button"
                            onClick={handleClearAllLeads}
                            className="text-[10px] text-rose-450 hover:text-rose-400 flex items-center gap-1 font-bold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Limpar Base Data</span>
                          </button>
                        </div>
                      </div>

                      {/* Leads List Table */}
                      <div className="overflow-x-auto rounded-xl border border-[#2c1c20] bg-[#090607]">
                        <table className="w-full text-left border-collapse text-[11px] font-mono whitespace-nowrap">
                          <thead>
                            <tr className="bg-[#140e11] text-neutral-400 border-b border-[#2c1c20]">
                              <th className="p-3">Ref ID</th>
                              <th className="p-3">Cliente</th>
                              <th className="p-3">Telemóvel</th>
                              <th className="p-3">Localidade (Província)</th>
                              <th className="p-3">Endereço de Entrega</th>
                              <th className="p-3">Coffret Adquirido</th>
                              <th className="p-3">Valor</th>
                              <th className="p-3">Tons</th>
                              <th className="p-3 text-center">Data Hora</th>
                              <th className="p-3 text-center">Ações</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#2c1c20]/60 text-neutral-300">
                            {savedLeads.map((lead) => (
                              <tr key={lead.id} className="hover:bg-[#140e11]/50 transition-colors">
                                <td className="p-3 font-bold text-[#f1abb9]">{lead.id}</td>
                                <td className="p-3 font-semibold text-white">{lead.customerName}</td>
                                <td className="p-3 text-white">{lead.customerPhone}</td>
                                <td className="p-3">
                                  <span className="bg-[#3d2429] text-[#f1abb9] px-2 py-0.5 rounded text-[10px] uppercase font-bold">
                                    {lead.province}
                                  </span>
                                </td>
                                <td className="p-3 truncate max-w-[200px]" title={lead.customerAddress}>
                                  {lead.customerAddress}
                                </td>
                                <td className="p-3 text-neutral-400">{lead.packageType}</td>
                                <td className="p-3 font-bold text-[#f4e8e9]">{lead.price.toLocaleString()} Kz</td>
                                <td className="p-3 text-[#f1abb9] truncate max-w-[150px]" title={lead.shades}>
                                  {lead.shades}
                                </td>
                                <td className="p-3 text-center text-neutral-500 text-[10px]">{lead.date}</td>
                                <td className="p-3 text-center">
                                  <button
                                    onClick={() => handleDeleteLead(lead.id)}
                                    className="p-1 px-2 bg-rose-950/20 text-rose-450 hover:bg-rose-900 hover:text-white rounded transition-colors cursor-pointer"
                                    title="Remover pedido"
                                  >
                                    Remover
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
