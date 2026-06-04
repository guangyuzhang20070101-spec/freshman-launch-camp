import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock3,
  Compass,
  FileCheck2,
  FileDown,
  Layers3,
  MessageSquareText,
  Orbit,
  ShieldCheck,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const trustPoints = [
  {
    title: "懂 AI 工具，也懂学生真实场景",
    description: "把 AI 用在资料整理、表达展示、学习规划，而不是停留在聊天和炫技。",
    icon: WandSparkles,
  },
  {
    title: "训练表达、认知和规划",
    description: "面向大学第一月会真实发生的自我介绍、课堂展示、小组协作和机会筛选。",
    icon: MessageSquareText,
  },
  {
    title: "家长能看见进展",
    description: "每周都有具体输出，不用靠焦虑式监督判断孩子有没有准备好。",
    icon: ShieldCheck,
  },
  {
    title: "审美和系统感在线",
    description: "用更接近未来学习平台的方式，帮助学生建立对大学生活的主动感。",
    icon: Sparkles,
  },
];

const problems = [
  "高考结束后突然失去目标，放松可以，但节奏容易完全断掉。",
  "不知道大学真正看重什么，专业、绩点、社团、竞赛都变成一团信息雾。",
  "表达能力还停在应试回答，面对自我介绍、课堂展示和小组合作会紧张。",
  "习惯被安排学习，不擅长自己规划任务、筛选机会和复盘行动。",
  "知道 AI 很重要，但不会把 AI 变成学习效率和作品输出能力。",
  "家长想支持孩子，却很难把握大学前这段时间该管什么、不该管什么。",
];

const solutionModules = [
  {
    title: "Cognition Upgrade",
    cn: "大学认知升级",
    description: "从高中应试节奏切换到大学成长逻辑，建立目标、机会和行动优先级。",
    outcomes: ["大学评价体系", "专业学习地图", "第一月规划表"],
    icon: Brain,
  },
  {
    title: "Expression Training",
    cn: "表达展示训练",
    description: "训练自我介绍、观点表达、课堂展示和小组沟通，让孩子开学敢说、会说。",
    outcomes: ["1 分钟自我介绍", "观点表达结构", "课堂展示讲稿"],
    icon: MessageSquareText,
  },
  {
    title: "AI Tools Practical Skills",
    cn: "AI 工具实战",
    description: "把 AI 用于信息整理、PPT 构思、英文阅读和学习计划，而不是浅层问答。",
    outcomes: ["AI 提示词模板", "AI 辅助 PPT", "学习任务流"],
    icon: Orbit,
  },
];

const journey = [
  {
    week: "Day 1-7",
    title: "从考后空白到清晰定位",
    description: "识别学生当前状态，建立大学第一月的目标和节奏。",
  },
  {
    week: "Day 8-14",
    title: "从不敢表达到有结构表达",
    description: "完成自我介绍、课堂发言和观点表达的初步训练。",
  },
  {
    week: "Day 15-21",
    title: "从会用 AI 到会产出作品",
    description: "用 AI 辅助资料整理、PPT 结构、讲稿和学习计划。",
  },
  {
    week: "Day 22-30",
    title: "从被动等待到主动开局",
    description: "生成大一机会清单和第一月行动地图，准备进入大学。",
  },
];

const proofCards = [
  {
    title: "University Launch Map",
    cn: "大学开局学习地图",
    description: "把专业学习、表达展示、社交探索和机会筛选放到一张清晰地图里。",
    icon: Compass,
  },
  {
    title: "AI Presentation Sprint",
    cn: "AI 辅助课堂展示",
    description: "从选题、结构、素材到讲稿，让学生做出开学后能用的展示作品。",
    icon: Layers3,
  },
  {
    title: "First Month Checklist",
    cn: "大一第一月清单",
    description: "不是堆任务，而是帮助学生知道哪些事先做、哪些事可以慢慢来。",
    icon: FileCheck2,
  },
];

