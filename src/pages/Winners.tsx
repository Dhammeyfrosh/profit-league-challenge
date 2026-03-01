import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, Shield, CheckCircle2, Clock, DollarSign } from "lucide-react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";

const Winners = () => {
  const [winners, setWinners] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [winRes, auditRes] = await Promise.all([
      supabase.from("winners").select("*, competitions(title, year)").order("created_at", { ascending: false }).limit(50),
      supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(20),
    ]);
    if (winRes.data) setWinners(winRes.data);
    if (auditRes.data) setAuditLogs(auditRes.data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
            <Trophy className="h-4 w-4" />
            Transparent Results
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Winners & Transparency</h1>
          <p className="mt-3 text-muted-foreground">Full transparency on selection process and results</p>
        </motion.div>

        {/* Selection Process */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="mt-10 rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
            <Shield className="h-5 w-5 text-primary" /> Selection Process
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { step: "1", title: "Verify Profits", desc: "Official financial reports are verified from SEC/exchange filings" },
              { step: "2", title: "Identify Correct", desc: "All predictions matching the top-profit company are identified" },
              { step: "3", title: "Random Draw", desc: "10 winners randomly selected from correct predictors" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-primary-foreground font-bold">{s.step}</div>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Winners List */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="mt-6 rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
            <Trophy className="h-5 w-5 text-accent" /> Past Winners
          </h2>
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : winners.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No winners announced yet. Stay tuned!</p>
          ) : (
            <div className="space-y-3">
              {winners.map((w, i) => (
                <div key={w.id} className="flex items-center justify-between rounded-xl bg-muted/30 p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg gradient-gold text-accent-foreground text-sm font-bold">{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-foreground">Winner #{i + 1}</p>
                      <p className="text-xs text-muted-foreground">{w.competitions?.title} ({w.competitions?.year})</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">${w.prize_amount_cents ? (w.prize_amount_cents / 100).toLocaleString() : "TBD"}</p>
                    <p className="text-xs text-muted-foreground">{w.announced_at ? new Date(w.announced_at).toLocaleDateString() : "Pending"}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Public Audit Log */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="mt-6 rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-primary" /> Public Audit Log
          </h2>
          {auditLogs.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No audit entries yet.</p>
          ) : (
            <div className="space-y-2">
              {auditLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-3 rounded-lg bg-muted/20 p-3">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <div>
                    <p className="text-sm text-foreground">{log.action}</p>
                    <p className="text-xs text-muted-foreground">{log.entity_type} · {new Date(log.created_at).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Winners;
