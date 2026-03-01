import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export interface CompetitionData {
  id: string;
  title: string;
  year: number;
  entry_fee_cents: number;
  status: string;
  predictions_close_at: string | null;
  winner_count: number;
  competition_type: string;
}

export const useCompetition = () => {
  const { user } = useAuth();
  const [competition, setCompetition] = useState<CompetitionData | null>(null);
  const [totalParticipants, setTotalParticipants] = useState(0);
  const [prizePool, setPrizePool] = useState(0);
  const [userPrediction, setUserPrediction] = useState<any>(null);
  const [userPayment, setUserPayment] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);

    // Get active competition
    const { data: comp } = await supabase
      .from("competitions")
      .select("*")
      .in("status", ["open", "closed"])
      .order("year", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!comp) { setLoading(false); return; }
    setCompetition(comp as CompetitionData);

    // Get participant count and prize pool
    const { count } = await supabase
      .from("payments")
      .select("*", { count: "exact", head: true })
      .eq("competition_id", comp.id)
      .eq("status", "completed");

    const participants = count || 0;
    setTotalParticipants(participants);
    setPrizePool(participants * comp.entry_fee_cents);

    // Get user-specific data
    if (user) {
      const [predRes, payRes] = await Promise.all([
        supabase.from("predictions").select("*, companies(name, ticker, country)").eq("competition_id", comp.id).eq("user_id", user.id).maybeSingle(),
        supabase.from("payments").select("*").eq("competition_id", comp.id).eq("user_id", user.id).eq("status", "completed").maybeSingle(),
      ]);
      setUserPrediction(predRes.data);
      setUserPayment(payRes.data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  return { competition, totalParticipants, prizePool, userPrediction, userPayment, loading, refetch: fetchData };
};