function SectionHeader({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Badge variant="outline">{eyebrow}</Badge>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-normal text-white md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-slate-300 md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="film-grain relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-quantum-campus.png"
            alt="抽象量子粒子背景"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.48]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_24%,rgba(56,189,248,0.22),transparent_28%),radial-gradient(circle_at_54%_64%,rgba(167,139,250,0.16),transparent_34%),linear-gradient(90deg,rgba(5,7,13,0.98)_0%,rgba(7,10,18,0.84)_48%,rgba(5,7,13,0.64)_100%)]" />
          <div className="quantum-field" />
          <div className="ambient-shape left-[58%] top-[18%] h-44 w-44 bg-cyan-300/[0.16]" />
          <div className="ambient-shape right-[8%] top-[42%] h-32 w-32 bg-violet-300/[0.14] [animation-delay:-5s]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/70 to-transparent" />
        </div>

        <div className="section-shell grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
          <div className="max-w-4xl space-y-8">
            <Badge variant="warm">Premium AI Education Program</Badge>
            <div className="space-y-6">
              <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-normal text-white md:text-7xl">
                高考后的30天，
                <span className="text-gradient animate-shimmer">重建大学开局能力</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
                面向高考毕业生和准大一新生，用 30 天完成从应试学习到大学成长的切换：
                认知升级、表达训练、AI 工具实战和第一月行动规划。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/free">
                  <FileDown className="h-5 w-5" />
                  免费领取资料包
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/camp">
                  了解训练营
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
              {["表达展示", "AI 素养", "大学规划"].map((item) => (
                <div
                  key={item}
                  className="premium-chip"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_16px_rgba(103,232,249,0.7)]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden min-h-[560px] md:block">
            <div className="absolute left-[6%] top-[6%] h-64 w-64 rounded-[42%] border border-cyan-200/20 bg-cyan-200/[0.055] blur-[1px] animate-drift" />
            <div className="absolute right-[4%] top-[20%] h-48 w-48 rounded-[38%] border border-violet-200/20 bg-violet-200/[0.07] blur-[1px] animate-drift [animation-delay:-8s]" />
            <div className="hero-orb absolute left-[20%] top-[20%]" />
            <div className="absolute bottom-[12%] left-[2%] w-[82%] rounded-lg border border-white/10 bg-slate-950/45 p-5 shadow-glass backdrop-blur-2xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">30-Day Signal</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">从迷茫到主动开局</h2>
                </div>
                <Sparkles className="h-6 w-6 text-amber-200" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {["Cognition", "Expression", "AI Tools"].map((item) => (
                  <div key={item} className="rounded-md border border-white/10 bg-white/[0.045] px-3 py-4 text-center text-sm text-slate-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <SectionHeader
          eyebrow="TRUST"
          title="年轻、懂未来，也足够专业克制"
          description="这个训练营不制造焦虑，也不承诺夸张结果。我们只聚焦大学开局阶段真正用得上的能力，并让学生做出看得见的成果。"
          center
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="premium-card group">
                <Icon className="h-6 w-6 text-cyan-100 transition group-hover:text-amber-100" />
                <h3 className="mt-5 text-lg font-semibold leading-7 text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-20 md:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
          <SectionHeader
            eyebrow="PROBLEM"
            title="高考结束后，学生不是不努力，而是不知道下一套规则是什么"
            description="大学不会像高中一样给出每一天的安排。真正需要提前准备的，是从被动完成任务，切换到主动定义方向。"
          />
          <div className="grid gap-3">
            {problems.map((problem, index) => (
              <div
                key={problem}
                className="flex gap-4 rounded-lg border border-white/10 bg-slate-950/[0.42] p-4 transition hover:border-cyan-200/30 hover:bg-white/[0.055]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/[0.06] text-xs font-semibold text-cyan-100">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-7 text-slate-300">{problem}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <SectionHeader
          eyebrow="SOLUTION"
          title="三条主线，帮助学生完成大学前的能力转场"
          description="内容保持清晰、实用、可输出。学生能理解，家长也能判断训练是否真正发生。"
          center
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {solutionModules.map((module) => {
            const Icon = module.icon;
            return (
              <article key={module.title} className="premium-card min-h-[360px]">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{module.title}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">{module.cn}</h3>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-md border border-cyan-200/20 bg-cyan-200/10 text-cyan-100">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-400">{module.description}</p>
                <div className="mt-7 grid gap-3">
                  {module.outcomes.map((outcome) => (
                    <div key={outcome} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-200" />
                      {outcome}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-950/45 py-20 md:py-28">
        <div className="section-shell">
          <SectionHeader
            eyebrow="30-DAY GROWTH JOURNEY"
            title="从考后迷茫，到带着作品和计划进入大学"
            description="30 天不是高压补课，而是一条轻量、清晰、可跟进的成长路线。"
          />
          <div className="relative mt-12 grid gap-4 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-cyan-200/0 via-cyan-200/[0.35] to-amber-200/0 lg:block" />
            {journey.map((item) => (
              <article key={item.week} className="relative rounded-lg border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-md border border-cyan-200/25 bg-slate-950 text-sm font-semibold text-cyan-100 shadow-glow">
                  {item.week.split("-")[0].replace("Day ", "D")}
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{item.week}</p>
                <h3 className="mt-3 text-xl font-semibold leading-7 text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <SectionHeader
            eyebrow="FOR PARENTS"
            title="让家长放心：不焦虑、不玄学，进展可见"
            description="这不是把大学提前变成新一轮内卷，而是用结构化训练帮助孩子获得主动感、表达力和工具能力。"
          />
          <div className="grid gap-4">
            {[
              { title: "每周有可见输出", text: "规划表、自我介绍、AI 辅助 PPT、机会清单都能被家长和学生共同查看。" },
              { title: "学习节奏不过载", text: "高考后仍然需要休息，所以训练任务保持轻量，但保持稳定推进。" },
              { title: "沟通更清晰", text: "家长不用每天追问“你准备了吗”，而是围绕具体成果进行更平和的沟通。" },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-5">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-amber-200" />
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-20 md:py-28">
        <div className="section-shell">
          <SectionHeader
            eyebrow="VISUAL PROOF"
            title="用具体作品证明训练价值"
            description="不用写实图库，用抽象预览卡呈现学生会产出的学习地图、清单、展示和 AI 工具实践结果。"
            center
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {proofCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="proof-card">
                  <div className="proof-visual">
                    <div className="proof-ring" />
                    <Icon className="relative z-10 h-10 w-10 text-cyan-100" />
                  </div>
                  <p className="mt-6 text-xs uppercase tracking-[0.18em] text-slate-500">{card.title}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{card.cn}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.18),transparent_34%),radial-gradient(circle_at_82%_62%,rgba(251,191,36,0.11),transparent_26%)]" />
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-6">
            <Badge variant="warm">START SOFTLY</Badge>
            <h2 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
              先领资料，再判断是否需要完整训练
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              如果你希望孩子在大学开始前更有方向、更会表达、更能使用 AI 工具，
              可以先领取资料包，或提交训练营报名意向。
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/free">
                  免费领取资料包
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/apply">
                  报名意向
                  <Clock3 className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
          <LeadForm
            kind="free_pack"
            source="home"
            title="领取大学开局资料包"
            description="字段尽量少，只用于资料发送和必要沟通。"
            defaultInterest="免费资料包"
            submitLabel="免费领取资料包"
            compact
          />
        </div>
      </section>
    </>
  );
}
