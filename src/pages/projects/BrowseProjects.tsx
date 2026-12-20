import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Users,
  Clock,
  Briefcase,
  Loader2,
  Bookmark,
  Share2,
  Radio,
  ArrowUpRight,
  Code2,
  Building2,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { engagementBadgeClass, engagementLabel, formatCtcRange } from "@/lib/engagement";

const OPEN_STATUSES = ["open", "open_for_submissions", "reviewing_submissions", "hiring_in_progress"];

const SAMPLE_PREVIEWS = [
  {
    id: "sample-web3",
    title: "Prototype a smart-wallet onboarding flow",
    domain: "Crypto & Web3",
    engagement: "Project Hire",
    budget: "$2,500 – $4,000",
    deliverables: "Wallet connection flow · transaction UX · testnet demo & repo walkthrough",
    short_description: "Design and build a smooth onboarding flow with clear signing states and a working testnet demo.",
  },
  {
    id: "sample-ai",
    title: "Build a document-search assistant",
    domain: "AI",
    engagement: "Project Hire",
    budget: "$3,000 – $5,000",
    deliverables: "Retrieval workflow · sample dataset · evaluation notes & repository",
    short_description: "Create a citation-backed Q&A assistant over technical docs with an evaluation plan.",
  },
  {
    id: "sample-robotics",
    title: "Create a robot telemetry dashboard",
    domain: "Robotics",
    engagement: "Hire to Build (Full-time)",
    budget: "$90k – $130k / yr",
    deliverables: "Sensor stream views · alert states · operator control workflow demo",
    short_description: "Build a responsive operator interface to visualize live sensor streams and health status.",
  },
];

