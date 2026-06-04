"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createSupabaseAnonClient, hasSupabaseEnv } from "@/lib/supabase/server";
import type { LeadKind, LeadSource } from "@/lib/supabase/types";

export type LeadActionState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

const leadSchema = z.object({
  name: z.string().trim().min(2, "请填写姓名或称呼").max(40, "姓名太长了"),
  phone: z
    .string()
    .trim()
    .regex(/^1[3-9]\d{9}$|^\+?[0-9\s-]{7,20}$/, "请填写有效手机号"),
  email: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || null)
    .pipe(z.string().email("邮箱格式不正确").nullable()),
  city: z
    .string()
    .trim()
    .max(40, "城市名称太长了")
    .optional()
    .transform((value) => value || null),
  identity: z.enum(["学生", "家长", "其他"]),
  student_stage: z.enum(["高考毕业生", "准大一新生", "家长咨询", "其他"]),
  interest: z
    .string()
    .trim()
    .max(80, "意向内容太长了")
    .optional()
    .transform((value) => value || null),
  note: z
    .string()
    .trim()
    .max(500, "补充说明请控制在 500 字以内")
    .optional()
    .transform((value) => value || null),
  lead_kind: z.enum(["free_pack", "camp_apply", "general_interest"]),
  source: z.enum(["home", "free", "apply"]),
});

export const initialLeadState: LeadActionState = {
  ok: false,
  message: "",
};

export async function submitLead(
  _prevState: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const parsed = leadSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    city: formData.get("city"),
    identity: formData.get("identity"),
    student_stage: formData.get("student_stage"),
    interest: formData.get("interest"),
    note: formData.get("note"),
    lead_kind: formData.get("lead_kind"),
    source: formData.get("source"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: "还有信息需要检查一下。",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!hasSupabaseEnv()) {
    return {
      ok: false,
      message: "Supabase 环境变量还没有配置，暂时无法提交。",
    };
  }

  const data = parsed.data;
  const supabase = createSupabaseAnonClient();

  const { error } = await supabase.from("leads").insert({
    name: data.name,
    phone: data.phone,
    email: data.email,
    city: data.city,
    identity: data.identity,
    student_stage: data.student_stage,
    interest: data.interest,
    note: data.note,
    lead_kind: data.lead_kind as LeadKind,
    source: data.source as LeadSource,
    status: "new",
  });

  if (error) {
    return {
      ok: false,
      message: `提交失败：${error.message}`,
    };
  }

  revalidatePath("/admin/leads");

  return {
    ok: true,
    message: "已收到，我们会尽快联系你，并发送对应资料。",
  };
}
