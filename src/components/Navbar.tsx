import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Trophy, TrendingUp, LogOut, Shield, Bell, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/hooks/useNotifications";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/insights", label: "Insights" },
  { to: "/community", label: "Community" },
  { to: "/winners", label: "Winners" },
];

const moreLinks = [
  { to: "/rules", label: "Rules" },
  { to: "/history", label: "History" },
  { to: "/hall-of-fame", label: "Hall of Fame" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, signOut } = useAuth();
  const { unreadCount } = useNotifications();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const linkClass = (path: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      location.pathname === path ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary">
            <Trophy className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground">
            Profit<span className="text-primary">League</span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass(link.to)}>{link.label}</Link>
          ))}
          {moreLinks.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass(link.to)}>{link.label}</Link>
          ))}
          {isAdmin && (
            <Link to="/admin" className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              location.pathname === "/admin" ? "bg-accent/10 text-accent" : "text-muted-foreground hover:text-foreground"
            }`}>
              <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> Admin</span>
            </Link>
          )}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              {unreadCount > 0 && (
                <span className="relative flex h-8 w-8 items-center justify-center">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{unreadCount}</span>
                </span>
              )}
              <Button variant="ghost" size="sm" onClick={() => navigate("/profile")}>
                <User className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>Sign In</Button>
              <Button variant="hero" size="sm" onClick={() => navigate("/auth")}>
                <TrendingUp className="h-4 w-4" /> Join Now
              </Button>
            </>
          )}
        </div>

        <button className="text-foreground lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="border-t border-border/50 bg-background lg:hidden">
            <div className="flex flex-col gap-1 p-4">
              {[...navLinks, ...moreLinks].map((link) => (
                <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    location.pathname === link.to ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}>
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    location.pathname === "/admin" ? "bg-accent/10 text-accent" : "text-muted-foreground hover:text-foreground"
                  }`}>
                  <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> Admin</span>
                </Link>
              )}
              <div className="mt-3 flex flex-col gap-2">
                {user ? (
                  <>
                    <Button variant="ghost" className="w-full" onClick={() => { setMobileOpen(false); navigate("/profile"); }}>
                      <User className="h-4 w-4" /> Profile
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={handleSignOut}>
                      <LogOut className="h-4 w-4" /> Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="ghost" className="w-full" onClick={() => { setMobileOpen(false); navigate("/auth"); }}>Sign In</Button>
                    <Button variant="hero" className="w-full" onClick={() => { setMobileOpen(false); navigate("/auth"); }}>
                      <TrendingUp className="h-4 w-4" /> Join Now
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
