import { TrendingUp, Users, MousePointerClick, DollarSign, ArrowUpRight } from "lucide-react";

export function HeroDashboard() {
  const bars = [42, 58, 49, 71, 65, 84, 78, 92];
  return (
    <div className="relative w-full max-w-[560px]">
      {/* glow */}
      <div className="absolute -inset-8 bg-gradient-brand opacity-20 blur-3xl rounded-full" />

      {/* main card */}
      <div className="relative rounded-2xl bg-white shadow-elegant border border-border/60 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Growth Overview</p>
            <p className="text-base font-display font-bold text-primary">Last 30 Days</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-[oklch(0.96_0.05_158)] px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00D084] animate-pulse" />
            <span className="text-[11px] font-semibold text-[#0a7a4f]">Live</span>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <Kpi icon={Users} label="Leads" value="2,847" delta="+38%" />
          <Kpi icon={DollarSign} label="Revenue" value="$184K" delta="+62%" />
        </div>

        {/* chart */}
        <div className="rounded-xl bg-secondary/60 p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-foreground/70">Lead Growth</p>
            <span className="text-[11px] text-muted-foreground">8 weeks</span>
          </div>
          <div className="flex items-end justify-between gap-1.5 h-28">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-[#007BFF] to-[#00D084] animate-grow-bar"
                style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
              />
            ))}
          </div>
        </div>

        {/* rankings */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Mini icon={TrendingUp} label="SEO Rank" value="#3" hint="↑ from #11" />
          <Mini icon={MousePointerClick} label="Conv. Rate" value="6.8%" hint="↑ 2.1%" />
        </div>
      </div>

      {/* floating cards */}
      <div className="hidden sm:flex absolute -top-6 -right-6 animate-float-slow items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-elegant border border-border/60">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-[oklch(0.96_0.05_158)]">
          <ArrowUpRight className="h-4 w-4 text-[#0a7a4f]" />
        </div>
        <div>
          <p className="text-[10px] font-medium text-muted-foreground leading-none">ROAS</p>
          <p className="text-sm font-display font-bold text-primary leading-tight">4.8×</p>
        </div>
      </div>

      <div className="hidden sm:block absolute -bottom-6 -left-6 animate-float-slower rounded-xl glass px-3.5 py-2.5 shadow-elegant">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-[#007BFF] to-[#0A2540] border-2 border-white" />
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-[#00D084] to-[#007BFF] border-2 border-white" />
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-[#0A2540] to-[#00D084] border-2 border-white" />
          </div>
          <p className="text-[11px] font-semibold text-primary">+247 new leads today</p>
        </div>
      </div>
    </div>
  );
}

function Kpi({ icon: Icon, label, value, delta }: { icon: typeof Users; label: string; value: string; delta: string }) {
  return (
    <div className="rounded-xl border border-border/60 p-3.5">
      <div className="flex items-center justify-between mb-2">
        <div className="grid h-7 w-7 place-items-center rounded-md bg-primary/5">
          <Icon className="h-3.5 w-3.5 text-primary" />
        </div>
        <span className="text-[10px] font-semibold text-[#0a7a4f] bg-[oklch(0.96_0.05_158)] px-1.5 py-0.5 rounded">
          {delta}
        </span>
      </div>
      <p className="text-[11px] text-muted-foreground">{label}</p>
      <p className="font-display font-bold text-lg text-primary leading-tight">{value}</p>
    </div>
  );
}

function Mini({ icon: Icon, label, value, hint }: { icon: typeof Users; label: string; value: string; hint: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/5">
        <Icon className="h-4 w-4 text-brand" />
      </div>
      <div>
        <p className="text-[10px] text-muted-foreground">{label}</p>
        <p className="font-display font-bold text-sm text-primary leading-tight">{value}</p>
        <p className="text-[10px] text-[#0a7a4f] font-medium">{hint}</p>
      </div>
    </div>
  );
}
