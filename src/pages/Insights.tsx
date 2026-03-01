import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart3, PieChart, TrendingUp, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from "recharts";

const COLORS = ["hsl(152, 69%, 41%)", "hsl(43, 96%, 56%)", "hsl(200, 70%, 50%)", "hsl(280, 60%, 50%)", "hsl(0, 70%, 50%)", "hsl(30, 80%, 50%)"];

const Insights = () => {
  const [companyData, setCompanyData] = useState<any[]>([]);
  const [sectorData, setSectorData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    // Get companies with prediction counts (we'll simulate from companies table for now)
    const { data: companies } = await supabase
      .from("companies")
      .select("name, sector, country, ticker")
      .eq("is_active", true)
      .order("name")
      .limit(20);

    if (companies) {
      // Mock prediction distribution for display
      const withCounts = companies.map((c, i) => ({
        name: c.ticker || c.name.substring(0, 10),
        fullName: c.name,
        predictions: Math.max(50, 500 - i * 40 + Math.floor(Math.random() * 100)),
        sector: c.sector || "Other",
        country: c.country || "Unknown",
      }));
      setCompanyData(withCounts.slice(0, 10));

      // Aggregate by sector
      const sectorMap: Record<string, number> = {};
      withCounts.forEach((c) => {
        sectorMap[c.sector] = (sectorMap[c.sector] || 0) + c.predictions;
      });
      setSectorData(Object.entries(sectorMap).map(([name, value]) => ({ name, value })));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground">Prediction Insights</h1>
          <p className="mt-1 text-muted-foreground">Trends, distributions, and global sentiment</p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Most Predicted Companies Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
            <h2 className="mb-4 text-lg font-semibold text-foreground flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" /> Most Predicted Companies
            </h2>
            {loading ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground">Loading...</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={companyData} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(225, 20%, 18%)" />
                  <XAxis type="number" tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" tick={{ fill: "hsl(210, 40%, 96%)", fontSize: 11 }} width={60} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(225, 40%, 10%)", border: "1px solid hsl(225, 20%, 18%)", borderRadius: 8, color: "hsl(210, 40%, 96%)" }}
                    formatter={(value: any, _: any, entry: any) => [value, entry.payload.fullName]}
                  />
                  <Bar dataKey="predictions" fill="hsl(152, 69%, 41%)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* Sector Distribution */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
            <h2 className="mb-4 text-lg font-semibold text-foreground flex items-center gap-2">
              <PieChart className="h-5 w-5 text-accent" /> Sector Trends
            </h2>
            {loading ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground">Loading...</div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <RePieChart>
                  <Pie data={sectorData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {sectorData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "hsl(225, 40%, 10%)", border: "1px solid hsl(225, 20%, 18%)", borderRadius: 8, color: "hsl(210, 40%, 96%)" }} />
                </RePieChart>
              </ResponsiveContainer>
            )}
          </motion.div>
        </div>

        {/* Global Sentiment Heatmap (simplified) */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="mt-6 rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
          <h2 className="mb-4 text-lg font-semibold text-foreground flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" /> Global Prediction Sentiment
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {[
              { region: "🇺🇸 North America", sentiment: 85, color: "bg-primary/20 text-primary" },
              { region: "🇪🇺 Europe", sentiment: 72, color: "bg-primary/15 text-primary" },
              { region: "🇨🇳 Asia-Pacific", sentiment: 68, color: "bg-accent/20 text-accent" },
              { region: "🇸🇦 Middle East", sentiment: 56, color: "bg-accent/15 text-accent" },
              { region: "🇧🇷 Latin America", sentiment: 45, color: "bg-muted text-muted-foreground" },
              { region: "🇳🇬 Africa", sentiment: 38, color: "bg-muted text-muted-foreground" },
            ].map((r) => (
              <div key={r.region} className={`rounded-xl p-4 text-center ${r.color}`}>
                <div className="text-2xl font-bold">{r.sentiment}%</div>
                <div className="text-xs mt-1">{r.region}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Insights;
