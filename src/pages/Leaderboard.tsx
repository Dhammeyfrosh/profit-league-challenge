import { motion } from "framer-motion";
import { Globe, Trophy, TrendingUp, Users } from "lucide-react";
import Navbar from "@/components/Navbar";

const companyLeaderboard = [
  { rank: 1, company: "Apple Inc.", ticker: "AAPL", country: "🇺🇸", predictions: 3420, share: 27.4 },
  { rank: 2, company: "Saudi Aramco", ticker: "2222.SR", country: "🇸🇦", predictions: 2890, share: 23.2 },
  { rank: 3, company: "Berkshire Hathaway", ticker: "BRK.A", country: "🇺🇸", predictions: 1950, share: 15.6 },
  { rank: 4, company: "JPMorgan Chase", ticker: "JPM", country: "🇺🇸", predictions: 1640, share: 13.2 },
  { rank: 5, company: "Microsoft", ticker: "MSFT", country: "🇺🇸", predictions: 1580, share: 12.7 },
  { rank: 6, company: "ICBC", ticker: "1398.HK", country: "🇨🇳", predictions: 1200, share: 9.6 },
  { rank: 7, company: "Alphabet", ticker: "GOOGL", country: "🇺🇸", predictions: 980, share: 7.9 },
  { rank: 8, company: "ExxonMobil", ticker: "XOM", country: "🇺🇸", predictions: 870, share: 7.0 },
];

const countryStats = [
  { country: "🇺🇸 United States", participants: 4200, percentage: 34 },
  { country: "🇬🇧 United Kingdom", participants: 1890, percentage: 15 },
  { country: "🇮🇳 India", participants: 1560, percentage: 13 },
  { country: "🇳🇬 Nigeria", participants: 980, percentage: 8 },
  { country: "🇩🇪 Germany", participants: 760, percentage: 6 },
  { country: "🇧🇷 Brazil", participants: 640, percentage: 5 },
];

const Leaderboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground">Leaderboard</h1>
          <p className="mt-1 text-muted-foreground">Live prediction stats & global participation</p>
        </motion.div>

        {/* Summary */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: TrendingUp, label: "Top Predicted", value: "Apple Inc.", sub: "3,420 predictions" },
            { icon: Globe, label: "Countries", value: "85+", sub: "Global participation" },
            { icon: Users, label: "Total Players", value: "12,480", sub: "And growing" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border/50 gradient-card p-5 shadow-card"
            >
              <item.icon className="mb-2 h-5 w-5 text-primary" />
              <p className="text-xl font-bold text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Company Leaderboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card lg:col-span-3"
          >
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Trophy className="h-5 w-5 text-accent" />
              Most Predicted Companies
            </h2>
            <div className="space-y-2">
              {companyLeaderboard.map((item) => (
                <div
                  key={item.ticker}
                  className="flex items-center gap-4 rounded-xl bg-muted/30 p-3 transition-colors hover:bg-muted/50"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                      item.rank <= 3
                        ? "gradient-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-foreground">
                      {item.country} {item.company}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.ticker}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{item.predictions.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{item.share}%</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Country Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card lg:col-span-2"
          >
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <Globe className="h-5 w-5 text-primary" />
              Participation by Country
            </h2>
            <div className="space-y-4">
              {countryStats.map((item) => (
                <div key={item.country}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-foreground">{item.country}</span>
                    <span className="text-muted-foreground">{item.participants.toLocaleString()}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full rounded-full gradient-primary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
