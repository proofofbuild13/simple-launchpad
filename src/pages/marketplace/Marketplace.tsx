import { BUILDER_PROFILE_PUBLIC_COLUMNS } from "@/lib/builderProfileFields";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  MapPin,
  Star,
  Briefcase,
  Building2,
  Globe,
  Users,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  Code2,
  Loader2,
} from "lucide-react";

type Builder = any;
type Startup = any;

const SAMPLE_BUILDERS = [
  {
    id: "sample-builder-1",
    full_name: "Protocol Engineer",
    title: "Crypto / Web3",
    skills: ["Solidity", "Rust", "Smart contracts"],
    experience_level: "senior",
    proof: "Repository · testnet demo · walkthrough",
  },
  {
    id: "sample-builder-2",
    full_name: "Applied AI Engineer",
    title: "AI / Machine Learning",
    skills: ["LLM apps", "Evaluation", "RAG"],
    experience_level: "mid",
    proof: "Prototype · evaluation notes · repository",
  },
  {
    id: "sample-builder-3",
    full_name: "Robotics Software Engineer",
    title: "Robotics / Autonomous Systems",
    skills: ["ROS 2", "Computer vision", "Embedded"],
    experience_level: "senior",
    proof: "Demo video · system notes · code sample",
  },
];

const SAMPLE_STARTUPS = [
  {
    id: "sample-startup-1",
    company_name: "Example Web3 Team",
    industry: "Crypto / Web3",
    stage: "Seed",
    mission: "Looking for smart-wallet and protocol engineers via short technical briefs.",
  },
  {
    id: "sample-startup-2",
    company_name: "Example AI Team",
    industry: "AI / Machine Learning",
    stage: "Pre-seed",
    mission: "Evaluating applied AI builders through retrieval and evaluation prototypes.",
  },
];

