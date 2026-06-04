"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import {
  createSupabaseServerClient,
  getSiteUrl,
  hasSupabaseEnv,
} from "@/lib/supabase/server";
import { safeRedirectPath } from "@/lib/utils";

export type AuthActionState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export const initialAuthState: AuthActionState = {
  ok: false,
  message: "",
};

const signInSchema = z.object({
  email: z.string().trim().email("请输入有效邮箱"),
  password: z.string().min(6, "密码至少 6 位"),
  next: z.string().optional(),
});

const signUpSchema = signInSchema.extend({
  full_name: z.string().trim().min(2, "请填写姓名或称呼").max(40, "姓名太长了"),
});

export async function signInWithPassword(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "登录信息需要检查一下。",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!hasSupabaseEnv()) {
    return {
      ok: false,
      message: "Supabase 环境变量还没有配置，暂时无法登录。",
    };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      ok: false,
      message: `登录失败：${error.message}`,
    };
  }

  redirect(safeRedirectPath(parsed.data.next ?? "/dashboard"));
}

export async function signUpWithPassword(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signUpSchema.safeParse({
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "注册信息需要检查一下。",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!hasSupabaseEnv()) {
    return {
      ok: false,
      message: "Supabase 环境变量还没有配置，暂时无法注册。",
    };
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: {
        full_name: parsed.data.full_name,
      },
      emailRedirectTo: `${getSiteUrl()}/dashboard`,
    },
  });

  if (error) {
    return {
      ok: false,
      message: `注册失败：${error.message}`,
    };
  }

  return {
    ok: true,
    message: "注册成功。若项目开启邮箱验证，请先完成邮箱确认；否则可以直接登录。",
  };
}

export async function signOut() {
  if (hasSupabaseEnv()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }

  redirect("/");
}
