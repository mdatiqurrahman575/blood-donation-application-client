"use client";

import React, { useEffect, useState } from "react";
import { Users, Wallet, Droplet, Loader2, BarChart3 } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import axiosInstance from "@/lib/axios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminStatsView() {
  const [stats, setStats] = useState(null);
  const [chartPeriod, setChartPeriod] = useState("daily");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosInstance.get("/stats");
        if (res.data?.success) {
          setStats(res.data.data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Registered Donors",
      count: stats?.totalDonors ?? 0,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Organization Funding",
      count: `৳ ${(stats?.totalFunding ?? 0).toLocaleString()}`,
      icon: Wallet,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Blood Requests",
      count: stats?.totalRequests ?? 0,
      icon: Droplet,
      color: "bg-rose-50 text-rose-600",
    },
  ];

  const activeChartData = stats?.charts?.[chartPeriod] || [];
  return (
    <div className="space-y-8">
      {/* 3 Featured Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Card
              key={idx}
              className="border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {card.title}
                  </p>
                  <p className="text-3xl font-extrabold text-slate-900">
                    {card.count}
                  </p>
                </div>
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.color}`}
                >
                  <Icon className="h-7 w-7" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Daily, Weekly, Monthly Donation Requests Chart */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
          <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-rose-600" />
            Blood Donation Requests Analytics
          </CardTitle>

          <div className="flex items-center gap-2">
            {["daily", "weekly", "monthly"].map((period) => (
              <Button
                key={period}
                size="sm"
                variant={chartPeriod === period ? "default" : "outline"}
                onClick={() => setChartPeriod(period)}
                className={
                  chartPeriod === period
                    ? "bg-rose-600 hover:bg-rose-700 text-white capitalize"
                    : "capitalize"
                }
              >
                {period}
              </Button>
            ))}
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {activeChartData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-sm text-slate-500">
              Not enough data available for {chartPeriod} chart yet.
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activeChartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                  />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar
                    dataKey="requests"
                    fill="#e11d48"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
