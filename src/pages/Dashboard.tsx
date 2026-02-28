import { motion } from "framer-motion";
import { Trophy, Clock, Users, DollarSign, Lock, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

const countdownItems = [
  { label: "Days", value: "284" },
  { label: "Hours", value: "06" },
  { label: "Minutes", value: "42" },
  { label: "Seconds", value: "18" },
];

const topPredictions = [
  { company: "Apple Inc.", ticker: "AAPL", predictions: 3420, country: "🇺🇸" },
  { company: "Saudi Aramco", ticker: "2222.SR", predictions: 2890, country: "🇸🇦" },
  { company: "Berkshire Hathaway", ticker: "BRK.A", predictions: 1950, country: "🇺🇸" },
  { company: "JPMorgan Chase", ticker: "JPM", predictions: 1640, country: "🇺🇸" },
  { company: "Microsoft", ticker: "MSFT", predictions: 1580, country: "🇺🇸" },
];

const Dashboard = () => {
  const hasEntered = false;
  const hasPredicted = false;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">2026 Annual Competition</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: DollarSign, label: "Prize Pool", value: "$52,480", color: "text-primary" },
            { icon: Users, label: "Participants", value: "12,480", color: "text-primary" },
            { icon: Trophy, label: "Winners", value: "10", color: "text-accent" },
            { icon: Clock, label: "Status", value: "Open", color: "text-primary" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border/50 gradient-card p-5 shadow-card"
            >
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card lg:col-span-2"
          >
            <h2 className="mb-4 text-lg font-semibold text-foreground">Competition Ends In</h2>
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card"
          >
            <h2 className="mb-4 text-lg font-semibold text-foreground">Your Entry</h2>
            {!hasEntered ? (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-7 w-7 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground">You haven't entered the 2026 competition yet.</p>
                <Button variant="hero" className="w-full">
                  Enter for $2
                </Button>
              </div>
            ) : !hasPredicted ? (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <CheckCircle2 className="h-8 w-8 text-primary" />
                <p className="text-sm text-muted-foreground">Entry confirmed! Now make your prediction.</p>
                <Button variant="hero" className="w-full">
                  Make Prediction
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 py-4 text-center">
                <Lock className="h-8 w-8 text-accent" />
                <p className="text-sm text-foreground font-medium">Apple Inc.</p>
                <p className="text-xs text-muted-foreground">Prediction locked</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Top Predictions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 rounded-2xl border border-border/50 gradient-card p-6 shadow-card"
        >
          <h2 className="mb-4 text-lg font-semibold text-foreground">Most Predicted Companies</h2>
          <div className="space-y-3">
            {topPredictions.map((company, i) => (
              <div
                key={company.ticker}
                className="flex items-center justify-between rounded-xl bg-muted/30 p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">
                      {company.country} {company.company}
                    </p>
                    <p className="text-xs text-muted-foreground">{company.ticker}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{company.predictions.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">predictions</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
