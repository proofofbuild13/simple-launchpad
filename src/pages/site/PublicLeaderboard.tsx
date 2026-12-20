import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { BUILDER_PROFILE_PUBLIC_COLUMNS } from "@/lib/builderProfileFields";
import { siteConfig } from "@/config/siteConfig";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Loader2,
  Medal,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";

interface LeaderboardEntry {
  id: string;
  full_name: string | null;
  title: string | null;
  domain: string | null;
  avatar_url: string | null;
  skills: string[] | null;
  rating: number | null;
  total_projects: number | null;
  verified: boolean | null;
}

const initials = (name?: string | null) =>
  (name ?? "B")
    .split(" ")
    .filter(Boolean)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const rankMeta = (index: number) => {
  if (index === 0) return { icon: Trophy, className: "bg-[#ff5c16] text-[#121110]" };
  if (index === 1) return { icon: Medal, className: "bg-[#c7b4ff] text-[#121110]" };
  if (index === 2) return { icon: Award, className: "bg-[#cef4d4] text-[#121110]" };
  return null;
};

export default function PublicLeaderboard() {
  const { user } = useAuth();
  const [builders, setBuilders] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { data, error } = await supabase
          .from("builder_profiles")
          .select(BUILDER_PROFILE_PUBLIC_COLUMNS)
          .order("rating", { ascending: false, nullsFirst: false })
          .order("total_projects", { ascending: false, nullsFirst: false })
          .limit(25);
        if (!active) return;
        if (!error && Array.isArray(data)) {
          setBuilders(data as LeaderboardEntry[]);
        } else {
          setBuilders([]);
        }
      } catch {
        if (active) setBuilders([]);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [user]);

  return (
    <div className="space-y-8 py-4 sm:py-8">
      <Helmet>
        <title>Leaderboard — {siteConfig.name}</title>
        <meta
          name="description"
          content="Public builder leaderboard on proof_of_Build. Explore top builders across Crypto/Web3, AI, and Robotics or claim a Founding Builder profile."
        />
        <link rel="canonical" href={`${siteConfig.url}/leaderboard`} />
      </Helmet>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121110] text-white px-3.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.14em]">
            <Trophy className="h-3 w-3 text-[#ff7a3d]" aria-hidden="true" />
            Leaderboard
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.045em] leading-[0.98]">
            Top builders proving the work.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Ranked by verified challenge submissions, completed milestones, and founder reviews
            across Crypto/Web3, AI, and Robotics.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link to="/register/builder">
            <Button className="rounded-full bg-[#121110] text-white hover:bg-[#272523]">
              <Code2 className="h-4 w-4 mr-2" aria-hidden="true" />
              Claim Founding Builder profile
            </Button>
          </Link>
          <Link to="/browse">
            <Button variant="outline" className="rounded-full">
              Browse challenges
            </Button>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : builders.length === 0 ? (
        <Card className="rounded-[2rem] border-[#121110]/12 bg-white overflow-hidden">
          <CardContent className="p-8 sm:p-12 text-center space-y-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ebe4ff] text-[#24124a]">
              <Sparkles className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="max-w-lg mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.04em] text-[#121110]">
                The leaderboard is wide open.
              </h2>
              <p className="text-sm sm:text-base text-[#433f3a] leading-relaxed">
                {user
                  ? "No public builder rankings are visible yet. Submit work to open challenges to climb the board."
                  : "No public rankings are displayed yet. Claim a Founding Builder profile to showcase your existing repos, demos, and hackathon builds—0% platform fees for builders."}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link to="/register/builder">
                <Button className="rounded-full bg-[#121110] text-white hover:bg-[#272523] h-11 px-6">
                  Claim a Founding Builder profile
                  <ArrowUpRight className="h-4 w-4 ml-1.5" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/register/startup">
                <Button variant="outline" className="rounded-full h-11 px-6">
                  Post a challenge
                </Button>
              </Link>
              {!user && (
                <Link to="/login?redirect=/leaderboard">
                  <Button variant="ghost" className="rounded-full h-11 px-5">
                    Sign in
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {builders.map((builder, idx) => {
            const rank = rankMeta(idx);
            const RankIcon = rank?.icon;
            const profileHref = user
              ? `/builders/${builder.id}`
              : `/login?redirect=${encodeURIComponent(`/builders/${builder.id}`)}`;

            return (
              <Card
                key={builder.id}
                className="rounded-2xl border-[#121110]/10 hover:border-[#121110]/30 transition-colors"
              >
                <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`h-10 w-10 rounded-full shrink-0 flex items-center justify-center font-mono text-sm font-semibold ${
                        rank ? rank.className : "bg-secondary text-foreground"
                      }`}
                    >
                      {RankIcon ? (
                        <RankIcon className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        idx + 1
                      )}
                    </div>

                    <Avatar className="h-11 w-11 shrink-0">
                      <AvatarImage src={builder.avatar_url ?? undefined} />
                      <AvatarFallback className="text-xs bg-primary/10">
                        {initials(builder.full_name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm sm:text-base truncate">
                          {builder.full_name ?? "Builder"}
                        </span>
                        {builder.verified && (
                          <CheckCircle2 className="h-4 w-4 text-[#ff5c16] shrink-0" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {builder.title || builder.domain || "Builder"}
                      </p>
                      {(builder.skills ?? []).length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {(builder.skills ?? []).slice(0, 3).map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-[10px]">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                    <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                      <span className="inline-flex items-center gap-1 text-foreground font-semibold">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                        {Number(builder.rating ?? 0).toFixed(1)}
                      </span>
                      <span>{builder.total_projects ?? 0} projects</span>
                    </div>
                    <Link to={profileHref}>
                      <Button variant="outline" size="sm" className="rounded-full">
                        {user ? "View profile" : "Sign in to view"}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
