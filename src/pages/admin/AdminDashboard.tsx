import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  FileSignature,
  LayoutDashboard,
  Save,
  Settings,
  Shield,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { fmtUSD } from "@/lib/currency";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type StatusItem = { label: string; count: number };
type GrowthPoint = { date: string; users: number; projects: number; submissions: number; contracts: number };
type RevenuePoint = { date: string; gmv: number; revenue: number };

type AdminAnalytics = {
  growth: GrowthPoint[];
  revenueTrend: RevenuePoint[];
  projectStatuses: StatusItem[];
  submissionStatuses: StatusItem[];
  contractStatuses: StatusItem[];
  disputeStatuses: StatusItem[];
  invoiceStatuses: StatusItem[];
  newUsers: number;
  newProjects: number;
  newSubmissions: number;
  newContracts: number;
  reportedVolume: number;
  feesPaid: number;
  feesUnpaid: number;
  feesIssued: number;
};

const EMPTY_ANALYTICS: AdminAnalytics = {
  growth: [],
  revenueTrend: [],
  projectStatuses: [],
  submissionStatuses: [],
  contractStatuses: [],
  disputeStatuses: [],
  invoiceStatuses: [],
  newUsers: 0,
  newProjects: 0,
  newSubmissions: 0,
  newContracts: 0,
  reportedVolume: 0,
  feesPaid: 0,
  feesUnpaid: 0,
  feesIssued: 0,
};

