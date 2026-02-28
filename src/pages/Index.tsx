import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { TrendingUp, Globe, Users, Shield, Trophy, DollarSign, BarChart3, Target } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import Navbar from "@/components/Navbar";

const stats = [
  { label: "Prize Pool", value: "$50,000+", icon: DollarSign },
  { label: "Participants", value: "12,400+", icon: Users },
  { label: "Countries", value: "85+", icon: Globe },
  { label: "Winners", value: "10", icon: Trophy },
];

const features = [
  {
    icon: Target,
    title: "One Prediction",
    description: "Pick the company you believe will report the highest annual net profit worldwide.",
  },
  {
    icon: BarChart3,
    title: "Real Data",
    description: "Winners determined by verified financial reports. Transparent, skill-based, no gambling.",
  },
  {
    icon: DollarSign,
    title: "$2 Entry",
    description: "Low entry fee, massive prize pool. 10 randomly selected winners from correct predictors.",
  },
  {
    icon: Shield,
    title: "Fully Transparent",
    description: "Open methodology, public leaderboard, verified results. Trust built into every step.",
  },
];

const howItWorks = [
  { step: "01", title: "Sign Up", description: "Create your free account in seconds" },
  { step: "02", title: "Pay $2 Entry", description: "Secure payment via Stripe" },
  { step: "03", title: "Make Your Prediction", description: "Choose the company with highest profit" },
  { step: "04", title: "Win Big", description: "If correct, you're in the winner draw" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Trophy className="h-4 w-4" />
              2026 Competition Now Open
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-7xl">
              Predict the World's{" "}
              <span className="text-gradient-primary">Most Profitable</span>{" "}
              Company
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Join thousands of players worldwide in the ultimate financial prediction
              challenge. One prediction. One winner pool. Life-changing prizes.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button variant="hero" size="lg" className="w-full sm:w-auto text-base px-8 py-6">
                <TrendingUp className="h-5 w-5" />
                Enter Competition — $2
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 py-6 border-border/50">
                Learn How It Works
              </Button>
            </div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border/50 gradient-card p-4 shadow-card">
                <stat.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Why <span className="text-primary">ProfitLeague</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              A skill-based prediction platform built on transparency and real financial data.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl border border-border/50 gradient-card p-6 shadow-card transition-all hover:border-primary/30 hover:shadow-glow"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-border/50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              How It <span className="text-gradient-gold">Works</span>
            </h2>
          </motion.div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="mb-4 text-5xl font-black text-gradient-primary opacity-40">{item.step}</div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Ready to Make Your Prediction?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The 2026 competition is live. Join now for just $2 and compete for your share of the prize pool.
            </p>
            <Button variant="hero" size="lg" className="mt-8 px-10 py-6 text-base">
              <Trophy className="h-5 w-5" />
              Join ProfitLeague
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <Trophy className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">
                Profit<span className="text-primary">League</span>
              </span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="/rules" className="hover:text-foreground transition-colors">Rules</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
            <p className="text-xs text-muted-foreground">© 2026 ProfitLeague. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
