import { AuthForm } from "@/components/auth-form";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "登录",
  description: "登录准大一30天大学开局训练营学员中心。",
};

type LoginPageProps = {
  searchParams?: Promise<{
    next?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <section className="section-shell grid min-h-[calc(100svh-8rem)] items-center gap-10 py-14 md:grid-cols-[0.9fr_0.78fr] md:py-20">
      <div className="space-y-6">
        <Badge variant="violet">学员中心</Badge>
        <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
          登录后查看训练营资料与开营状态
        </h1>
        <p className="text-base leading-8 text-slate-300 md:text-lg">
          MVP 版本提供基础学员中心。课程播放、作业系统和支付流程会在后续阶段扩展。
        </p>
      </div>
      <AuthForm next={params?.next || "/dashboard"} />
    </section>
  );
}