const toStatusItems = (rows: Array<{ status: string }> | null | undefined): StatusItem[] => {
  const counts = new Map<string, number>();
  (rows ?? []).forEach(({ status }) => counts.set(status, (counts.get(status) ?? 0) + 1));
  return [...counts.entries()]
    .map(([status, count]) => ({
      label: status.split("_").join(" ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
      count,
    }))
    .sort((a, b) => b.count - a.count);
};

function MetricCard({
  label,
  value,
  detail,
  icon: Icon,
  loading,
}: {
  label: string;
  value: string | number;
  detail?: string;
  icon: LucideIcon;
  loading: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-4 flex min-h-24 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="mt-1 text-xl font-semibold tabular-nums">{loading ? "—" : value}</p>
          {detail && <p className="mt-1 text-[11px] text-muted-foreground">{detail}</p>}
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted">
          <Icon className="h-4 w-4 text-muted-foreground" />
        </span>
      </CardContent>
    </Card>
  );
}

function StatusBreakdown({ title, description, items }: { title: string; description: string; items: StatusItem[] }) {
  const maxCount = Math.max(...items.map((item) => item.count), 1);
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{title}</CardTitle>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <p className="py-5 text-center text-sm text-muted-foreground">No records in this period.</p>
        ) : items.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="capitalize">{item.label}</span>
              <span className="tabular-nums text-muted-foreground">{item.count}</span>
            </div>
            <Progress value={(item.count / maxCount) * 100} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ChartEmpty({ text }: { text: string }) {
  return <div className="flex h-full min-h-48 items-center justify-center text-sm text-muted-foreground">{text}</div>;
}

export default function AdminDashboard() {
  const { role } = useAuth();
  const [kpis, setKpis] = useState<Record<string, number>>({});
  const [feed, setFeed] = useState<any[]>([]);
  const [alerts, setAlerts] = useState({ overdue: 0, openDisputes: 0, flagged: 0 });
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<AdminAnalytics>(EMPTY_ANALYTICS);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const isSuper = role === "super_admin";

  const load = async () => {
    const counts = async (table: string, filter?: (query: any) => any) => {
      let query: any = supabase.from(table as any).select("*", { count: "exact", head: true });
      if (filter) query = filter(query);
      const { count, error } = await query;
      return { value: count ?? 0, error };
    };

    const since = new Date(Date.now() - 29 * 864e5).toISOString();
    const [
      usersResult,
      startupsResult,
      buildersResult,
      projectsResult,
      openProjectsResult,
      submissionsResult,
      activeContractsResult,
      completedContractsResult,
      openDisputesResult,
      overdueInvoicesResult,
      flaggedResult,
      profilesRecent,
      projectsRecent,
      submissionsRecent,
      contractsRecent,
      disputesRecent,
      invoicesRecent,
      paymentRecordsRecent,
      paidInvoicesAll,
      unpaidInvoicesAll,
      settingsResult,
      logsResult,
    ] = await Promise.all([
      counts("profiles"),
      counts("user_roles", (query) => query.eq("role", "startup")),
      counts("user_roles", (query) => query.eq("role", "builder")),
      counts("projects"),
      counts("projects", (query) => query.eq("status", "open")),
      counts("submissions"),
      counts("contracts", (query) => query.in("status", ["contract_active", "approved", "active", "in_progress", "awaiting_release"])),
      counts("contracts", (query) => query.eq("status", "completed")),
      counts("disputes", (query) => query.eq("status", "open")),
      counts("commission_invoices", (query) => query.lt("due_date", new Date().toISOString().slice(0, 10)).neq("status", "paid")),
      counts("user_status", (query) => query.in("status", ["flagged", "suspended", "banned", "under_review"])),
      supabase.from("profiles").select("created_at").gte("created_at", since).order("created_at").limit(5000),
      supabase.from("projects").select("created_at,status").gte("created_at", since).order("created_at").limit(5000),
      supabase.from("submissions").select("created_at,status").gte("created_at", since).order("created_at").limit(5000),
      supabase.from("contracts").select("created_at,status").gte("created_at", since).order("created_at").limit(5000),
      supabase.from("disputes").select("created_at,status").gte("created_at", since).order("created_at").limit(5000),
      supabase.from("commission_invoices").select("created_at,commission_amount,status").gte("created_at", since).order("created_at").limit(5000),
      supabase.from("payment_records").select("declared_at,declared_amount").gte("declared_at", since).order("declared_at").limit(5000),
      supabase.from("commission_invoices").select("commission_amount").eq("status", "paid"),
      supabase.from("commission_invoices").select("commission_amount").neq("status", "paid"),
      supabase.from("platform_settings").select("key,value"),
      supabase.from("admin_audit_logs").select("*").order("created_at", { ascending: false }).limit(25),
    ]);

    const allErrors = [
      usersResult.error, startupsResult.error, buildersResult.error, projectsResult.error,
      openProjectsResult.error, submissionsResult.error, activeContractsResult.error,
      completedContractsResult.error, openDisputesResult.error, overdueInvoicesResult.error,
      flaggedResult.error, profilesRecent.error, projectsRecent.error, submissionsRecent.error,
      contractsRecent.error, disputesRecent.error, invoicesRecent.error, paymentRecordsRecent.error,
      paidInvoicesAll.error, unpaidInvoicesAll.error, settingsResult.error, logsResult.error,
    ];
    const firstError = allErrors.find((error) => error);
    setLoadError(firstError?.message ?? null);

    const profileRows = profilesRecent.data ?? [];
    const projectRows = projectsRecent.data ?? [];
    const submissionRows = submissionsRecent.data ?? [];
    const contractRows = contractsRecent.data ?? [];
    const disputeRows = disputesRecent.data ?? [];
    const invoiceRows = invoicesRecent.data ?? [];
    const paymentRows = paymentRecordsRecent.data ?? [];

    const daily = new Map<string, GrowthPoint>();
    const revenueDaily = new Map<string, RevenuePoint>();
    for (let offset = 29; offset >= 0; offset -= 1) {
      const day = new Date();
      day.setHours(12, 0, 0, 0);
      day.setDate(day.getDate() - offset);
      const key = day.toISOString().slice(0, 10);
      const label = day.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      daily.set(key, { date: label, users: 0, projects: 0, submissions: 0, contracts: 0 });
      revenueDaily.set(key, { date: label, gmv: 0, revenue: 0 });
    }

    const addGrowthRows = (rows: Array<{ created_at: string }>, key: "users" | "projects" | "submissions" | "contracts") => {
      rows.forEach((row) => {
        const bucket = daily.get(row.created_at.slice(0, 10));
        if (bucket) bucket[key] += 1;
      });
    };
    addGrowthRows(profileRows, "users");
    addGrowthRows(projectRows, "projects");
    addGrowthRows(submissionRows, "submissions");
    addGrowthRows(contractRows, "contracts");

    paymentRows.forEach((row) => {
      const bucket = revenueDaily.get(row.declared_at.slice(0, 10));
      if (bucket) bucket.gmv += Number(row.declared_amount || 0);
    });
    invoiceRows.forEach((row) => {
      const bucket = revenueDaily.get(row.created_at.slice(0, 10));
      if (bucket && row.status === "paid") bucket.revenue += Number(row.commission_amount || 0);
    });

    const paidFees = invoiceRows
      .filter((row) => row.status === "paid")
      .reduce((sum, row) => sum + Number(row.commission_amount || 0), 0);
    const feesIssued = invoiceRows.reduce((sum, row) => sum + Number(row.commission_amount || 0), 0);
    const totalPaid = (paidInvoicesAll.data ?? []).reduce((sum, row) => sum + Number(row.commission_amount || 0), 0);
    const totalUnpaid = (unpaidInvoicesAll.data ?? []).reduce((sum, row) => sum + Number(row.commission_amount || 0), 0);
    const reportedVolume = paymentRows.reduce((sum, row) => sum + Number(row.declared_amount || 0), 0);

    setKpis({
      users: usersResult.value,
      startups: startupsResult.value,
      builders: buildersResult.value,
      projects: projectsResult.value,
      openProjects: openProjectsResult.value,
      submissions: submissionsResult.value,
      activeContracts: activeContractsResult.value,
      completedContracts: completedContractsResult.value,
      openDisputes: openDisputesResult.value,
      gmv: reportedVolume,
      revenue: totalPaid,
      pending: totalUnpaid,
    });
    setAlerts({ overdue: overdueInvoicesResult.value, openDisputes: openDisputesResult.value, flagged: flaggedResult.value });
    setAnalytics({
      growth: [...daily.values()],
      revenueTrend: [...revenueDaily.values()],
      projectStatuses: toStatusItems(projectRows),
      submissionStatuses: toStatusItems(submissionRows),
      contractStatuses: toStatusItems(contractRows),
      disputeStatuses: toStatusItems(disputeRows),
      invoiceStatuses: toStatusItems(invoiceRows),
      newUsers: profileRows.length,
      newProjects: projectRows.length,
      newSubmissions: submissionRows.length,
      newContracts: contractRows.length,
      reportedVolume,
      feesPaid: paidFees,
      feesUnpaid: Math.max(feesIssued - paidFees, 0),
      feesIssued,
    });

    const nextSettings: Record<string, string> = {};
    (settingsResult.data ?? []).forEach((row) => {
      nextSettings[row.key] = typeof row.value === "string" ? row.value : JSON.stringify(row.value);
    });
    setSettings(nextSettings);
    setFeed(logsResult.data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void load();
    const timer = setInterval(() => void load(), 60000);
    return () => clearInterval(timer);
  }, []);

  const saveSetting = async (key: string) => {
    setSavingKey(key);
    let parsed: any = settings[key];
    try { parsed = JSON.parse(settings[key]); } catch { /* keep as string */ }
    const { error } = await supabase.from("platform_settings").upsert({ key, value: parsed });
    setSavingKey(null);
    if (error) return toast.error(error.message);
    toast.success(`${key} updated`);
  };

  const kpiCards = useMemo(() => [
    { label: "Total users", value: kpis.users, icon: Users },
    { label: "Active startups", value: kpis.startups, icon: Briefcase },
    { label: "Active builders", value: kpis.builders, icon: Users },
    { label: "Total projects", value: kpis.projects, icon: Briefcase },
    { label: "Active contracts", value: kpis.activeContracts, icon: FileSignature },
    { label: "Reported payment volume · 30d", value: fmtUSD(kpis.gmv ?? 0), icon: TrendingUp },
    { label: "Platform fees paid", value: fmtUSD(kpis.revenue ?? 0), icon: Wallet },
    { label: "Pending platform fees", value: fmtUSD(kpis.pending ?? 0), icon: Clock },
    { label: "Open disputes", value: kpis.openDisputes, icon: AlertTriangle },
  ], [kpis]);

  const settingDefs = [
    { key: "commission_rate", label: "Commission rate", help: "Decimal e.g. 0.15 = 15%" },
    { key: "placement_fee_percent", label: "Placement fee %", help: "Percent e.g. 8.33" },
    { key: "escrow_release_grace_days", label: "Escrow release grace (days)", help: "Integer" },
  ];
  const hasGrowth = analytics.growth.some((point) => point.users + point.projects + point.submissions + point.contracts > 0);
  const hasRevenue = analytics.revenueTrend.some((point) => point.gmv + point.revenue > 0);
  const feeCollectionRate = analytics.feesIssued > 0 ? Math.round((analytics.feesPaid / analytics.feesIssued) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold">
            <Shield className="h-6 w-6 text-primary" /> Admin Control Panel
          </h1>
          <p className="text-sm text-muted-foreground">Platform monitoring · {new Date().toLocaleString()}</p>
        </div>
        <Badge variant="outline" className="gap-1.5"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Live</Badge>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList aria-label="Admin analytics views" className="flex h-auto w-full justify-start gap-1 overflow-x-auto">
          <TabsTrigger value="overview" className="shrink-0 gap-2"><LayoutDashboard className="h-4 w-4" />Overview</TabsTrigger>
          <TabsTrigger value="growth" className="shrink-0 gap-2"><TrendingUp className="h-4 w-4" />Growth</TabsTrigger>
          <TabsTrigger value="marketplace" className="shrink-0 gap-2"><Briefcase className="h-4 w-4" />Marketplace</TabsTrigger>
          <TabsTrigger value="revenue" className="shrink-0 gap-2"><Wallet className="h-4 w-4" />Revenue</TabsTrigger>
          <TabsTrigger value="operations" className="shrink-0 gap-2"><BarChart3 className="h-4 w-4" />Operations</TabsTrigger>
        </TabsList>

        {loadError && <Alert variant="destructive"><AlertDescription>Some analytics could not be loaded: {loadError}</AlertDescription></Alert>}

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {kpiCards.map((item) => (
              <MetricCard key={item.label} label={item.label} value={item.value ?? 0} icon={item.icon} loading={loading} />
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader className="pb-3"><CardTitle className="flex items-center gap-2 text-base"><Activity className="h-4 w-4" /> Live activity feed</CardTitle></CardHeader>
              <CardContent>
                {feed.length === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">{loading ? "Loading recent activity…" : "No activity yet."}</p>
                ) : (
                  <div className="max-h-[480px] space-y-2 overflow-y-auto">
                    {feed.map((item) => (
                      <div key={item.id} className="flex items-start gap-3 rounded-md p-2 text-sm hover:bg-muted/50">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium">{item.action_type}</span>
                            {item.entity_type && <Badge variant="outline" className="text-[10px]">{item.entity_type}</Badge>}
                            {item.actor_role && <Badge variant="secondary" className="text-[10px]">{item.actor_role}</Badge>}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(item.created_at))} ago
                            {item.entity_id && <span className="font-mono"> · {String(item.entity_id).slice(0, 8)}</span>}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3"><CardTitle className="flex items-center gap-2 text-base"><AlertTriangle className="h-4 w-4 text-destructive" /> Alerts</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                <Link to="/admin/disputes" className="block rounded-md border p-3 hover:bg-muted/50">
                  <div className="flex items-center justify-between gap-3"><span className="text-sm">Open disputes</span><Badge variant={alerts.openDisputes > 0 ? "destructive" : "outline"}>{alerts.openDisputes}</Badge></div>
                </Link>
                <Link to="/admin/commissions" className="block rounded-md border p-3 hover:bg-muted/50">
                  <div className="flex items-center justify-between gap-3"><span className="text-sm">Overdue platform fees</span><Badge variant={alerts.overdue > 0 ? "destructive" : "outline"}>{alerts.overdue}</Badge></div>
                </Link>
                <Link to="/admin/users" className="block rounded-md border p-3 hover:bg-muted/50">
                  <div className="flex items-center justify-between gap-3"><span className="text-sm">Flagged accounts</span><Badge variant={alerts.flagged > 0 ? "destructive" : "outline"}>{alerts.flagged}</Badge></div>
                </Link>
                <Link to="/admin/audit-logs" className="block rounded-md border p-3 hover:bg-muted/50">
                  <div className="flex items-center justify-between gap-3"><span className="text-sm">Audit log</span><Badge variant="outline">View</Badge></div>
                </Link>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="pb-3"><CardTitle className="flex items-center gap-2 text-base"><Settings className="h-4 w-4" /> Platform settings</CardTitle></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {settingDefs.map((definition) => (
                <div key={definition.key} className="space-y-1.5">
                  <Label htmlFor={definition.key} className="text-xs">{definition.label}</Label>
                  <div className="flex gap-2">
                    <Input id={definition.key} value={settings[definition.key] ?? ""} onChange={(event) => setSettings({ ...settings, [definition.key]: event.target.value })} disabled={!isSuper} />
                    <Button size="icon" variant="outline" onClick={() => void saveSetting(definition.key)} disabled={!isSuper || savingKey === definition.key} title="Save">
                      <Save className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{definition.help}</p>
                </div>
              ))}
              {!isSuper && <p className="text-xs text-muted-foreground md:col-span-3">Only super admins can edit platform settings.</p>}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="growth" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard label="New accounts · 30d" value={analytics.newUsers} detail="Profiles created" icon={Users} loading={loading} />
            <MetricCard label="New project briefs · 30d" value={analytics.newProjects} detail="Projects created" icon={Briefcase} loading={loading} />
            <MetricCard label="New submissions · 30d" value={analytics.newSubmissions} detail="Builder submissions received" icon={CheckCircle2} loading={loading} />
            <MetricCard label="New contracts · 30d" value={analytics.newContracts} detail="Contracts created" icon={FileSignature} loading={loading} />
          </div>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Platform activity over time</CardTitle>
              <p className="text-xs text-muted-foreground">Daily records created in the last 30 days</p>
            </CardHeader>
            <CardContent className="h-[320px]">
              {!hasGrowth ? <ChartEmpty text={loading ? "Loading activity…" : "No activity recorded in the last 30 days."} /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.growth} margin={{ top: 5, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} minTickGap={24} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="users" name="Accounts" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="projects" name="Projects" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="submissions" name="Submissions" stroke="hsl(var(--destructive))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="contracts" name="Contracts" stroke="hsl(var(--muted-foreground))" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marketplace" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard label="All project briefs" value={kpis.projects ?? 0} icon={Briefcase} loading={loading} />
            <MetricCard label="Open project briefs" value={kpis.openProjects ?? 0} icon={Briefcase} loading={loading} />
            <MetricCard label="All submissions" value={kpis.submissions ?? 0} icon={CheckCircle2} loading={loading} />
            <MetricCard
              label="Submissions per new brief · 30d"
              value={analytics.newProjects > 0 ? (analytics.newSubmissions / analytics.newProjects).toFixed(1) : "—"}
              detail="New submissions divided by new briefs"
              icon={TrendingUp}
              loading={loading}
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <StatusBreakdown title="Recent project brief status" description="Current status of briefs created in the last 30 days" items={analytics.projectStatuses} />
            <StatusBreakdown title="Recent submission outcomes" description="Current status of submissions received in the last 30 days" items={analytics.submissionStatuses} />
          </div>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard label="Reported payment volume · 30d" value={fmtUSD(analytics.reportedVolume)} detail="Based on declared milestone payments" icon={TrendingUp} loading={loading} />
            <MetricCard label="Platform fees paid · 30d" value={fmtUSD(analytics.feesPaid)} detail="Invoices issued in this period" icon={Wallet} loading={loading} />
            <MetricCard label="Outstanding platform fees" value={fmtUSD(kpis.pending ?? 0)} detail="All unpaid invoices" icon={Clock} loading={loading} />
            <MetricCard label="Fee collection · 30d" value={`${feeCollectionRate}%`} detail={`${fmtUSD(analytics.feesPaid)} of ${fmtUSD(analytics.feesIssued)} invoiced`} icon={BarChart3} loading={loading} />
          </div>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base"><TrendingUp className="h-4 w-4" /> Payments and paid fees</CardTitle>
              <p className="text-xs text-muted-foreground">Daily reported milestone payments and paid platform invoices, by record date</p>
            </CardHeader>
            <CardContent className="h-[320px]">
              {!hasRevenue ? <ChartEmpty text={loading ? "Loading financial activity…" : "No payment activity recorded in the last 30 days."} /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.revenueTrend} margin={{ top: 5, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="date" tick={{ fontSize: 11 }} minTickGap={24} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(value: number | string) => fmtUSD(Number(value))} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="gmv" name="Reported payments" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="revenue" name="Paid platform fees" stroke="hsl(var(--accent))" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
          <StatusBreakdown title="Recent platform fee invoices" description="Invoice status at present for invoices created in the last 30 days" items={analytics.invoiceStatuses} />
        </TabsContent>

        <TabsContent value="operations" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard label="Contracts in progress" value={kpis.activeContracts ?? 0} detail="Signed or moving through delivery" icon={FileSignature} loading={loading} />
            <MetricCard label="Completed contracts" value={kpis.completedContracts ?? 0} icon={CheckCircle2} loading={loading} />
            <MetricCard label="Open disputes" value={alerts.openDisputes} icon={AlertTriangle} loading={loading} />
            <MetricCard label="Overdue fee invoices" value={alerts.overdue} icon={Clock} loading={loading} />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <StatusBreakdown title="Recent contract pipeline" description="Current status of contracts created in the last 30 days" items={analytics.contractStatuses} />
            <StatusBreakdown title="Recent dispute status" description="Disputes created in the last 30 days" items={analytics.disputeStatuses} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline"><Link to="/admin/disputes">Review disputes</Link></Button>
            <Button asChild variant="outline"><Link to="/admin/commissions">Review platform fees</Link></Button>
            <Button asChild variant="outline"><Link to="/admin/users">Review accounts</Link></Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}