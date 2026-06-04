import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "报名意向",
  description: "提交准大一30天大学开局训练营报名意向。",
};

export default function ApplyPage() {
  return (
    <>
      <section className="section-shell grid gap-10 py-14 md:grid-cols-[0.92fr_1.08fr] md:py-20">
        <div className="space-y-6">
          <Badge variant="warm">报名意向</Badge>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
            想参加训练营，先提交一个轻量意向
          </h1>
          <p className="text-base leading-8 text-slate-300 md:text-lg">
            我们会先确认学生阶段、目标、时间安排和家庭期待。适合再继续沟通，
            不适合也会给出资料和准备建议。
          </p>
          <div className="grid gap-3">
            {[
              "适合高考毕业生、准大一新生和关注大学适应的家长",
              "不做复杂支付流程，MVP 阶段先收集报名线索",
              "后台仅 admin 可查看线索，匿名用户不能读取数据",
            ].map((text) => (
              <div key={text} className="flex gap-3 rounded-md bg-white/[0.05] p-3 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-200" />
                {text}
              </div>
            ))}
          </div>
        </div>
        <LeadForm
          kind="camp_apply"
          source="apply"
          title="提交报名意向"
          description="只收必要信息，后续由顾问确认是否适合参加。"
          defaultInterest="30天训练营"
          submitLabel="提交报名意向"
        />
      </section>

      <section className="border-y border-white/10 bg-white/[0.035] py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading
            eyebrow="提交后会发生什么"
            title="简单、克制、以适配为先"
            align="center"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "1. 确认信息",
                description: "查看学生阶段、关注点、目标院校或专业方向。",
                icon: MessageCircle,
              },
              {
                title: "2. 判断适配",
                description: "确认训练营是否能解决当前最重要的问题。",
                icon: ShieldCheck,
              },
              {
                title: "3. 给出建议",
                description: "适合则沟通后续安排，不适合则先给资料和准备路径。",
                icon: CheckCircle2,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg border border-white/10 bg-slate-950/45 p-5">
                  <Icon className="h-6 w-6 text-cyan-200" />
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
