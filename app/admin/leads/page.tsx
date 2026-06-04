import { redirect } from "next/navigation";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  createSupabaseServerClient,
  hasSupabaseEnv,
} from "@/lib/supabase/server";
import type { LeadRow } from "@/lib/supabase/types";

export const metadata = {
  title: "线索后台",
  description: "管理员查看免费资料领取和报名意向线索。",
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function sourceLabel(source: LeadRow["source"]) {
  return {
    home: "首页",
    free: "免费资料",
    apply: "报名页",
  }[source];
}

function kindLabel(kind: LeadRow["lead_kind"]) {
  return {
    free_pack: "资料领取",
    camp_apply: "报名意向",
    general_interest: "泛咨询",
  }[kind];
}

export default async function AdminLeadsPage() {
  if (!hasSupabaseEnv()) {
    return (
      <section className="section-shell min-h-[calc(100svh-8rem)] py-14 md:py-20">
        <div className="glass-panel max-w-2xl rounded-lg p-6">
          <LockKeyhole className="h-7 w-7 text-amber-200" />
          <h1 className="mt-4 text-3xl font-semibold text-white">还没有配置 Supabase</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            后台依赖 Supabase Auth、profiles.role 和 leads RLS。请先配置环境变量并执行
            `supabase/schema.sql`。
          </p>
        </div>
      </section>
    );
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/admin/leads");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    return (
      <section className="section-shell min-h-[calc(100svh-8rem)] py-14 md:py-20">
        <div className="glass-panel max-w-2xl rounded-lg p-6">
          <ShieldCheck className="h-7 w-7 text-cyan-200" />
          <h1 className="mt-4 text-3xl font-semibold text-white">需要管理员权限</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            当前账号不是 admin。请在 Supabase profiles 表中将对应用户的 role 设置为
            `admin` 后再访问。
          </p>
        </div>
      </section>
    );
  }

  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  const leads = (data ?? []) as LeadRow[];

  return (
    <section className="section-shell py-14 md:py-20">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <Badge variant="warm">Admin</Badge>
          <h1 className="mt-3 text-4xl font-semibold text-white">线索后台</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            查看最近 100 条免费资料领取和报名意向线索。匿名用户不能读取这里的数据。
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-slate-300">
          共 {leads.length} 条
        </div>
      </div>

      {error ? (
        <div className="mt-8 rounded-lg border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-100">
          读取失败：{error.message}
        </div>
      ) : null}

      <div className="mt-8 overflow-hidden rounded-lg border border-white/10 bg-slate-950/50">
        <div className="hidden grid-cols-[1.1fr_1fr_0.8fr_0.9fr_1.2fr] gap-4 border-b border-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-normal text-slate-500 md:grid">
          <span>联系人</span>
          <span>来源</span>
          <span>身份</span>
          <span>时间</span>
          <span>备注</span>
        </div>
        <div className="divide-y divide-white/10">
          {leads.length > 0 ? (
            leads.map((lead) => (
              <article
                key={lead.id}
                className="grid gap-3 px-4 py-4 text-sm md:grid-cols-[1.1fr_1fr_0.8fr_0.9fr_1.2fr] md:gap-4"
              >
                <div>
                  <p className="font-semibold text-white">{lead.name}</p>
                  <p className="mt-1 text-slate-400">{lead.phone}</p>
                  {lead.email ? <p className="mt-1 text-slate-500">{lead.email}</p> : null}
                </div>
                <div>
                  <Badge variant={lead.lead_kind === "camp_apply" ? "warm" : "default"}>
                    {kindLabel(lead.lead_kind)}
                  </Badge>
                  <p className="mt-2 text-slate-400">{sourceLabel(lead.source)}</p>
                </div>
                <div className="text-slate-300">
                  <p>{lead.identity}</p>
                  <p className="mt-1 text-slate-500">{lead.student_stage}</p>
                  {lead.city ? <p className="mt-1 text-slate-500">{lead.city}</p> : null}
                </div>
                <p className="text-slate-400">{formatDate(lead.created_at)}</p>
                <div className="text-slate-400">
                  {lead.interest ? <p className="text-slate-300">{lead.interest}</p> : null}
                  <p className="mt-1 leading-6">{lead.note || "无补充说明"}</p>
                </div>
              </article>
            ))
          ) : (
            <div className="p-6 text-sm text-slate-400">暂无线索。</div>
          )}
        </div>
      </div>
    </section>
  );
}
