import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Archive, Trophy, Users, DollarSign } from "lucide-react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";

const History = () => {
  const [competitions, setCompetitions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("competitions")
        .select("*")
        .in("status", ["completed", "closed", "open"])
        .order("year", { ascending: false });
      if (data) setCompetitions(data);
      setLoading(false);
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Archive className="h-7 w-7 text-primary" /> Competition History
          </h1>
          <p className="mt-1 text-muted-foreground">Archive of all past and current competitions</p>
        </motion.div>

        <div className="mt-8 space-y-4">
          {loading ? (
            <p className="text-muted-foreground text-center py-8">Loading...</p>
          ) : competitions.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No competitions yet.</p>
          ) : (
            competitions.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{c.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Year: {c.year} · Entry: ${(c.entry_fee_cents / 100).toFixed(2)} · Winners: {c.winner_count}
                    </p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    c.status === "completed" ? "bg-accent/10 text-accent" :
                    c.status === "open" ? "bg-primary/10 text-primary" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {c.status}
                  </span>
                </div>
                {c.results_announced_at && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Results announced: {new Date(c.results_announced_at).toLocaleDateString()}
                  </p>
                )}
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
