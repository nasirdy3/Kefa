import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";
import { Calculator, TrendingUp, AlertTriangle, ArrowRight, Sparkles, Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, Trophy, Zap, Target, RefreshCcw, Download, Smartphone, Menu, X, Home, Info, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import background from "@assets/generated_images/dark_abstract_financial_data_stream_background.png";

// Naira Symbol Component
function NairaIcon({ className }: { className?: string }) {
  return (
    <span className={className} style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>
      ₦
    </span>
  );
}

// PWA Install Hook
function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
    setIsInstallable(false);
  };

  return { isInstallable, isInstalled, install };
}

// --- Types ---
interface CalculationResult {
  hasArbitrage: boolean;
  arbitragePercentage: number;
  profitMargin: number;
  totalStake: number;
  outcomes: Array<{
    id: number;
    odds: number;
    stake: number;
    impliedProb: number;
    return: number;
  }>;
  guaranteedReturn: number;
  netProfit: number;
}

// --- Animated Counter Component ---
function AnimatedNumber({ value, decimals = 2, prefix = "", suffix = "" }: { 
  value: number; 
  decimals?: number; 
  prefix?: string; 
  suffix?: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${prefix}${v.toFixed(decimals)}${suffix}`);
  const [display, setDisplay] = useState(`${prefix}${value.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (v) => setDisplay(`${prefix}${v.toFixed(decimals)}${suffix}`)
    });
    return controls.stop;
  }, [value, decimals, prefix, suffix, count]);

  return <span>{display}</span>;
}

// --- Confetti Component ---
function Confetti({ active }: { active: boolean }) {
  const particles = useMemo(() => 
    Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
      color: ['#ffd700', '#00ff88', '#b464ff', '#00d4ff', '#ff6b6b'][Math.floor(Math.random() * 5)],
      size: 4 + Math.random() * 8,
    })), []);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ 
            y: '110vh', 
            opacity: [1, 1, 0],
            rotate: 360 * (Math.random() > 0.5 ? 1 : -1)
          }}
          transition={{ 
            duration: p.duration, 
            delay: p.delay,
            ease: 'linear'
          }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
}

