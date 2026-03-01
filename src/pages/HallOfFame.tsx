import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Crown, Trophy, Target, Flame, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";

const HallOfFame = () => {
  const [topPredictors, setTopPredictors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("display_name, country, credibility_score, total_predictions, correct_predictions, prediction_streak")
        .gt("total_predictions", 0)
        .order("credibility_score", { ascending: false })
        .limit(20);
      if (data) setTopPredictors(data);
      setLoading(false);
    };
    fetch();
  }, []);

  const getRankStyle = (i: number) => {
    if (i === 0) return "gradient-gold text-accent-foreground";
    if (i === 1) return "bg-muted-foreground/20 text-foreground";
    if (i === 2) return "bg-accent/20 text-accent";
    return "bg-muted text-muted-foreground";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
            <Crown className="h-4 w-4" />
            Top Predictors
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Hall of Fame</h1>
          <p className="mt-3 text-muted-foreground">The best financial analysts on ProfitLeague</p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {loading ? (
            <p className="text-muted-foreground text-center py-8">Loading...</p>
          ) : topPredictors.length === 0 ? (
            <div className="text-center py-16">
              <Star className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">No top predictors yet. Make your first prediction!</p>
            </div>
          ) : (
            topPredictors.map((p, i) => {
              const accuracy = p.total_predictions > 0 ? Math.round((p.correct_predictions / p.total_predictions) * 100) : 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-4 rounded-2xl border border-border/50 gradient-card p-4 shadow-card"
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${getRankStyle(i)}`}>
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{p.display_name || "Anonymous"}</p>
                    <p className="text-xs text-muted-foreground">{p.country || "Global"}</p>
                  </div>
                  <div className="flex items-center gap-4 text-right text-sm">
                    <div>
                      <p className="font-bold text-primary">{accuracy}%</p>
                      <p className="text-xs text-muted-foreground">accuracy</p>
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{p.total_predictions}</p>
                      <p className="text-xs text-muted-foreground">predictions</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Flame className="h-4 w-4 text-accent" />
                      <span className="font-bold text-accent">{p.prediction_streak}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default HallOfFame;
