import { motion } from "framer-motion";
import { Shield, FileText, Scale, Trophy, DollarSign, Clock, Users, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";

const rules = [
  {
    icon: Users,
    title: "Eligibility",
    items: [
      "Open to participants worldwide (18+)",
      "One entry per person per competition",
      "Must create a verified account",
    ],
  },
  {
    icon: DollarSign,
    title: "Entry & Prize Pool",
    items: [
      "$2 entry fee per competition",
      "100% of entry fees go to the prize pool",
      "Prize pool split equally among 10 winners",
    ],
  },
  {
    icon: FileText,
    title: "Predictions",
    items: [
      "Predict which company will report the highest annual net profit",
      "Predictions are locked once submitted — no changes allowed",
      "Choose from a curated list of global companies",
    ],
  },
  {
    icon: Scale,
    title: "Winner Selection",
    items: [
      "Results based on verified annual financial reports",
      "All participants who predicted correctly enter the winner draw",
      "10 winners randomly selected from correct predictors",
    ],
  },
  {
    icon: Clock,
    title: "Timeline",
    items: [
      "Competition opens January 1st each year",
      "Predictions close December 1st",
      "Winners announced after verified reports are published",
    ],
  },
  {
    icon: Shield,
    title: "Fair Play",
    items: [
      "This is a skill-based prediction, NOT gambling",
      "No insider trading advantage — all data is public",
      "Transparent methodology and open verification",
    ],
  },
];

const Rules = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Shield className="h-4 w-4" />
            Transparent & Fair
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Competition Rules</h1>
          <p className="mt-3 text-muted-foreground">
            Everything you need to know about how ProfitLeague works.
          </p>
        </motion.div>

        <div className="mt-12 space-y-6">
          {rules.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <section.icon className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
              </div>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl border border-accent/30 bg-accent/5 p-6 text-center"
        >
          <Trophy className="mx-auto mb-3 h-8 w-8 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Methodology</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Winners are determined using verified annual net profit figures from official financial
            filings (SEC, stock exchanges). We use audited data from trusted financial data providers
            to ensure accuracy and fairness.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Rules;