// --- Floating Particles Background ---
function FloatingParticles() {
  const particles = useMemo(() => 
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 4 + Math.random() * 4,
      delay: Math.random() * 2,
      color: Math.random() > 0.5 ? 'rgba(255, 215, 0, 0.3)' : 'rgba(180, 100, 255, 0.3)',
    })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          initial={{ 
            left: `${p.x}%`, 
            top: `${p.y}%`,
            opacity: 0 
          }}
          animate={{ 
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

// --- Dice Animation Component ---
function AnimatedDice({ rolling }: { rolling: boolean }) {
  const diceIcons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];
  const [diceIndex, setDiceIndex] = useState(0);

  useEffect(() => {
    if (!rolling) return;
    const interval = setInterval(() => {
      setDiceIndex(prev => (prev + 1) % 6);
    }, 100);
    return () => clearInterval(interval);
  }, [rolling]);

  const DiceIcon = diceIcons[diceIndex];
  return <DiceIcon className="w-5 h-5" />;
}

// --- Main Component ---
export default function ArbitrageCalculator() {
  const [numOutcomes, setNumOutcomes] = useState<2 | 3>(2);
  const [odds, setOdds] = useState<string[]>(["", "", ""]);
  const [totalStake, setTotalStake] = useState<string>("100");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const { isInstallable, isInstalled, install } = useInstallPrompt();

  const handleOddsChange = (index: number, value: string) => {
    const newOdds = [...odds];
    newOdds[index] = value;
    setOdds(newOdds);
  };

  const handleClear = () => {
    setOdds(["", "", ""]);
    setResult(null);
  };

  // Trigger confetti when arbitrage is found
  useEffect(() => {
    if (result?.hasArbitrage) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [result?.hasArbitrage, result?.netProfit]);

  // Calculation Logic with animation delay
  useEffect(() => {
    const activeOdds = odds.slice(0, numOutcomes);
    const validOdds = activeOdds.every(o => !isNaN(parseFloat(o)) && parseFloat(o) > 1);
    const validStake = !isNaN(parseFloat(totalStake)) && parseFloat(totalStake) > 0;

    if (!validOdds || !validStake) {
      setResult(null);
      return;
    }

    setIsCalculating(true);
    
    // Small delay for visual effect
    const timer = setTimeout(() => {
      const numericOdds = activeOdds.map(parseFloat);
      const stake = parseFloat(totalStake);
      const impliedProbs = numericOdds.map(odd => 1 / odd);
      const arbitragePercentage = impliedProbs.reduce((a, b) => a + b, 0);

      const outcomes = numericOdds.map((odd, i) => {
        const prob = impliedProbs[i];
        const individualStake = (stake * prob) / arbitragePercentage;
        return {
          id: i + 1,
          odds: odd,
          stake: individualStake,
          impliedProb: prob,
          return: individualStake * odd
        };
      });

      const guaranteedReturn = outcomes[0].return; 
      const netProfit = guaranteedReturn - stake;
      const profitMargin = (netProfit / stake) * 100;
      const hasArbitrage = arbitragePercentage < 1;

      setResult({
        hasArbitrage,
        arbitragePercentage,
        profitMargin,
        totalStake: stake,
        outcomes,
        guaranteedReturn,
        netProfit
      });
      setIsCalculating(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [odds, numOutcomes, totalStake]);

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(val);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-hidden selection:bg-primary/20 selection:text-primary">
      <Confetti active={showConfetti} />
      <FloatingParticles />
      
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-purple-900/20 via-transparent to-yellow-900/10 pointer-events-none" />
      
      {/* Navigation Bar */}
      <nav className="relative z-20 w-full">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500/20 to-purple-500/20 flex items-center justify-center border border-yellow-500/30">
                <Calculator className="w-5 h-5 text-yellow-400" />
              </div>
              <span className="font-display font-bold text-lg gradient-text-gold hidden sm:block">ArbCalc</span>
            </motion.div>

            {/* Desktop Menu */}
            <motion.div 
              className="hidden md:flex items-center gap-3"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button
                variant="ghost"
                className="text-yellow-200/80 hover:text-yellow-300 hover:bg-yellow-500/10"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                data-testid="nav-calculator"
              >
                <Calculator className="w-4 h-4 mr-2" />
                Calculator
              </Button>

              {isInstalled ? (
                <Button
                  variant="outline"
                  className="border-green-500/30 text-green-400 bg-green-500/10 hover:bg-green-500/20"
                  disabled
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Installed
                </Button>
              ) : isInstallable ? (
                <Button
                  onClick={install}
                  className="bg-gradient-to-r from-yellow-500 to-purple-500 text-black font-semibold hover:opacity-90"
                  data-testid="nav-install"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Install App
                </Button>
              ) : (
                <Button
                  onClick={() => setShowInstallGuide(true)}
                  variant="outline"
                  className="border-yellow-500/30 text-yellow-300 hover:bg-yellow-500/10"
                  data-testid="nav-install-guide"
                >
                  <Smartphone className="w-4 h-4 mr-2" />
                  Install Guide
                </Button>
              )}
            </motion.div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-yellow-300"
              onClick={() => setMenuOpen(!menuOpen)}
              data-testid="nav-menu-toggle"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-card/95 backdrop-blur-xl border-y border-yellow-500/20"
            >
              <div className="container max-w-5xl mx-auto px-4 py-4 space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-yellow-200/80 hover:text-yellow-300 hover:bg-yellow-500/10"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    setMenuOpen(false);
                  }}
                  data-testid="mobile-nav-calculator"
                >
                  <Calculator className="w-5 h-5 mr-3" />
                  Calculator
                </Button>

                {isInstalled ? (
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-green-400 bg-green-500/10"
                    disabled
                  >
                    <CheckCircle className="w-5 h-5 mr-3" />
                    App Installed
                  </Button>
                ) : isInstallable ? (
                  <Button
                    onClick={() => {
                      install();
                      setMenuOpen(false);
                    }}
                    className="w-full justify-start bg-gradient-to-r from-yellow-500 to-purple-500 text-black font-semibold"
                    data-testid="mobile-nav-install"
                  >
                    <Download className="w-5 h-5 mr-3" />
                    Install App
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-yellow-200/80 hover:text-yellow-300 hover:bg-yellow-500/10"
                    onClick={() => {
                      setShowInstallGuide(true);
                      setMenuOpen(false);
                    }}
                    data-testid="mobile-nav-install-guide"
                  >
                    <Smartphone className="w-5 h-5 mr-3" />
                    How to Install
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Install Guide Modal */}
      <AnimatePresence>
        {showInstallGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowInstallGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-panel-gold rounded-2xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-display font-bold gradient-text-gold">Install App</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowInstallGuide(false)}
                  className="text-yellow-300 hover:bg-yellow-500/10"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 items-start p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                  <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-yellow-200 mb-1">On Mobile (iPhone/Android)</h4>
                    <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Tap the <strong>Share</strong> button in your browser</li>
                      <li>Select <strong>"Add to Home Screen"</strong></li>
                      <li>Tap <strong>Add</strong> to confirm</li>
                    </ol>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                    <Download className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-200 mb-1">On Desktop (Chrome/Edge)</h4>
                    <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Click the <strong>install icon</strong> in the address bar</li>
                      <li>Or click the <strong>3-dot menu</strong> → "Install app"</li>
                      <li>Click <strong>Install</strong> to confirm</li>
                    </ol>
                  </div>
                </div>

                <p className="text-xs text-center text-muted-foreground pt-2">
                  Once installed, you can access the calculator directly from your home screen or desktop!
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative z-10 container max-w-5xl mx-auto px-4 py-8 lg:py-16">
        
        {/* Header */}
        <header className="mb-12 text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="inline-flex items-center justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-500 via-purple-500 to-cyan-500 blur-xl opacity-50 animate-pulse" />
              <div className="relative p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-yellow-500/30">
                <motion.div
                  animate={{ rotateY: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <Calculator className="w-10 h-10 text-yellow-400" />
                </motion.div>
              </div>
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tight"
          >
            <span className="gradient-text-gold neon-gold">Sports Arbitrage</span>
            <br />
            <span className="text-white/90">Calculator</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-3 text-muted-foreground"
          >
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <p className="text-lg">Find guaranteed profits across bookmakers</p>
            <Sparkles className="w-4 h-4 text-purple-500" />
          </motion.div>
        </header>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Section */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            className="lg:col-span-5 space-y-6"
          >
            <Card className="glass-panel-gold animated-border overflow-hidden">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Target className="w-5 h-5 text-yellow-400" />
                  </motion.div>
                  <span className="gradient-text-gold">Configuration</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Market Type */}
                <div className="space-y-3">
                  <Label className="text-yellow-200/80">Market Type</Label>
                  <Tabs 
                    defaultValue="2" 
                    value={numOutcomes.toString()} 
                    onValueChange={(v) => setNumOutcomes(parseInt(v) as 2 | 3)}
                    className="w-full"
                  >
                    <TabsList className="w-full grid grid-cols-2 bg-black/40 p-1.5 rounded-xl">
                      <TabsTrigger 
                        value="2" 
                        className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-yellow-300 rounded-lg transition-all duration-300"
                        data-testid="tab-2way"
                      >
                        <AnimatedDice rolling={numOutcomes === 2} />
                        <span className="ml-2">2-Way</span>
                      </TabsTrigger>
                      <TabsTrigger 
                        value="3" 
                        className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500/20 data-[state=active]:to-purple-500/20 data-[state=active]:text-yellow-300 rounded-lg transition-all duration-300"
                        data-testid="tab-3way"
                      >
                        <AnimatedDice rolling={numOutcomes === 3} />
                        <span className="ml-2">3-Way</span>
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {/* Stake */}
                <div className="space-y-3">
                  <Label htmlFor="stake" className="text-yellow-200/80">Total Stake Amount</Label>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-purple-500 rounded-lg opacity-0 group-focus-within:opacity-50 blur transition duration-300" />
                    <div className="relative">
                      <NairaIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-yellow-500 text-lg" />
                      <Input 
                        id="stake"
                        type="number" 
                        value={totalStake}
                        onChange={(e) => setTotalStake(e.target.value)}
                        className="pl-10 bg-black/50 border-yellow-500/20 font-mono text-xl text-yellow-100 focus:border-yellow-500/50 transition-all"
                        placeholder="100.00"
                        data-testid="input-stake"
                      />
                    </div>
                  </div>
                </div>

                <Separator className="bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

                {/* Odds Inputs */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-yellow-200/80">Outcome Odds (Decimal)</Label>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleClear}
                      className="h-auto p-1.5 text-xs text-muted-foreground hover:text-yellow-400 hover:bg-yellow-500/10 transition-colors"
                      data-testid="button-reset"
                    >
                      <RefreshCcw className="w-3.5 h-3.5 mr-1" /> Reset
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {Array.from({ length: numOutcomes }).map((_, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-3 items-center group"
                      >
                        <motion.div 
                          className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500/20 to-purple-500/20 flex items-center justify-center text-sm font-mono text-yellow-300 shrink-0 border border-yellow-500/20"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {i + 1}
                        </motion.div>
                        <div className="relative flex-1 group">
                          <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-purple-500 rounded-lg opacity-0 group-focus-within:opacity-30 blur transition duration-300" />
                          <Input 
                            type="number"
                            step="0.01"
                            placeholder={`Odds for Outcome ${i + 1}`}
                            value={odds[i]}
                            onChange={(e) => handleOddsChange(i, e.target.value)}
                            className="relative bg-black/50 border-yellow-500/20 font-mono text-lg text-yellow-100 focus:border-yellow-500/50 transition-all"
                            data-testid={`input-odds-${i}`}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Calculating Indicator */}
                <AnimatePresence>
                  {isCalculating && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center justify-center gap-2 py-3 text-yellow-400"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Zap className="w-4 h-4" />
                      </motion.div>
                      <span className="text-sm">Calculating...</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Section */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-yellow-500/20 rounded-2xl bg-gradient-to-br from-yellow-500/5 to-purple-500/5 backdrop-blur-sm"
                >
                  <motion.div 
                    className="relative"
                    animate={{ 
                      y: [0, -10, 0],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-2xl animate-pulse" />
                    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-yellow-500/20 to-purple-500/20 flex items-center justify-center border border-yellow-500/20">
                      <TrendingUp className="w-12 h-12 text-yellow-500/50" />
                    </div>
                  </motion.div>
                  <motion.h3 
                    className="text-2xl font-display font-medium text-yellow-200/80 mt-6"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Ready to Calculate
                  </motion.h3>
                  <p className="text-muted-foreground max-w-sm mt-3">
                    Enter the decimal odds for all outcomes to discover arbitrage opportunities and calculate your optimal staking plan.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ type: "spring", stiffness: 100 }}
                  className="space-y-6"
                >
                  {/* Status Banner */}
                  <motion.div 
                    className={`relative p-6 rounded-2xl border overflow-hidden ${
                      result.hasArbitrage 
                        ? "bg-gradient-to-r from-green-500/10 to-cyan-500/10 border-green-500/30 victory-glow" 
                        : "bg-gradient-to-r from-red-500/10 to-orange-500/10 border-red-500/30"
                    }`}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    {result.hasArbitrage && (
                      <div className="absolute inset-0 shimmer" />
                    )}
                    
                    <div className="relative flex items-start gap-4">
                      <motion.div 
                        className={`p-4 rounded-xl ${
                          result.hasArbitrage 
                            ? "bg-green-500/20 text-green-400" 
                            : "bg-red-500/20 text-red-400"
                        }`}
                        initial={{ rotate: -180, scale: 0 }}
                        animate={{ rotate: 0, scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      >
                        {result.hasArbitrage 
                          ? <Trophy className="w-8 h-8" /> 
                          : <AlertTriangle className="w-8 h-8" />
                        }
                      </motion.div>
                      <div>
                        <motion.h2 
                          className={`text-3xl font-bold font-display ${
                            result.hasArbitrage 
                              ? "gradient-text-profit neon-green" 
                              : "text-red-400"
                          }`}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          {result.hasArbitrage ? "ARBITRAGE FOUND!" : "NO ARBITRAGE"}
                        </motion.h2>
                        <motion.p 
                          className="text-muted-foreground mt-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          {result.hasArbitrage 
                            ? "A guaranteed profit opportunity exists with these odds!" 
                            : `Total implied probability is ${(result.arbitragePercentage * 100).toFixed(2)}% (needs < 100%)`
                          }
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Card className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/20 overflow-hidden">
                        <CardContent className="pt-6 relative">
                          <div className="absolute top-2 right-2 text-purple-400/30">
                            <Target className="w-8 h-8" />
                          </div>
                          <div className="text-sm text-purple-300/80 mb-2">Arbitrage %</div>
                          <div className="text-3xl font-mono font-bold tracking-tight text-purple-200">
                            <AnimatedNumber 
                              value={result.arbitragePercentage} 
                              decimals={4} 
                            />
                          </div>
                          <div className="text-sm text-purple-400 mt-1">
                            (<AnimatedNumber value={result.arbitragePercentage * 100} decimals={2} suffix="%" />)
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Card className={`overflow-hidden ${
                        result.hasArbitrage 
                          ? "bg-gradient-to-br from-green-500/10 to-cyan-500/10 border-green-500/20" 
                          : "bg-gradient-to-br from-gray-500/10 to-gray-600/10 border-gray-500/20"
                      }`}>
                        <CardContent className="pt-6 relative">
                          <div className={`absolute top-2 right-2 ${result.hasArbitrage ? "text-green-400/30" : "text-gray-400/30"}`}>
                            <TrendingUp className="w-8 h-8" />
                          </div>
                          <div className={`text-sm mb-2 ${result.hasArbitrage ? "text-green-300/80" : "text-gray-400"}`}>
                            Profit Margin
                          </div>
                          <div className={`text-3xl font-mono font-bold tracking-tight ${
                            result.hasArbitrage ? "gradient-text-profit" : "text-gray-500"
                          }`}>
                            {result.hasArbitrage 
                              ? <AnimatedNumber value={result.profitMargin} decimals={2} prefix="+" suffix="%" />
                              : "0.00%"
                            }
                          </div>
                          <div className={`text-sm mt-1 ${result.hasArbitrage ? "text-green-400" : "text-gray-500"}`}>
                            Guaranteed
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                  
                  {/* Staking Plan */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card className="glass-panel-gold animated-border overflow-hidden">
                      <CardHeader className="pb-4 border-b border-yellow-500/10 bg-gradient-to-r from-yellow-500/5 to-transparent">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-yellow-400" />
                            <span className="gradient-text-gold">Optimal Staking Plan</span>
                          </CardTitle>
                          <div className="text-sm font-mono bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
                            <span className="text-yellow-200/60">Total:</span>{' '}
                            <span className="text-yellow-300">{formatCurrency(result.totalStake)}</span>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <div className="divide-y divide-yellow-500/10">
                        {result.outcomes.map((outcome, idx) => (
                          <motion.div 
                            key={idx} 
                            className="p-5 grid grid-cols-12 gap-4 items-center hover:bg-yellow-500/5 transition-all duration-300 group"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + idx * 0.1 }}
                          >
                            <div className="col-span-3">
                              <span className="text-xs font-semibold text-yellow-500/60 uppercase tracking-wider block mb-1">
                                Outcome {outcome.id}
                              </span>
                              <motion.span 
                                className="font-mono text-xl text-yellow-200"
                                whileHover={{ scale: 1.05 }}
                              >
                                @{outcome.odds.toFixed(2)}
                              </motion.span>
                            </div>
                            
                            <div className="col-span-1 flex justify-center">
                              <motion.div
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="text-yellow-500/30 group-hover:text-yellow-400/60 transition-colors"
                              >
                                <ArrowRight className="w-5 h-5" />
                              </motion.div>
                            </div>

                            <div className="col-span-4">
                              <span className="text-xs font-semibold text-yellow-500/60 uppercase tracking-wider block mb-1">
                                Stake Amount
                              </span>
                              <motion.div 
                                className="font-mono text-2xl font-bold text-yellow-100"
                                initial={{ scale: 1 }}
                                whileHover={{ scale: 1.02 }}
                              >
                                <AnimatedNumber value={outcome.stake} decimals={2} prefix="₦" />
                              </motion.div>
                            </div>

                            <div className="col-span-4 text-right">
                              <span className="text-xs font-semibold text-yellow-500/60 uppercase tracking-wider block mb-1">
                                If Wins
                              </span>
                              <span className={`font-mono text-xl ${
                                result.hasArbitrage ? "text-green-400 neon-green" : "text-muted-foreground"
                              }`}>
                                <AnimatedNumber value={outcome.return} decimals={2} prefix="₦" />
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      {/* Footer Summary */}
                      <motion.div 
                        className="p-5 bg-gradient-to-r from-yellow-500/10 via-purple-500/5 to-transparent border-t border-yellow-500/10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-yellow-200/60">Guaranteed Return</span>
                          <span className="font-mono font-bold text-xl text-yellow-200">
                            <AnimatedNumber value={result.guaranteedReturn} decimals={2} prefix="₦" />
                          </span>
                        </div>
                        <Separator className="bg-yellow-500/20 my-3" />
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-medium text-yellow-200/80">Net Profit</span>
                          <motion.span 
                            className={`font-mono font-bold text-2xl ${
                              result.netProfit > 0 ? "gradient-text-profit neon-green" : "text-red-400"
                            }`}
                            animate={result.hasArbitrage ? { scale: [1, 1.05, 1] } : {}}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            {result.netProfit > 0 ? "+" : ""}
                            <AnimatedNumber value={result.netProfit} decimals={2} prefix="₦" />
                          </motion.span>
                        </div>
                      </motion.div>
                    </Card>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Footer */}
        <motion.footer 
          className="mt-16 text-center text-muted-foreground/50 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p>Calculate with confidence. Bet responsibly.</p>
        </motion.footer>
      </div>
    </div>
  );
}
