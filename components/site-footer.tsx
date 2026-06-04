import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { navItems } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/60">
      <div className="section-shell grid gap-8 py-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldCheck className="h-4 w-4 text-cyan-200" />
            准大一30天大学开局训练营
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            为高考毕业生和家长提供大学认知转换、表达训练、AI工具使用和机会地图。
            MVP 版本用于展示训练营、承接资料领取与报名意向。
          </p>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Mail className="h-4 w-4" />
            contact@example.com
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm md:justify-self-end">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-slate-400 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/dashboard" className="text-slate-400 transition hover:text-white">
            学员中心
          </Link>
          <Link href="/admin/leads" className="text-slate-400 transition hover:text-white">
            管理后台
          </Link>
        </div>
      </div>
    </footer>
  );
}