export default function BrowseProjects() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [countsLoading, setCountsLoading] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [eng, setEng] = useState("all");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { data, error } = await supabase
          .from("projects")
          .select("*")
          .eq("visibility", "public")
          .in("status", OPEN_STATUSES)
          .is("archived_at", null)
          .order("created_at", { ascending: false });

        if (!active) return;
        const list = error ? [] : (data ?? []);
        setProjects(list);

        if (list.length && user) {
          const ids = list.map((p) => p.id);
          setCountsLoading(true);
          try {
            const { data: subs, error: countErr } = await supabase.rpc("get_project_submission_counts", { _ids: ids });
            if (!countErr && active) {
              const map: Record<string, number> = {};
              (subs ?? []).forEach((s: any) => { map[s.project_id] = Number(s.count) || 0; });
              setCounts(map);
            }
          } catch {
            // Leave counts empty if unavailable
          } finally {
            if (active) setCountsLoading(false);
          }

          const { data: saved } = await supabase
            .from("saved_projects")
            .select("project_id")
            .eq("user_id", user.id)
            .in("project_id", ids);
          if (active) setSavedIds(new Set((saved ?? []).map((s: any) => s.project_id)));
        }
      } catch {
        if (active) setProjects([]);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [user]);

  const redirectToLogin = (targetPath: string) => {
    navigate(`/login?redirect=${encodeURIComponent(targetPath)}`);
  };

  const toggleSave = async (e: React.MouseEvent, projectId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      redirectToLogin("/browse");
      return;
    }
    if (savedIds.has(projectId)) {
      const { error } = await supabase.from("saved_projects").delete().eq("user_id", user.id).eq("project_id", projectId);
      if (error) {
        toast.error("Failed to remove save");
        return;
      }
      const next = new Set(savedIds);
      next.delete(projectId);
      setSavedIds(next);
      toast.success("Removed from saved");
    } else {
      const { error } = await supabase.from("saved_projects").insert({ user_id: user.id, project_id: projectId });
      if (error) {
        toast.error(error.message || "Failed to save project");
        return;
      }
      const next = new Set(savedIds);
      next.add(projectId);
      setSavedIds(next);
      toast.success("Project saved");
    }
  };

  const handleShare = (e: React.MouseEvent, projectId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const link = `${window.location.origin}/p/${projectId}`;
    navigator.clipboard.writeText(link);
    toast.success("Share link copied to clipboard");
  };

  const filtered = projects.filter((p) =>
    (cat === "all" || p.category === cat) &&
    (eng === "all" || (p.engagement_type ?? "project_hire") === eng) &&
    (q === "" || p.title?.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <Helmet>
        <title>Browse open challenges | proof_of_Build</title>
        <meta
          name="description"
          content="Browse open startup challenges on proof_of_Build. Submit working prototypes, win escrow-backed engagements, and get hired by founders."
        />
        <link rel="canonical" href="https://proofbuild.in/browse" />
        <meta property="og:title" content="Browse open challenges — proof_of_Build" />
        <meta property="og:description" content="Pick a challenge, submit your build, get hired." />
        <meta property="og:url" content="https://proofbuild.in/browse" />
      </Helmet>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.04em]">Browse challenges</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Inspect open briefs, deliverables, and budgets. Sign in only when you're ready to submit, save, or apply.
          </p>
        </div>
        {!user && (
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link to="/register/startup">
              <Button variant="outline" size="sm" className="rounded-full">
                <Building2 className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Post a challenge
              </Button>
            </Link>
            <Link to="/register/builder">
              <Button size="sm" className="rounded-full bg-[#121110] text-white hover:bg-[#272523]">
                <Code2 className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Join as Founding Builder
              </Button>
            </Link>
          </div>
        )}
      </div>

      <div className="flex gap-3 flex-wrap">
        <Input
          placeholder="Search projects..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="max-w-sm"
        />
        <Select value={cat} onValueChange={setCat}>
          <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {["Crypto / Web3", "AI", "Robotics", "SaaS", "Mobile", "Web", "No-code", "Data"].map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={eng} onValueChange={setEng}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All engagement types</SelectItem>
            <SelectItem value="project_hire">Project Hire</SelectItem>
            <SelectItem value="hire_to_build">Hire to Build (Full-time)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="space-y-8">
          <Card className="rounded-3xl border-[#121110]/12 bg-white">
            <CardContent className="py-10 px-6 text-center space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.03em]">
                {projects.length === 0 ? "No live public challenges right now" : "No matching challenges"}
              </h2>
              <p className="text-sm text-muted-foreground max-w-lg mx-auto">
                {projects.length === 0
                  ? "Be first on the board: post a challenge for free as a startup, or claim a Founding Builder profile so founders can find your work."
                  : "Try clearing a filter, or check back as new briefs go live."}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <Link to="/register/startup">
                  <Button className="rounded-full bg-[#121110] text-white hover:bg-[#272523]">
                    Post a challenge
                    <ArrowUpRight className="h-4 w-4 ml-1.5" aria-hidden="true" />
                  </Button>
                </Link>
                <Link to="/register/builder">
                  <Button variant="outline" className="rounded-full">
                    Join as a Founding Builder
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {projects.length === 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-[#ffe1d1] text-[#121110] border-[#121110]/15 font-mono text-[10px] uppercase tracking-wider">
                  Sample previews — not live listings
                </Badge>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {SAMPLE_PREVIEWS.map((sample) => (
                  <Card key={sample.id} className="rounded-2xl border-dashed border-[#121110]/20 bg-white/90 flex flex-col">
                    <CardContent className="pt-5 flex-1 flex flex-col space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                          {sample.domain}
                        </Badge>
                        <Badge variant="secondary" className="text-xs font-mono">
                          {sample.budget}
                        </Badge>
                      </div>
                      <h3 className="font-bold text-base leading-snug">{sample.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {sample.short_description}
                      </p>
                      <div className="pt-2 border-t border-border/60 text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">Deliverables:</span>{" "}
                        {sample.deliverables}
                      </div>
                      <div className="mt-auto pt-3 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-muted-foreground">
                          {sample.engagement}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full text-xs h-8"
                          onClick={() => redirectToLogin("/browse")}
                        >
                          Submit work
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const closed = p.deadline && new Date(p.deadline) < new Date();
            const h2b = p.engagement_type === "hire_to_build";
            const detailHref = user ? `/projects/${p.id}` : `/p/${p.id}`;
            const submitRedirect = `/projects/${p.id}`;

            return (
              <Card
                key={p.id}
                className={`hover:border-primary/50 transition h-full flex flex-col ${h2b ? "border-l-4 border-l-emerald-500" : ""}`}
              >
                <CardContent className="pt-5 flex-1 flex flex-col space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={detailHref} className="font-semibold text-sm hover:underline">
                      {p.title}
                    </Link>
                    <div className="flex items-center gap-1 shrink-0">
                      {h2b ? (
                        <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-700 border-emerald-500/30">
                          <Briefcase className="h-3 w-3 mr-1" />{formatCtcRange(p)}
                        </Badge>
                      ) : (
                        p.budget && <Badge variant="secondary">${p.budget}</Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        aria-label="Copy share link"
                        onClick={(e) => handleShare(e, p.id)}
                      >
                        <Share2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        aria-label="View Proof Feeds"
                        title="View Proof Feeds"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          if (!user) {
                            redirectToLogin("/collective?tab=feed");
                            return;
                          }
                          navigate("/collective?tab=feed");
                        }}
                      >
                        <Radio className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        aria-label={savedIds.has(p.id) ? "Remove saved project" : "Save project"}
                        onClick={(e) => toggleSave(e, p.id)}
                      >
                        <Bookmark className={`h-4 w-4 ${savedIds.has(p.id) ? "fill-current text-primary" : "text-muted-foreground"}`} />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{p.short_description}</p>
                  {p.deliverables && (
                    <p className="text-xs text-foreground/80 line-clamp-2">
                      <span className="font-medium">Deliverables:</span> {p.deliverables}
                    </p>
                  )}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 flex-wrap">
                    <Badge variant="outline" className={engagementBadgeClass(p.engagement_type)}>
                      {engagementLabel(p.engagement_type)}
                    </Badge>
                    {p.category && <Badge variant="outline">{p.category}</Badge>}
                    {h2b && p.location_type && <Badge variant="outline">{p.location_type}</Badge>}
                    {!h2b && p.difficulty && <Badge variant="outline">{p.difficulty}</Badge>}
                    {user && (
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {countsLoading ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <>{counts[p.id] ?? 0} {h2b ? "applicants" : "submissions"}</>
                        )}
                      </span>
                    )}
                    {!h2b && p.deadline && (
                      <span className={`flex items-center gap-1 ${closed ? "text-destructive" : ""}`}>
                        <Clock className="h-3 w-3" /> {closed ? "Closed" : formatDistanceToNow(new Date(p.deadline), { addSuffix: true })}
                      </span>
                    )}
                  </div>
                  <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-border/60">
                    <Link to={detailHref} className="text-xs font-medium text-primary hover:underline">
                      View brief
                    </Link>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 rounded-full text-xs"
                      onClick={() => (user ? navigate(`/projects/${p.id}`) : redirectToLogin(submitRedirect))}
                    >
                      {h2b ? "Apply" : "Submit Work"}
                    </Button>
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
