import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Trophy, Target, Flame, Shield, Copy, Globe, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Navigate } from "react-router-dom";

const Profile = () => {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [badges, setBadges] = useState<any[]>([]);
  const [streak, setStreak] = useState<any>(null);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [displayName, setDisplayName] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;
    const [profileRes, badgeRes, streakRes, refRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("user_id", user.id).single(),
      supabase.from("user_badges").select("*, badges(*)").eq("user_id", user.id),
      supabase.from("streaks").select("*").eq("user_id", user.id).maybeSingle(),
      supabase.from("referrals").select("*").eq("referrer_id", user.id),
    ]);
    if (profileRes.data) {
      setProfile(profileRes.data);
      setDisplayName(profileRes.data.display_name || "");
      setCountry(profileRes.data.country || "");
    }
    if (badgeRes.data) setBadges(badgeRes.data);
    if (streakRes.data) setStreak(streakRes.data);
    if (refRes.data) setReferrals(refRes.data);
    setLoading(false);
  };

  const saveProfile = async () => {
    if (!user) return;
    const { error } = await supabase.from("profiles").update({
      display_name: displayName,
      country,
    }).eq("user_id", user.id);
    if (error) toast.error(error.message);
    else toast.success("Profile updated!");
  };

  const copyReferralLink = () => {
    if (profile?.referral_code) {
      navigator.clipboard.writeText(`${window.location.origin}/auth?ref=${profile.referral_code}`);
      toast.success("Referral link copied!");
    }
  };

  if (authLoading) return null;
  if (!user) return <Navigate to="/auth" replace />;

  const accuracy = profile?.total_predictions > 0
    ? Math.round((profile.correct_predictions / profile.total_predictions) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground">Your Profile</h1>
          <p className="mt-1 text-muted-foreground">Manage your account and view your stats</p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Edit Profile */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2"><User className="h-5 w-5 text-primary" /> Profile Settings</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label className="text-foreground">Display Name</Label>
                <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="mt-1 bg-muted/50 border-border/50" />
              </div>
              <div>
                <Label className="text-foreground">Country</Label>
                <Input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g. US, UK, IN" className="mt-1 bg-muted/50 border-border/50" />
              </div>
            </div>
            <Button variant="hero" size="sm" onClick={saveProfile}>Save Changes</Button>
          </motion.div>

          {/* Stats Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border/50 gradient-card p-6 shadow-card space-y-4">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" /> Your Stats</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Accuracy</span>
                <span className="font-bold text-foreground">{accuracy}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Predictions</span>
                <span className="font-bold text-foreground">{profile?.total_predictions || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Correct</span>
                <span className="font-bold text-primary">{profile?.correct_predictions || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Credibility</span>
                <span className="font-bold text-accent">{profile?.credibility_score || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Streak</span>
                <span className="font-bold text-foreground flex items-center gap-1"><Flame className="h-4 w-4 text-accent" /> {streak?.current_streak || 0} yrs</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Badges */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="mt-6 rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4"><Award className="h-5 w-5 text-accent" /> Badges</h2>
          {badges.length === 0 ? (
            <p className="text-sm text-muted-foreground">No badges earned yet. Keep participating!</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {badges.map((ub: any) => (
                <Badge key={ub.id} className="bg-primary/10 text-primary border-primary/20">
                  {ub.badges?.name || "Badge"}
                </Badge>
              ))}
            </div>
          )}
        </motion.div>

        {/* Referrals */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="mt-6 rounded-2xl border border-border/50 gradient-card p-6 shadow-card">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mb-4"><Globe className="h-5 w-5 text-primary" /> Referral Program</h2>
          <div className="flex items-center gap-3">
            <Input value={profile?.referral_code ? `${window.location.origin}/auth?ref=${profile.referral_code}` : "Loading..."} readOnly className="bg-muted/50 border-border/50 text-sm" />
            <Button variant="outline" size="sm" onClick={copyReferralLink}><Copy className="h-4 w-4" /></Button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {referrals.length} referral{referrals.length !== 1 ? "s" : ""} so far
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
