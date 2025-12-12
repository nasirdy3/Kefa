import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, DollarSign, TrendingUp, AlertTriangle, ArrowRight, Percent, RefreshCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import background from "@assets/generated_images/dark_abstract_financial_data_stream_background.png";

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

// --- Main Component ---
export default function ArbitrageCalculator() {
  // State
  const [numOutcomes, setNumOutcomes] = useState<2 | 3>(2);
  const [odds, setOdds] = useState<string[]>(["", "", ""]); // Keep as strings for input handling
  const [totalStake, setTotalStake] = useState<string>("100");
  const [result, setResult] = useState<CalculationResult | null>(null);

  // Handlers
  const handleOddsChange = (index: number, value: string) => {
    const newOdds = [...odds];
    newOdds[index] = value;
    setOdds(newOdds);
  };

  const handleClear = () => {
    setOdds(["", "", ""]);
    setResult(null);
  };

  // Calculation Logic
  useEffect(() => {
    const activeOdds = odds.slice(0, numOutcomes);
    
    // Validate inputs: all must be valid numbers > 1
    const validOdds = activeOdds.every(o => !isNaN(parseFloat(o)) && parseFloat(o) > 1);
    const validStake = !isNaN(parseFloat(totalStake)) && parseFloat(totalStake) > 0;

    if (!validOdds || !validStake) {
      setResult(null);
      return;
    }

    const numericOdds = activeOdds.map(parseFloat);
    const stake = parseFloat(totalStake);

    // 1. Calculate Implied Probabilities (P = 1 / Odd)
    const impliedProbs = numericOdds.map(odd => 1 / odd);

    // 2. Calculate Arbitrage Percentage (Sum of P)
    const arbitragePercentage = impliedProbs.reduce((a, b) => a + b, 0);

    // 3. Staking Plan
    // Stake_i = (Total_Stake * Implied_Prob_i) / Arbitrage_Percentage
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

    // 4. Guaranteed Return & Profit
    // Since math is perfect, return should be same for all, take first one or average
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

  }, [odds, numOutcomes, totalStake]);

  // Visual Helpers
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  
  const formatPercent = (val: number) => 
    `${val.toFixed(2)}%`;

  const formatDec = (val: number) => val.toFixed(4);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-hidden selection:bg-primary/20 selection:text-primary">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 container max-w-4xl mx-auto px-4 py-12 lg:py-20">
        
        {/* Header */}
        <header className="mb-12 text-center space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center p-3 rounded-2xl bg-primary/10 text-primary mb-4 ring-1 ring-primary/20"
          >
            <Calculator className="w-8 h-8" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70"
          >
            Sports Arbitrage Calculator
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Identify sure bets and calculate optimal staking plans across multiple bookmakers.
          </motion.p>
        </header>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 space-y-6"
          >
            <Card className="glass-panel border-white/10 shadow-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary rounded-full"/>
                  Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Market Type */}
                <div className="space-y-3">
                  <Label>Market Type</Label>
                  <Tabs 
                    defaultValue="2" 
                    value={numOutcomes.toString()} 
                    onValueChange={(v) => setNumOutcomes(parseInt(v) as 2 | 3)}
                    className="w-full"
                  >
                    <TabsList className="w-full grid grid-cols-2 bg-secondary/50 p-1">
                      <TabsTrigger value="2" className="data-[state=active]:bg-background">2-Way (e.g., Tennis)</TabsTrigger>
                      <TabsTrigger value="3" className="data-[state=active]:bg-background">3-Way (e.g., Football)</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {/* Stake */}
                <div className="space-y-3">
                  <Label htmlFor="stake">Total Stake Amount</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      id="stake"
                      type="number" 
                      value={totalStake}
                      onChange={(e) => setTotalStake(e.target.value)}
                      className="pl-9 bg-background/50 border-white/10 font-mono text-lg"
                      placeholder="100.00"
                    />
                  </div>
                </div>

                <Separator className="bg-white/10" />

                {/* Odds Inputs */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Outcome Odds (Decimal)</Label>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleClear}
                      className="h-auto p-0 text-xs text-muted-foreground hover:text-white"
                    >
                      <RefreshCcw className="w-3 h-3 mr-1" /> Reset
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {Array.from({ length: numOutcomes }).map((_, i) => (
                      <div key={i} className="flex gap-3 items-center">
                         <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-mono text-muted-foreground shrink-0 border border-white/5">
                            {i + 1}
                         </div>
                         <Input 
                            type="number"
                            step="0.01"
                            placeholder={`Outcome ${i + 1} Odds`}
                            value={odds[i]}
                            onChange={(e) => handleOddsChange(i, e.target.value)}
                            className="bg-background/50 border-white/10 font-mono"
                            data-testid={`input-odds-${i}`}
                          />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Section */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-white/10 rounded-xl bg-white/[0.02]"
                >
                  <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                    <TrendingUp className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  <h3 className="text-xl font-medium text-muted-foreground">Ready to Calculate</h3>
                  <p className="text-sm text-muted-foreground/60 max-w-xs mt-2">
                    Enter the odds for all outcomes to see the arbitrage analysis and staking plan.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  {/* Status Banner */}
                  <div className={`p-6 rounded-xl border ${
                    result.hasArbitrage 
                      ? "bg-primary/10 border-primary/20" 
                      : "bg-destructive/10 border-destructive/20"
                  }`}>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-full ${
                         result.hasArbitrage ? "bg-primary/20 text-primary" : "bg-destructive/20 text-destructive"
                      }`}>
                        {result.hasArbitrage ? <TrendingUp className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                      </div>
                      <div>
                        <h2 className={`text-2xl font-bold font-display ${
                          result.hasArbitrage ? "text-primary" : "text-destructive"
                        }`}>
                          {result.hasArbitrage ? "ARBITRAGE FOUND!" : "NO ARBITRAGE FOUND"}
                        </h2>
                        <p className="text-muted-foreground mt-1">
                          {result.hasArbitrage 
                            ? "A guaranteed profit opportunity exists with these odds." 
                            : `The total arbitrage percentage is ${formatPercent(result.arbitragePercentage * 100)} (must be < 100%).`
                          }
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-card/50 border-white/5">
                      <CardContent className="pt-6">
                        <div className="text-sm text-muted-foreground mb-1">Arbitrage %</div>
                        <div className="text-2xl font-mono font-bold tracking-tight">
                          {formatDec(result.arbitragePercentage)}
                          <span className="text-sm text-muted-foreground ml-2 font-sans">
                            ({formatPercent(result.arbitragePercentage * 100)})
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className={`border-white/5 ${result.hasArbitrage ? "bg-primary/5" : "bg-card/50"}`}>
                      <CardContent className="pt-6">
                        <div className="text-sm text-muted-foreground mb-1">Guaranteed Profit</div>
                        <div className={`text-2xl font-mono font-bold tracking-tight ${
                          result.hasArbitrage ? "text-primary" : "text-muted-foreground"
                        }`}>
                          {result.hasArbitrage ? `+${formatPercent(result.profitMargin)}` : "0.00%"}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Staking Plan (Only show if Arb found, or maybe show hypotheticals even if loss? 
                     User prompt implies showing staking plan is key part of "Arbitrage Found" section. 
                     For "No Arb", it just says show message. But showing the math is helpful context.)
                     Let's show it always but dimmed if no arb, to explain why it fails.
                  */}
                  
                  <Card className="glass-panel border-white/10 overflow-hidden">
                    <CardHeader className="pb-4 border-b border-white/5 bg-white/[0.02]">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Optimal Staking Plan</CardTitle>
                        <div className="text-sm font-mono text-muted-foreground">
                          Total Stake: <span className="text-foreground">{formatCurrency(result.totalStake)}</span>
                        </div>
                      </div>
                    </CardHeader>
                    <div className="divide-y divide-white/5">
                      {result.outcomes.map((outcome, idx) => (
                        <div key={idx} className="p-4 grid grid-cols-12 gap-4 items-center hover:bg-white/[0.02] transition-colors group">
                          <div className="col-span-3">
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Outcome {outcome.id}</span>
                            <span className="font-mono text-lg">@{outcome.odds.toFixed(2)}</span>
                          </div>
                          
                          <div className="col-span-1 flex justify-center text-muted-foreground/30">
                            <ArrowRight className="w-4 h-4 group-hover:text-primary/50 transition-colors" />
                          </div>

                          <div className="col-span-4">
                            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Stake Amount</span>
                            <div className="flex items-baseline gap-1">
                              <span className="font-mono text-xl font-bold text-foreground">
                                {formatCurrency(outcome.stake)}
                              </span>
                            </div>
                          </div>

                          <div className="col-span-4 text-right">
                             <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Potential Return</span>
                             <span className={`font-mono ${result.hasArbitrage ? "text-primary" : "text-muted-foreground"}`}>
                               {formatCurrency(outcome.return)}
                             </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Footer Summary */}
                    <div className="p-4 bg-white/[0.02] border-t border-white/5">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total Guaranteed Return</span>
                        <span className="font-mono font-bold text-lg">{formatCurrency(result.guaranteedReturn)}</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm text-muted-foreground">Net Profit / Loss</span>
                        <span className={`font-mono font-bold text-lg ${
                          result.netProfit > 0 ? "text-primary" : "text-destructive"
                        }`}>
                          {result.netProfit > 0 ? "+" : ""}{formatCurrency(result.netProfit)}
                        </span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
