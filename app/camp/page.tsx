import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Target } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { courseModules, outcomes } from "@/lib/data";

export const metadata = {
  title: "训练营详情",
  description: "了解准大一30天大学开局训练营的课程模块、训练成果和适合人群。",
};

export default function CampPage() {
  return (
    <>
      <section className="section-shell grid gap-10 py-14 md:grid-cols-[1fr_0.85fr] md:py-20">
        <div className="space-y-7">
          <Badge variant="warm">训练营详情</Badge>
          <div className="space-y-5">
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
              从高考结束到大学报到，中间这 30 天可以更有方向
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              训练营不提前灌大学课程，而是训练大学开局必需的底层能力：
              认知转换、表达展示、AI工具使用、机会筛选和行动规划。
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/apply">
                报名意向
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/free">先领取免费资料</Link>
            </Button>
          </div>
        </div>
        <div className="glass-panel rounded-lg p-5">
          <div className="grid gap-4">
            {[
              { label: "周期", value: "30 天", icon: CalendarDays },
              { label: "节奏", value: "轻量任务 + 作品输出", icon: Clock },
              { label: "目标", value: "开学前建立主动感", icon: Target },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-4 rounded-md bg-white/[0.045] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <p className="font-semibold text-white">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.035] py-16 md:py-24">
        <div className="section-shell">
          <SectionHeading
            eyebrow="课程结构"
            title="四周训练路径"
            description="每一周都对应一个明确产出，避免只听课不行动。"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {courseModules.map((module) => {
              const Icon = module.icon;
              return (
                <article key={module.title} className="rounded-lg border border-white/10 bg-slate-950/45 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <Badge>{module.eyebrow}</Badge>
                    <Icon className="h-5 w-5 text-teal-200" />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-white">{module.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{module.description}</p>
                  <ul className="mt-4 grid gap-2">
                    {module.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell py-16 md:py-24">
        <SectionHeading
          eyebrow="最终成果"
          title="每个成果都能在大学第一月直接使用"
          align="center"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
                <Icon className="h-6 w-6 text-cyan-200" />
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-950/55 py-16">
        <div className="section-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <Badge variant="warm">下一步</Badge>
            <h2 className="mt-3 text-3xl font-semibold text-white">先确认是否适合参加</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              填写意向后，我们会根据阶段和目标做一次简单确认。
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/apply">
              报名意向
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
