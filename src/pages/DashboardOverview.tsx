import { motion } from "framer-motion";
import { BarChart3, Mail, Megaphone, Users, TrendingUp, ArrowUpRight, ArrowDownRight, Eye, MousePointerClick, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const stats = [
  { label: "Total Campaigns", value: "24", change: "+12%", up: true, icon: Megaphone },
  { label: "Email Subscribers", value: "8,432", change: "+8.2%", up: true, icon: Mail },
  { label: "Engagement Rate", value: "4.6%", change: "+0.8%", up: true, icon: MousePointerClick },
  { label: "Total Reach", value: "142K", change: "-2.1%", up: false, icon: Eye },
];

const chartData = [
  { name: "Mon", engagement: 2400, reach: 4000 },
  { name: "Tue", engagement: 1398, reach: 3000 },
  { name: "Wed", engagement: 3800, reach: 5000 },
  { name: "Thu", engagement: 3908, reach: 4800 },
  { name: "Fri", engagement: 4800, reach: 6000 },
  { name: "Sat", engagement: 3200, reach: 4200 },
  { name: "Sun", engagement: 2900, reach: 3800 },
];

const recentCampaigns = [
  { name: "Product Launch Q1", platform: "Multi-platform", status: "Active", engagement: "3.2K" },
  { name: "Newsletter - March", platform: "Email", status: "Scheduled", engagement: "—" },
  { name: "Instagram Stories", platform: "Instagram", status: "Active", engagement: "1.8K" },
  { name: "LinkedIn Thought Leadership", platform: "LinkedIn", status: "Draft", engagement: "—" },
];

const statusColors: Record<string, string> = {
  Active: "bg-success/10 text-success",
  Scheduled: "bg-info/10 text-info",
  Draft: "bg-muted text-muted-foreground",
};

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back! Here's your marketing overview.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="mr-1.5 h-3.5 w-3.5" /> Schedule Post
          </Button>
          <Button variant="hero" size="sm">
            <Megaphone className="mr-1.5 h-3.5 w-3.5" /> New Campaign
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="shadow-card">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <stat.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? "text-success" : "text-destructive"}`}>
                    {stat.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {stat.change}
                  </span>
                </div>
                <p className="mt-3 text-2xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Chart */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Weekly Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(172, 66%, 50%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="reachGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(263, 70%, 58%)" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="hsl(263, 70%, 58%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" className="text-xs fill-muted-foreground" tickLine={false} axisLine={false} />
                <YAxis className="text-xs fill-muted-foreground" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                    fontSize: "12px",
                  }}
                />
                <Area type="monotone" dataKey="engagement" stroke="hsl(172, 66%, 50%)" fill="url(#engGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="reach" stroke="hsl(263, 70%, 58%)" fill="url(#reachGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Campaigns */}
      <Card className="shadow-card">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">Recent Campaigns</CardTitle>
            <Button variant="ghost" size="sm" className="text-xs text-primary">
              View All <ArrowUpRight className="ml-1 h-3 w-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {recentCampaigns.map((campaign) => (
              <div key={campaign.name} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-card-foreground">{campaign.name}</p>
                  <p className="text-xs text-muted-foreground">{campaign.platform}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-card-foreground">{campaign.engagement}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[campaign.status]}`}>
                    {campaign.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
