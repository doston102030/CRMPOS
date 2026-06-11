import React from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Card, useApp } from "../ui";
import { tip } from "../theme";
import { SALES_TREND, TOP_PERFUMES } from "../data";

export default function Analytics() {
  const { T } = useApp();
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card className="p-5"><div className="text-lg font-semibold mb-4" style={{ color: T.text }}>Foyda trendi (mln so'm)</div><ResponsiveContainer width="100%" height={260}><AreaChart data={SALES_TREND} margin={{ left: -22, right: 6, top: 6 }}><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={T.green} stopOpacity={0.4} /><stop offset="100%" stopColor={T.green} stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke={T.gridLine} vertical={false} /><XAxis dataKey="d" stroke={T.faint} fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke={T.faint} fontSize={12} tickLine={false} axisLine={false} /><Tooltip contentStyle={tip(T)} /><Area type="monotone" dataKey="v" stroke={T.green} strokeWidth={2.5} fill="url(#g2)" /></AreaChart></ResponsiveContainer></Card>
      <Card className="p-5"><div className="text-lg font-semibold mb-4" style={{ color: T.text }}>TOP mahsulotlar (dona)</div><ResponsiveContainer width="100%" height={260}><BarChart data={TOP_PERFUMES} margin={{ left: -22, right: 6, top: 6 }}><CartesianGrid strokeDasharray="3 3" stroke={T.gridLine} vertical={false} /><XAxis dataKey="name" stroke={T.faint} fontSize={10} tickLine={false} axisLine={false} interval={0} /><YAxis stroke={T.faint} fontSize={12} tickLine={false} axisLine={false} /><Tooltip cursor={{ fill: T.chartHover }} contentStyle={tip(T)} /><Bar dataKey="sold" fill={T.gold2} radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></Card>
    </div>
  );
}
