import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import {
  Trophy, Plus, Trash2, Edit, Users, Building2, DollarSign,
  Settings, BarChart3, Crown, Save, X, AlertTriangle, Shield, FileText, Pause, Play
} from "lucide-react";
import { Navigate } from "react-router-dom";
import type { Tables } from "@/integrations/supabase/types";

type Competition = Tables<"competitions">;
type Company = Tables<"companies">;

const AuditLogTabInline = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [logLoading, setLogLoading] = useState(true);
  useEffect(() => {
    const fetchLogs = async () => {
      const { data } = await supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(50);
      if (data) setLogs(data);
      setLogLoading(false);
    };
    fetchLogs();
  }, []);
  return (
    <div className="mt-6 space-y-4">
      <h2 className="text-lg font-semibold text-foreground flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Audit Log</h2>
      {logLoading ? <p className="text-muted-foreground">Loading...</p> : logs.length === 0 ? (
        <p className="text-muted-foreground text-sm">No audit entries yet.</p>
      ) : (
        <div className="space-y-2">
          {logs.map((log) => (
            <div key={log.id} className="rounded-xl border border-border/50 gradient-card p-3 shadow-card flex items-start gap-3">
              <Shield className="h-4 w-4 mt-0.5 text-primary shrink-0" />
              <div>
                <p className="text-sm text-foreground font-medium">{log.action}</p>
                <p className="text-xs text-muted-foreground">{log.entity_type} · {new Date(log.created_at).toLocaleString()}</p>
                {log.details && <pre className="mt-1 text-xs text-muted-foreground overflow-x-auto">{JSON.stringify(log.details, null, 2)}</pre>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AdminPanel = () => {
  const { user, isAdmin, loading } = useAuth();
  const [tab, setTab] = useState<"competitions" | "companies" | "winners" | "audit">("competitions");
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Competition form
  const [showCompForm, setShowCompForm] = useState(false);
  const [editComp, setEditComp] = useState<Competition | null>(null);
  const [compTitle, setCompTitle] = useState("");
  const [compYear, setCompYear] = useState(new Date().getFullYear());
  const [compFee, setCompFee] = useState(200);
  const [compStatus, setCompStatus] = useState("draft");
  const [compCloseAt, setCompCloseAt] = useState("");
  const [compWinners, setCompWinners] = useState(10);

  // Company form
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [editCompany, setEditCompany] = useState<Company | null>(null);
  const [coName, setCoName] = useState("");
  const [coTicker, setCoTicker] = useState("");
  const [coCountry, setCoCountry] = useState("");
  const [coSector, setCoSector] = useState("");
  const [coProfit, setCoProfit] = useState("");
  const [coProfitYear, setCoProfitYear] = useState("");

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin]);

  const fetchData = async () => {
    setLoadingData(true);
    const [compRes, coRes] = await Promise.all([
      supabase.from("competitions").select("*").order("year", { ascending: false }),
      supabase.from("companies").select("*").order("name"),
    ]);
    if (compRes.data) setCompetitions(compRes.data);
    if (coRes.data) setCompanies(coRes.data);
    setLoadingData(false);
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-background"><p className="text-muted-foreground">Loading...</p></div>;
  if (!user || !isAdmin) return <Navigate to="/" replace />;

  const resetCompForm = () => {
    setCompTitle(""); setCompYear(new Date().getFullYear()); setCompFee(200);
    setCompStatus("draft"); setCompCloseAt(""); setCompWinners(10);
    setEditComp(null); setShowCompForm(false);
  };

  const openEditComp = (c: Competition) => {
    setEditComp(c); setCompTitle(c.title); setCompYear(c.year);
    setCompFee(c.entry_fee_cents); setCompStatus(c.status);
    setCompCloseAt(c.predictions_close_at?.slice(0, 16) || "");
    setCompWinners(c.winner_count); setShowCompForm(true);
  };

  const saveCompetition = async () => {
    const data = {
      title: compTitle, year: compYear, entry_fee_cents: compFee,
      status: compStatus, predictions_close_at: compCloseAt || null,
      winner_count: compWinners,
    };
    if (editComp) {
      const { error } = await supabase.from("competitions").update(data).eq("id", editComp.id);
      if (error) { toast.error(error.message); return; }
      toast.success("Competition updated!");
    } else {
      const { error } = await supabase.from("competitions").insert(data);
      if (error) { toast.error(error.message); return; }
      toast.success("Competition created!");
    }
    resetCompForm(); fetchData();
  };

  const deleteCompetition = async (id: string) => {
    if (!confirm("Delete this competition?")) return;
    const { error } = await supabase.from("competitions").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted!"); fetchData(); }
  };

  const resetCompanyForm = () => {
    setCoName(""); setCoTicker(""); setCoCountry(""); setCoSector("");
    setCoProfit(""); setCoProfitYear(""); setEditCompany(null); setShowCompanyForm(false);
  };

  const openEditCompany = (c: Company) => {
    setEditCompany(c); setCoName(c.name); setCoTicker(c.ticker || "");
    setCoCountry(c.country || ""); setCoSector(c.sector || "");
    setCoProfit(c.verified_net_profit_cents?.toString() || "");
    setCoProfitYear(c.profit_year?.toString() || ""); setShowCompanyForm(true);
  };

  const saveCompany = async () => {
    const data = {
      name: coName, ticker: coTicker || null, country: coCountry || null,
      sector: coSector || null,
      verified_net_profit_cents: coProfit ? parseInt(coProfit) : null,
      profit_year: coProfitYear ? parseInt(coProfitYear) : null,
    };
    if (editCompany) {
      const { error } = await supabase.from("companies").update(data).eq("id", editCompany.id);
      if (error) { toast.error(error.message); return; }
      toast.success("Company updated!");
    } else {
      const { error } = await supabase.from("companies").insert(data);
      if (error) { toast.error(error.message); return; }
      toast.success("Company added!");
    }
    resetCompanyForm(); fetchData();
  };

  const deleteCompany = async (id: string) => {
    if (!confirm("Delete this company?")) return;
    const { error } = await supabase.from("companies").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted!"); fetchData(); }
  };

  const triggerWinnerSelection = async (competitionId: string) => {
    if (!confirm("Select winners for this competition? This will randomly pick from correct predictors.")) return;

    // Find the company with the highest verified profit for this competition year
    const comp = competitions.find(c => c.id === competitionId);
    if (!comp) return;

    const { data: topCompany } = await supabase
      .from("companies")
      .select("id")
      .eq("profit_year", comp.year)
      .not("verified_net_profit_cents", "is", null)
      .order("verified_net_profit_cents", { ascending: false })
      .limit(1)
      .single();

    if (!topCompany) {
      toast.error("No verified profits found for this year. Upload profit data first.");
      return;
    }

    // Get correct predictors
    const { data: correctPredictions } = await supabase
      .from("predictions")
      .select("user_id")
      .eq("competition_id", competitionId)
      .eq("company_id", topCompany.id);

    if (!correctPredictions || correctPredictions.length === 0) {
      toast.error("No correct predictions found.");
      return;
    }

    // Randomly select winners
    const shuffled = correctPredictions.sort(() => Math.random() - 0.5);
    const winnerCount = Math.min(comp.winner_count, shuffled.length);
    const selectedWinners = shuffled.slice(0, winnerCount);

    // Calculate prize per winner (simplified)
    const { count } = await supabase
      .from("payments")
      .select("*", { count: "exact", head: true })
      .eq("competition_id", competitionId)
      .eq("status", "completed");

    const totalPool = (count || 0) * comp.entry_fee_cents;
    const prizePerWinner = Math.floor(totalPool / winnerCount);

    // Insert winners
    const winnersToInsert = selectedWinners.map(p => ({
      user_id: p.user_id,
      competition_id: competitionId,
      prize_amount_cents: prizePerWinner,
      announced_at: new Date().toISOString(),
    }));

    const { error } = await supabase.from("winners").insert(winnersToInsert);
    if (error) {
      toast.error(error.message);
      return;
    }

    // Update competition status
    await supabase.from("competitions").update({
      status: "completed",
      results_announced_at: new Date().toISOString()
    }).eq("id", competitionId);

    toast.success(`${winnerCount} winners selected!`);
    fetchData();
  };

  const addAuditLog = async (action: string, entityType: string, entityId?: string, details?: any) => {
    if (!user) return;
    await supabase.from("audit_logs").insert({
      admin_id: user.id,
      action,
      entity_type: entityType,
      entity_id: entityId || null,
      details: details || null,
    });
  };

  const toggleCompetitionPause = async (comp: Competition) => {
    const newStatus = comp.status === "open" ? "closed" : "open";
    const { error } = await supabase.from("competitions").update({ status: newStatus }).eq("id", comp.id);
    if (error) toast.error(error.message);
    else {
      await addAuditLog(`Competition ${newStatus === "closed" ? "paused" : "resumed"}`, "competition", comp.id);
      toast.success(`Competition ${newStatus === "closed" ? "paused" : "resumed"}!`);
      fetchData();
    }
  };

  const tabs = [
    { id: "competitions" as const, label: "Competitions", icon: Trophy },
    { id: "companies" as const, label: "Companies", icon: Building2 },
    { id: "winners" as const, label: "Winners", icon: Crown },
    { id: "audit" as const, label: "Audit Log", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <Settings className="h-6 w-6 text-accent" />
            <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <p className="text-muted-foreground">Manage competitions, companies, and winners.</p>
        </motion.div>

        {/* Tabs */}
        <div className="mt-8 flex gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                tab === t.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Competitions Tab */}
        {tab === "competitions" && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Competitions</h2>
              <Button variant="hero" size="sm" onClick={() => { resetCompForm(); setShowCompForm(true); }}>
                <Plus className="h-4 w-4" /> New Competition
              </Button>
            </div>

            {showCompForm && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">{editComp ? "Edit" : "New"} Competition</h3>
                  <button onClick={resetCompForm}><X className="h-5 w-5 text-muted-foreground" /></button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><Label className="text-foreground">Title</Label><Input value={compTitle} onChange={e => setCompTitle(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Year</Label><Input type="number" value={compYear} onChange={e => setCompYear(parseInt(e.target.value))} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Entry Fee (cents)</Label><Input type="number" value={compFee} onChange={e => setCompFee(parseInt(e.target.value))} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Status</Label>
                    <select value={compStatus} onChange={e => setCompStatus(e.target.value)}
                      className="mt-1 w-full rounded-md bg-muted/50 border border-border/50 px-3 py-2 text-sm text-foreground">
                      <option value="draft">Draft</option><option value="open">Open</option>
                      <option value="closed">Closed</option><option value="completed">Completed</option>
                    </select>
                  </div>
                  <div><Label className="text-foreground">Predictions Close At</Label><Input type="datetime-local" value={compCloseAt} onChange={e => setCompCloseAt(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Winner Count</Label><Input type="number" value={compWinners} onChange={e => setCompWinners(parseInt(e.target.value))} className="mt-1 bg-muted/50 border-border/50" /></div>
                </div>
                <Button variant="hero" onClick={saveCompetition}><Save className="h-4 w-4" /> Save</Button>
              </motion.div>
            )}

            {loadingData ? <p className="text-muted-foreground">Loading...</p> : competitions.map(c => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-border/50 gradient-card p-4 shadow-card">
                <div>
                  <p className="font-medium text-foreground">{c.title}</p>
                  <p className="text-xs text-muted-foreground">Year: {c.year} · Fee: ${(c.entry_fee_cents / 100).toFixed(2)} · Winners: {c.winner_count}</p>
                  <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                    c.status === "open" ? "bg-primary/10 text-primary" :
                    c.status === "completed" ? "bg-accent/10 text-accent" :
                    "bg-muted text-muted-foreground"
                  }`}>{c.status}</span>
                </div>
                <div className="flex gap-2">
                  {c.status === "closed" && (
                    <Button variant="gold" size="sm" onClick={() => triggerWinnerSelection(c.id)}>
                      <Crown className="h-4 w-4" /> Select Winners
                    </Button>
                  )}
                  {(c.status === "open" || c.status === "closed") && (
                    <Button variant="ghost" size="sm" onClick={() => toggleCompetitionPause(c)}>
                      {c.status === "open" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" onClick={() => openEditComp(c)}><Edit className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteCompetition(c.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Companies Tab */}
        {tab === "companies" && (
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Companies</h2>
              <Button variant="hero" size="sm" onClick={() => { resetCompanyForm(); setShowCompanyForm(true); }}>
                <Plus className="h-4 w-4" /> Add Company
              </Button>
            </div>

            {showCompanyForm && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">{editCompany ? "Edit" : "Add"} Company</h3>
                  <button onClick={resetCompanyForm}><X className="h-5 w-5 text-muted-foreground" /></button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div><Label className="text-foreground">Name</Label><Input value={coName} onChange={e => setCoName(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Ticker</Label><Input value={coTicker} onChange={e => setCoTicker(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Country</Label><Input value={coCountry} onChange={e => setCoCountry(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Sector</Label><Input value={coSector} onChange={e => setCoSector(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Verified Net Profit (cents)</Label><Input type="number" value={coProfit} onChange={e => setCoProfit(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                  <div><Label className="text-foreground">Profit Year</Label><Input type="number" value={coProfitYear} onChange={e => setCoProfitYear(e.target.value)} className="mt-1 bg-muted/50 border-border/50" /></div>
                </div>
                <Button variant="hero" onClick={saveCompany}><Save className="h-4 w-4" /> Save</Button>
              </motion.div>
            )}

            {loadingData ? <p className="text-muted-foreground">Loading...</p> : companies.map(c => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-border/50 gradient-card p-4 shadow-card">
                <div>
                  <p className="font-medium text-foreground">{c.name} {c.ticker && <span className="text-muted-foreground">({c.ticker})</span>}</p>
                  <p className="text-xs text-muted-foreground">
                    {c.country && `${c.country} · `}{c.sector && `${c.sector} · `}
                    {c.verified_net_profit_cents ? `Profit: $${(c.verified_net_profit_cents / 100).toLocaleString()} (${c.profit_year})` : "No verified profit"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => openEditCompany(c)}><Edit className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteCompany(c.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Winners Tab */}
        {tab === "winners" && (
          <div className="mt-6 space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Winner Selection</h2>
            <p className="text-sm text-muted-foreground">
              To select winners: 1) Upload verified profits for companies, 2) Close the competition, 3) Click "Select Winners".
            </p>
            {competitions.filter(c => c.status === "closed" || c.status === "completed").map(c => (
              <div key={c.id} className="rounded-xl border border-border/50 gradient-card p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{c.title} ({c.year})</p>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                      c.status === "completed" ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
                    }`}>{c.status}</span>
                  </div>
                  {c.status === "closed" && (
                    <Button variant="gold" size="sm" onClick={() => triggerWinnerSelection(c.id)}>
                      <Crown className="h-4 w-4" /> Select Winners
                    </Button>
                  )}
                </div>
              </div>
            ))}
            {competitions.filter(c => c.status === "closed" || c.status === "completed").length === 0 && (
              <p className="text-muted-foreground text-sm">No closed or completed competitions yet.</p>
            )}
          </div>
        )}

        {/* Audit Log Tab */}
        {tab === "audit" && (
          <AuditLogTabInline />
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