export default function Marketplace() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [builders, setBuilders] = useState<Builder[]>([]);
  const [startups, setStartups] = useState<Startup[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [exp, setExp] = useState<string>("any");
  const [avail, setAvail] = useState<string>("any");
  const [stage, setStage] = useState<string>("any");
  const [hiring, setHiring] = useState<string>("any");

  useEffect(() => {
    let active = true;
    (async () => {
      setLoadError(null);
      try {
        const [{ data: b, error: bErr }, { data: s, error: sErr }] = await Promise.all([
          supabase
            .from("builder_profiles")
            .select(BUILDER_PROFILE_PUBLIC_COLUMNS)
            .order("rating", { ascending: false, nullsFirst: false })
            .order("total_projects", { ascending: false, nullsFirst: false }),
          supabase
            .from("startup_profiles")
            .select("*")
            .order("rating", { ascending: false, nullsFirst: false }),
        ]);
        if (!active) return;
        setBuilders(bErr ? [] : (b ?? []));
        setStartups(sErr ? [] : (s ?? []));
        if (user && (bErr || sErr)) {
          setLoadError((bErr ?? sErr)?.message || "Could not load marketplace profiles.");
        }
      } catch {
        if (active) {
          setBuilders([]);
          setStartups([]);
          if (user) setLoadError("Could not load marketplace profiles.");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [user]);

  const filteredBuilders = useMemo(() => {
    return builders.filter((b) => {
      const text = `${b.full_name ?? ""} ${b.title ?? ""} ${(b.skills ?? []).join(" ")}`.toLowerCase();
      if (q && !text.includes(q.toLowerCase())) return false;
      if (exp !== "any" && b.experience_level !== exp) return false;
      if (avail === "available" && !b.available) return false;
      return true;
    });
  }, [builders, q, exp, avail]);

  const filteredStartups = useMemo(() => {
    return startups.filter((s) => {
      const text = `${s.company_name ?? ""} ${s.industry ?? ""} ${s.bio ?? ""}`.toLowerCase();
      if (q && !text.includes(q.toLowerCase())) return false;
      if (stage !== "any" && s.stage !== stage) return false;
      if (hiring !== "any" && (s.hiring_status ?? "open") !== hiring) return false;
      return true;
    });
  }, [startups, q, stage, hiring]);

  const handleMessageClick = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent("/messages")}`);
      return;
    }
    navigate("/messages");
  };

  return (
    <div className="space-y-6">
      <Helmet>
        <title>Marketplace — Builders &amp; startups | proof_of_Build</title>
        <meta
          name="description"
          content="Discover vetted builders and startups across the proof_of_Build ecosystem. Search by skill, experience, availability, and hiring stage."
        />
        <link rel="canonical" href="https://proofbuild.in/marketplace" />
        <meta property="og:title" content="Marketplace — proof_of_Build" />
        <meta property="og:description" content="Discover vetted builders and startups across the proof_of_Build ecosystem." />
        <meta property="og:url" content="https://proofbuild.in/marketplace" />
      </Helmet>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider">
            <Sparkles className="h-3 w-3" /> Discovery
          </div>
          <h1 className="text-3xl font-bold tracking-[-0.04em] mt-1">Marketplace</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Discover builders and startups across the ecosystem.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="rounded-full" onClick={handleMessageClick}>
            <MessageSquare className="h-4 w-4 mr-2" />
            Messages
          </Button>
          {!user && (
            <Link to="/register/builder">
              <Button className="rounded-full bg-[#121110] text-white hover:bg-[#272523]">
                <Code2 className="h-4 w-4 mr-2" />
                Join as Founding Builder
              </Button>
            </Link>
          )}
        </div>
      </div>

      {loadError && (
        <Card className="border-destructive/40 bg-destructive/5">
          <CardContent className="py-3 text-sm text-destructive">
            {loadError}
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="builders" className="space-y-6">
        <TabsList>
          <TabsTrigger value="builders">
            <Briefcase className="h-4 w-4 mr-2" /> Builders
          </TabsTrigger>
          <TabsTrigger value="startups">
            <Building2 className="h-4 w-4 mr-2" /> Startups
          </TabsTrigger>
        </TabsList>

        <TabsContent value="builders" className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[1fr,180px,180px]">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name, skill, role..."
                className="pl-9"
              />
            </div>
            <Select value={exp} onValueChange={setExp}>
              <SelectTrigger><SelectValue placeholder="Experience" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any experience</SelectItem>
                <SelectItem value="junior">Junior</SelectItem>
                <SelectItem value="mid">Mid</SelectItem>
                <SelectItem value="senior">Senior</SelectItem>
                <SelectItem value="expert">Expert</SelectItem>
              </SelectContent>
            </Select>
            <Select value={avail} onValueChange={setAvail}>
              <SelectTrigger><SelectValue placeholder="Availability" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any availability</SelectItem>
                <SelectItem value="available">Available now</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="flex justify-center py-14"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : filteredBuilders.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredBuilders.map((b) => (
                <BuilderCard key={b.id} b={b} isAuthed={!!user} />
              ))}
            </div>
          ) : builders.length === 0 ? (
            <div className="space-y-6">
              <Card className="rounded-3xl border-[#121110]/12 bg-white">
                <CardContent className="py-10 px-6 text-center space-y-4">
                  <h2 className="text-xl font-bold">No live builder profiles visible yet</h2>
                  <p className="text-sm text-muted-foreground max-w-lg mx-auto">
                    {user
                      ? "Builder profiles matching your permissions will appear here as builders join."
                      : "Sign in to view live profiles, or claim a Founding Builder profile today with 0% platform fees."}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link to="/register/builder">
                      <Button className="rounded-full bg-[#121110] text-white hover:bg-[#272523]">
                        Join as a Founding Builder
                      </Button>
                    </Link>
                    {!user && (
                      <Link to="/login?redirect=/marketplace">
                        <Button variant="outline" className="rounded-full">Sign in</Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
              <div className="space-y-3">
                <Badge variant="outline" className="bg-[#ebe4ff] text-[#24124a] font-mono text-[10px] uppercase tracking-wider">
                  Sample builder previews — illustrative
                </Badge>
                <div className="grid gap-4 md:grid-cols-3">
                  {SAMPLE_BUILDERS.map((sb) => (
                    <Card key={sb.id} className="rounded-2xl border-dashed border-[#121110]/20 bg-white/90">
                      <CardContent className="pt-5 space-y-3">
                        <div className="font-semibold">{sb.full_name}</div>
                        <div className="text-xs text-muted-foreground">{sb.title}</div>
                        <div className="flex flex-wrap gap-1">
                          {sb.skills.map((s) => (
                            <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground pt-2 border-t">{sb.proof}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-12">
              No builders match your filters yet.
            </p>
          )}
        </TabsContent>

        <TabsContent value="startups" className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[1fr,180px,180px]">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search startups, industries..."
                className="pl-9"
              />
            </div>
            <Select value={stage} onValueChange={setStage}>
              <SelectTrigger><SelectValue placeholder="Stage" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any stage</SelectItem>
                <SelectItem value="idea">Idea</SelectItem>
                <SelectItem value="pre-seed">Pre-seed</SelectItem>
                <SelectItem value="seed">Seed</SelectItem>
                <SelectItem value="series-a">Series A</SelectItem>
                <SelectItem value="growth">Growth</SelectItem>
              </SelectContent>
            </Select>
            <Select value={hiring} onValueChange={setHiring}>
              <SelectTrigger><SelectValue placeholder="Hiring" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any status</SelectItem>
                <SelectItem value="open">Actively hiring</SelectItem>
                <SelectItem value="closed">Not hiring</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="flex justify-center py-14"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : filteredStartups.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredStartups.map((s) => (
                <StartupCard key={s.id} s={s} isAuthed={!!user} />
              ))}
            </div>
          ) : startups.length === 0 ? (
            <div className="space-y-6">
              <Card className="rounded-3xl border-[#121110]/12 bg-white">
                <CardContent className="py-10 px-6 text-center space-y-4">
                  <h2 className="text-xl font-bold">No live startup profiles visible yet</h2>
                  <p className="text-sm text-muted-foreground max-w-lg mx-auto">
                    Founders can post challenges for free and evaluate builders through reviewable work.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link to="/register/startup">
                      <Button className="rounded-full bg-[#121110] text-white hover:bg-[#272523]">
                        Post a challenge
                      </Button>
                    </Link>
                    {!user && (
                      <Link to="/login?redirect=/marketplace">
                        <Button variant="outline" className="rounded-full">Sign in</Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
              <div className="space-y-3">
                <Badge variant="outline" className="bg-[#ffe1d1] text-[#121110] font-mono text-[10px] uppercase tracking-wider">
                  Sample startup previews — illustrative
                </Badge>
                <div className="grid gap-4 md:grid-cols-2">
                  {SAMPLE_STARTUPS.map((ss) => (
                    <Card key={ss.id} className="rounded-2xl border-dashed border-[#121110]/20 bg-white/90">
                      <CardContent className="pt-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="font-semibold">{ss.company_name}</div>
                          <Badge variant="outline" className="text-[10px]">{ss.stage}</Badge>
                        </div>
                        <Badge variant="secondary" className="text-[10px]">{ss.industry}</Badge>
                        <p className="text-xs text-muted-foreground pt-1">{ss.mission}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-12">
              No startups match your filters yet.
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function BuilderCard({ b, isAuthed }: { b: any; isAuthed: boolean }) {
  const initials = (b.full_name ?? "B").slice(0, 1).toUpperCase();
  const profileHref = isAuthed
    ? `/builders/${b.id}`
    : `/login?redirect=${encodeURIComponent(`/builders/${b.id}`)}`;
  return (
    <Card className="group hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <div className="h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-t-lg" />
      <CardContent className="pt-0 -mt-8 space-y-3">
        <div className="flex items-end justify-between">
          <Avatar className="h-16 w-16 ring-4 ring-background">
            <AvatarImage src={b.avatar_url} />
            <AvatarFallback className="bg-primary/10">{initials}</AvatarFallback>
          </Avatar>
          {b.available && <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200">Available</Badge>}
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <div className="font-semibold leading-tight">{b.full_name}</div>
            {b.verified && <CheckCircle2 className="h-4 w-4 text-primary" />}
          </div>
          <div className="text-xs text-muted-foreground">{b.title ?? "Builder"}</div>
        </div>
        {b.location && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />{b.location}
          </div>
        )}
        <div className="flex flex-wrap gap-1">
          {(b.skills ?? []).slice(0, 4).map((s: string) => (
            <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
          <div className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{Number(b.rating ?? 0).toFixed(1)}</div>
          <div>{b.total_projects ?? 0} projects</div>
          <div className="capitalize">{b.experience_level ?? "—"}</div>
        </div>
        <Link to={profileHref} className="block">
          <Button className="w-full" variant="outline" size="sm">
            {isAuthed ? "View Profile" : "Sign in to view"}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

function StartupCard({ s, isAuthed }: { s: any; isAuthed: boolean }) {
  const initials = (s.company_name ?? "S").slice(0, 1).toUpperCase();
  const startupHref = isAuthed
    ? `/startups/${s.id}`
    : `/login?redirect=${encodeURIComponent(`/startups/${s.id}`)}`;
  return (
    <Card className="group hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <div className="h-16 bg-gradient-to-br from-accent/30 to-accent/5 rounded-t-lg" />
      <CardContent className="pt-0 -mt-8 space-y-3">
        <div className="flex items-end justify-between">
          <Avatar className="h-16 w-16 ring-4 ring-background rounded-md">
            <AvatarImage src={s.logo_url} />
            <AvatarFallback className="bg-accent/30 rounded-md">{initials}</AvatarFallback>
          </Avatar>
          <Badge variant={s.hiring_status === "closed" ? "outline" : "default"}>
            {s.hiring_status === "closed" ? "Not hiring" : "Hiring"}
          </Badge>
        </div>
        <div>
          <div className="font-semibold leading-tight">{s.company_name}</div>
          <div className="text-xs text-muted-foreground">{s.founder_name ?? "Founder"}</div>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 min-h-[2rem]">
          {s.mission || s.bio || "Building the future."}
        </p>
        <div className="flex flex-wrap gap-1">
          {s.industry && <Badge variant="secondary" className="text-[10px]">{s.industry}</Badge>}
          {s.stage && <Badge variant="outline" className="text-[10px]">{s.stage}</Badge>}
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
          <div className="flex items-center gap-1"><Users className="h-3 w-3" />{s.team_size ?? "—"}</div>
          <div className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-400 text-amber-400" />{Number(s.rating ?? 0).toFixed(1)}</div>
          {s.website && <Globe className="h-3 w-3" />}
        </div>
        <Link to={startupHref} className="block">
          <Button className="w-full" variant="outline" size="sm">
            {isAuthed ? "View Startup" : "Sign in to view"}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
