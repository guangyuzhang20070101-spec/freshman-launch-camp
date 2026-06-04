import { FileDown, Gift, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { freeResources } from "@/lib/data";

export const metadata = {
  title: "免费资料领取",
  description: "领取准大一大学开局资料包，包含开学准备清单、第一月规划表和AI辅助展示提示词。",
};

export default function FreePage() {
  return (
    <>
      <section className="section-shell grid gap-10 py-14 md:grid-cols-[0.9fr_1.1fr] md:py-20">
        <div className="space-y-6">
          <Badge variant="warm">免费资料包</Badge>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
            先用一份资料，把大学开局想清楚
          </h1>
          <p className="text-base leading-8 text-slate-300 md:text-lg">
            适合高考毕业生、准大一新生和家长一起看。你会拿到准备清单、
            规划模板、AI辅助课堂展示提示词和家长沟通版建议。
          </p>
          <div className="grid gap-3">
            {freeResources.map((resource) => (
              <div key={resource} className="flex items-center gap-3 rounded-md bg-white/[0.05] p-3 text-sm text-slate-300">
                <FileDown className="h-4 w-4 text-cyan-200" />
                {resource}
              </div>
            ))}
          </div>
        </div>
        <LeadForm
          kind="free_pack"
          source="free"
          title="免费领取资料包"
          description="提交后用于资料发送和必要沟通，不会公开你的信息。"
          defaultInterest="免费资料包"
          submitLabel="免费领取资料包"
        />
      </section>

      <section className="border-y border-white/10 bg-white/[0.035] py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading
            eyebrow="资料适合谁"
            title="不是鸡血清单，而是一份开学前可讨论的行动框架"
            align="center"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "学生自己看",
                description: "快速知道大学第一月会遇到哪些场景，提前准备表达和工具。",
                icon: Gift,
              },
              {
                title: "家长一起看",
                description: "理解孩子进入大学后的变化，减少只盯成绩的沟通冲突。",
                icon: ShieldCheck,
              },
              {
                title: "报名前判断",
                description: "先看资料，再决定是否需要完整 30 天训练营。",
                icon: FileDown,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg border border-white/10 bg-slate-950/45 p-5">
                  <Icon className="h-6 w-6 text-amber-200" />
                  <h2 className="mt-4 text-lg font-semibold text-white">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
