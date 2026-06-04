import { redirect } from "next/navigation";
import { BookOpen, CheckCircle2, LockKeyhole, Sparkles } from "lucide-react";
import { SignOutButton } from "@/components/sign-out-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  createSupabaseServerClient,
  hasSupabaseEnv,
} from "@/lib/supabase/server";
import Link from "next/link";

export const metadata = {
  title: "学员中心",
  description: "准大一30天大学开局训练营学员中心。",
};

type EnrollmentWithCourse = {
  status: string | null;
  courses: {
    title: string | null;
    summary: string | null;
  } | null;
};

export default async function DashboardPage() {
  if (!hasSupabaseEnv()) {
    return (
      <section className="section-shell min-h-[calc(100svh-8rem)] py-14 md:py-20">
        <div className="glass-panel max-w-2xl rounded-lg p-6">
          <LockKeyhole className="h-7 w-7 text-amber-200" />
          <h1 className="mt-4 text-3xl font-semibold text-white">还没有配置 Supabase</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            请先在 `.env.local` 中配置 Supabase URL 和 anon key，再登录学员中心。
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
    redirect("/login?next=/dashboard");
  }

  const [{ data: profile }, { data: enrollmentData }] = await Promise.all([
    supabase.from("profiles").select("full_name, role").eq("id", user.id).maybeSingle(),
    supabase
      .from("enrollments")
      .select("status, courses(title, summary)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const enrollments = (enrollmentData ?? []) as EnrollmentWithCourse[];

  return (
    <section className="section-shell py-14 md:py-20">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <Badge variant="violet">学员中心</Badge>
          <h1 className="mt-3 text-4xl font-semibold text-white">
            {profile?.full_name || user.email}，欢迎回来
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            这里会展示报名状态、课程入口和开营资料。当前 MVP 保持轻量。
          </p>
        </div>
        <SignOutButton />
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { label: "账号邮箱", value: user.email || "未记录", icon: Sparkles },
          { label: "角色", value: profile?.role || "student", icon: LockKeyhole },
          { label: "报名课程", value: `${enrollments.length} 个`, icon: BookOpen },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
              <Icon className="h-5 w-5 text-cyan-200" />
              <p className="mt-4 text-sm text-slate-400">{item.label}</p>
              <p className="mt-1 font-semibold text-white">{item.value}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel rounded-lg p-5 md:p-6">
          <h2 className="text-xl font-semibold text-white">我的课程</h2>
          {enrollments.length > 0 ? (
            <div className="mt-5 grid gap-3">
              {enrollments.map((enrollment, index) => (
                <div key={`${enrollment.courses?.title}-${index}`} className="rounded-md bg-white/[0.045] p-4">
                  <p className="font-semibold text-white">
                    {enrollment.courses?.title || "准大一30天大学开局训练营"}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {enrollment.courses?.summary || "课程资料将在开营后开放。"}
                  </p>
                  <p className="mt-3 text-xs text-teal-100">状态：{enrollment.status || "active"}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-md border border-dashed border-white/15 p-5">
              <p className="text-sm leading-6 text-slate-400">
                你还没有已确认的训练营报名。提交报名意向后，管理员可在后台确认并创建报名记录。
              </p>
              <Button asChild className="mt-4" variant="outline">
                <Link href="/apply">提交报名意向</Link>
              </Button>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.055] p-5 md:p-6">
          <h2 className="text-xl font-semibold text-white">开营前准备</h2>
          <div className="mt-5 grid gap-3">
            {[
              "完成 1 分钟自我介绍初稿",
              "整理目标专业或兴趣方向",
              "记录最想解决的 3 个大学问题",
            ].map((item) => (
              <div key={item} className="flex gap-3 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
