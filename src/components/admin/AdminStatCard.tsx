import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface AdminStatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  iconColor?: string;
  iconBg?: string;
  href?: string;
  delta?: {
    label: string;
    trend: "up" | "down" | "neutral";
  };
}

function resolveStatAccentBorder(iconColor: string): string {
  if (iconColor.includes("emerald") || iconColor.includes("green")) return "border-l-emerald-600";
  if (iconColor.includes("amber") || iconColor.includes("yellow") || iconColor.includes("orange")) return "border-l-amber-500";
  if (iconColor.includes("red") || iconColor.includes("rose")) return "border-l-rose-600";
  if (iconColor.includes("purple") || iconColor.includes("violet") || iconColor.includes("indigo")) return "border-l-indigo-600";
  if (iconColor.includes("teal") || iconColor.includes("cyan")) return "border-l-teal-600";
  if (iconColor.includes("blue")) return "border-l-blue-600";
  return "border-l-[#253775]";
}

export function AdminStatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor = "text-[#253775]",
  iconBg = "bg-blue-50",
  href,
  delta,
}: AdminStatCardProps) {
  const leftAccent = resolveStatAccentBorder(iconColor);
  const content = (
    <div className={`bg-white rounded-2xl border border-gvk-border border-l-4 ${leftAccent} p-3.5 sm:p-5 shadow-card hover:shadow-elevated transition-all flex flex-col justify-between group h-full`}>
      <div className="flex items-start justify-between gap-2 sm:gap-3">
        <div className="space-y-1 min-w-0">
          <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-wider text-gvk-text-secondary block leading-tight">
            {title}
          </span>
          <div suppressHydrationWarning className="text-xl sm:text-3xl font-black text-gvk-navy tracking-tight font-mono">
            {value}
          </div>
        </div>
        <div
          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${iconBg} ${iconColor}`}
        >
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
      </div>

      {(subtitle || delta || href) && (
        <div className="pt-2.5 sm:pt-3 mt-2.5 sm:mt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          <span suppressHydrationWarning className="text-gvk-text-muted truncate">
            {delta ? (
              <span
                className={`font-semibold ${
                  delta.trend === "up"
                    ? "text-emerald-600"
                    : delta.trend === "down"
                    ? "text-red-600"
                    : "text-slate-500"
                }`}
              >
                {delta.label}
              </span>
            ) : (
              subtitle
            )}
          </span>

          {href && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#253775] group-hover:text-blue-700 transition-colors shrink-0">
              <span>View</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return <Link href={href} className="block h-full">{content}</Link>;
  }

  return content;
}
