import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Clock, Users, DollarSign, Lock, TrendingUp, CheckCircle2, Search, X, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { useCompetition } from "@/hooks/useCompetition";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Slider } from "@/components/ui/slider";

const Dashboard = () => {
  const { user } = useAuth();
  const { competition, totalParticipants, prizePool, userPrediction, userPayment, loading, refetch } = useCompetition();
  const navigate = useNavigate();

  // Prediction flow
  const [showPredictionModal, setShowPredictionModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [companies, setCompanies] = useState<any[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
  const [confidence, setConfidence] = useState(50);
  const [submitting, setSubmitting] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  // Countdown
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!competition?.predictions_close_at) return;
    const target = new Date(competition.predictions_close_at).getTime();
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [competition]);

  // Company search
  useEffect(() => {
    if (searchQuery.length < 2) { setCompanies([]); return; }
    const timeout = setTimeout(async () => {
      setSearchLoading(true);
      const { data } = await supabase
        .from("companies")
        .select("*")
        .eq("is_active", true)
        .or(`name.ilike.%${searchQuery}%,ticker.ilike.%${searchQuery}%`)
        .limit(10);
      setCompanies(data || []);
      setSearchLoading(false);
    }, 300);
    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const submitPrediction = async () => {
    if (!user || !selectedCompany || !competition) return;
    setSubmitting(true);
    const { error } = await supabase.from("predictions").insert({
      user_id: user.id,
      company_id: selectedCompany.id,
      competition_id: competition.id,
      confidence_score: confidence,
      is_locked: true,
      locked_at: new Date().toISOString(),
    });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Prediction locked! Good luck! 🎯");
      setShowPredictionModal(false);
      setSelectedCompany(null);
      refetch();
    }
    setSubmitting(false);
  };

  const hasEntered = !!userPayment;
  const hasPredicted = !!userPrediction;

  const countdownItems = [
    { label: "Days", value: String(countdown.days).padStart(2, "0") },
    { label: "Hours", value: String(countdown.hours).padStart(2, "0") },
    { label: "Minutes", value: String(countdown.minutes).padStart(2, "0") },
    { label: "Seconds", value: String(countdown.seconds).padStart(2, "0") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">{competition?.title || "Loading competition..."}</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: DollarSign, label: "Prize Pool", value: `$${(prizePool / 100).toLocaleString()}`, color: "text-primary" },
            { icon: Users, label: "Participants", value: totalParticipants.toLocaleString(), color: "text-primary" },
            { icon: Trophy, label: "Winners", value: String(competition?.winner_count || 10), color: "text-accent" },
            { icon: Clock, label: "Status", value: competition?.status === "open" ? "Open" : competition?.status || "—", color: "text-primary" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border/50 gradient-card p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Countdown */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Predictions Close In</h2>
            <div className="grid grid-cols-4 gap-3">
              {countdownItems.map((item) => (
                <div key={item.label} className="rounded-xl bg-muted/50 p-4 text-center">
                  <div className="text-3xl font-bold text-gradient-primary sm:text-4xl">{item.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Your Entry */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Your Entry</h2>
            {!user ? (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <AlertCircle className="h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Sign in to participate</p>
                <Button variant="hero" className="w-full" onClick={() => navigate("/auth")}>Sign In</Button>
              </div>
            ) : !hasEntered ? (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-7 w-7 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">Pay ${competition ? (competition.entry_fee_cents / 100).toFixed(2) : "2.00"} to enter</p>
                <Button variant="hero" className="w-full">
                  Enter for ${competition ? (competition.entry_fee_cents / 100).toFixed(2) : "2.00"}
                </Button>
              </div>
            ) : !hasPredicted ? (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <CheckCircle2 className="h-8 w-8 text-primary" />
                <p className="text-sm text-muted-foreground">Entry confirmed! Now make your prediction.</p>
                <Button variant="hero" className="w-full" onClick={() => setShowPredictionModal(true)}>
                  Make Prediction
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <Lock className="h-8 w-8 text-accent" />
                <p className="text-sm text-foreground font-medium">{userPrediction?.companies?.name || "Company"}</p>
                <p className="text-xs text-muted-foreground">
                  Locked {userPrediction?.locked_at ? new Date(userPrediction.locked_at).toLocaleString() : ""}
                </p>
                <p className="text-xs text-muted-foreground">Confidence: {userPrediction?.confidence_score || 50}%</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Prediction Modal */}
      <AnimatePresence>
        {showPredictionModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-foreground">Make Your Prediction</h2>
                <button onClick={() => setShowPredictionModal(false)}><X className="h-5 w-5 text-muted-foreground" /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-foreground">Search Company</Label>
                  <div className="relative mt-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name or ticker..."
                      className="pl-9 bg-muted/50 border-border/50"
                    />
                    {searchLoading && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />}
                  </div>

                  {companies.length > 0 && !selectedCompany && (
                    <div className="mt-2 max-h-48 overflow-y-auto rounded-lg border border-border/50 bg-card">
                      {companies.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => { setSelectedCompany(c); setSearchQuery(c.name); setCompanies([]); }}
                          className="w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors border-b border-border/30 last:border-0"
                        >
                          <p className="font-medium text-foreground text-sm">{c.country && `${c.country} `}{c.name}</p>
                          <p className="text-xs text-muted-foreground">{c.ticker} · {c.sector || "—"}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {selectedCompany && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-primary/5 border border-primary/20 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{selectedCompany.country} {selectedCompany.name}</p>
                        <p className="text-xs text-muted-foreground">{selectedCompany.ticker} · {selectedCompany.sector}</p>
                      </div>
                      <button onClick={() => { setSelectedCompany(null); setSearchQuery(""); }} className="text-muted-foreground hover:text-foreground">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                <div>
                  <Label className="text-foreground">Confidence Level: {confidence}%</Label>
                  <Slider
                    value={[confidence]}
                    onValueChange={(v) => setConfidence(v[0])}
                    min={10}
                    max={100}
                    step={5}
                    className="mt-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </div>

                <div className="rounded-lg bg-accent/5 border border-accent/20 p-3">
                  <p className="text-xs text-accent flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5" />
                    Your prediction will be permanently locked after submission.
                  </p>
                </div>

                <Button variant="hero" className="w-full" disabled={!selectedCompany || submitting} onClick={submitPrediction}>
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                  Lock Prediction
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
