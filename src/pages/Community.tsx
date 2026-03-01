import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle, ThumbsUp, ThumbsDown, Plus, Send, TrendingUp, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface Discussion {
  id: string;
  user_id: string;
  company_id: string | null;
  title: string;
  content: string;
  upvotes: number;
  downvotes: number;
  created_at: string;
  profiles?: { display_name: string | null } | null;
  companies?: { name: string; ticker: string | null } | null;
}

const Community = () => {
  const { user } = useAuth();
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {
    const { data } = await supabase
      .from("discussions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50);
    if (data) setDiscussions(data as Discussion[]);
    setLoading(false);
  };

  const handlePost = async () => {
    if (!user || !title.trim() || !content.trim()) return;
    const { error } = await supabase.from("discussions").insert({
      user_id: user.id,
      title: title.trim(),
      content: content.trim(),
    });
    if (error) toast.error(error.message);
    else {
      toast.success("Posted!");
      setTitle("");
      setContent("");
      setShowForm(false);
      fetchDiscussions();
    }
  };

  const handleVote = async (discussionId: string, voteType: "up" | "down") => {
    if (!user) { toast.error("Sign in to vote"); return; }

    // Check if user already voted
    const { data: existing } = await supabase
      .from("discussion_votes")
      .select("*")
      .eq("user_id", user.id)
      .eq("discussion_id", discussionId)
      .maybeSingle();

    if (existing) {
      if ((existing as any).vote_type === voteType) {
        await supabase.from("discussion_votes").delete().eq("id", (existing as any).id);
      } else {
        await supabase.from("discussion_votes").update({ vote_type: voteType }).eq("id", (existing as any).id);
      }
    } else {
      await supabase.from("discussion_votes").insert({
        user_id: user.id,
        discussion_id: discussionId,
        vote_type: voteType,
      });
    }
    fetchDiscussions();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Community</h1>
            <p className="mt-1 text-muted-foreground">Discuss predictions, share analysis</p>
          </div>
          {user && (
            <Button variant="hero" size="sm" onClick={() => setShowForm(!showForm)}>
              <Plus className="h-4 w-4" /> New Post
            </Button>
          )}
        </motion.div>

        {showForm && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-2xl border border-border/50 gradient-card p-6 shadow-card space-y-4">
            <div>
              <Label className="text-foreground">Title</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Your prediction insight..." className="mt-1 bg-muted/50 border-border/50" />
            </div>
            <div>
              <Label className="text-foreground">Content</Label>
              <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Share your analysis..."
                className="mt-1 w-full rounded-md bg-muted/50 border border-border/50 px-3 py-2 text-sm text-foreground min-h-[100px] resize-none" />
            </div>
            <Button variant="hero" onClick={handlePost}><Send className="h-4 w-4" /> Post</Button>
          </motion.div>
        )}

        <div className="mt-8 space-y-4">
          {loading ? (
            <p className="text-muted-foreground text-center py-8">Loading discussions...</p>
          ) : discussions.length === 0 ? (
            <div className="text-center py-16">
              <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">No discussions yet. Be the first to post!</p>
            </div>
          ) : (
            discussions.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="rounded-2xl border border-border/50 gradient-card p-5 shadow-card"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground">{d.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-3">{d.content}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {new Date(d.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => handleVote(d.id, "up")} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                      <ThumbsUp className="h-4 w-4" /> {d.upvotes}
                    </button>
                    <button onClick={() => handleVote(d.id, "down")} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors">
                      <ThumbsDown className="h-4 w-4" /> {d.downvotes}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Community;
