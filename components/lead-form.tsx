"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import {
  initialLeadState,
  submitLead,
  type LeadActionState,
} from "@/app/actions/leads";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { LeadKind, LeadSource } from "@/lib/supabase/types";
import { cn } from "@/lib/utils";

type LeadFormProps = {
  kind: LeadKind;
  source: LeadSource;
  title?: string;
  description?: string;
  defaultInterest?: string;
  submitLabel?: string;
  compact?: boolean;
};

const identityOptions = [
  { label: "学生", value: "学生" },
  { label: "家长", value: "家长" },
  { label: "其他", value: "其他" },
];

const stageOptions = [
  { label: "高考毕业生", value: "高考毕业生" },
  { label: "准大一新生", value: "准大一新生" },
  { label: "家长咨询", value: "家长咨询" },
  { label: "其他", value: "其他" },
];

function FieldError({
  state,
  name,
}: {
  state: LeadActionState;
  name: string;
}) {
  const message = state.errors?.[name]?.[0];

  if (!message) {
    return null;
  }

  return <p className="text-xs text-amber-200">{message}</p>;
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" size="lg" type="submit" disabled={pending}>
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
      {pending ? "提交中" : label}
    </Button>
  );
}

export function LeadForm({
  kind,
  source,
  title = "留下信息，领取大学开局资料",
  description = "字段尽量少，我们只用于资料发送和训练营沟通。",
  defaultInterest = "",
  submitLabel = "提交意向",
  compact = false,
}: LeadFormProps) {
  const [state, formAction] = useActionState(submitLead, initialLeadState);

  return (
    <form
      action={formAction}
      className={cn(
        "glass-panel grid gap-4 rounded-lg p-5",
        !compact && "md:p-6",
      )}
    >
      <input type="hidden" name="lead_kind" value={kind} />
      <input type="hidden" name="source" value={source} />
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="text-sm leading-6 text-slate-400">{description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${source}-name`}>姓名/称呼</Label>
          <Input id={`${source}-name`} name="name" placeholder="例如：小林 / 林同学家长" />
          <FieldError state={state} name="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${source}-phone`}>手机号</Label>
          <Input
            id={`${source}-phone`}
            name="phone"
            inputMode="tel"
            placeholder="用于发送资料和联系"
          />
          <FieldError state={state} name="phone" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${source}-identity`}>你的身份</Label>
          <Select id={`${source}-identity`} name="identity" options={identityOptions} />
          <FieldError state={state} name="identity" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${source}-stage`}>当前阶段</Label>
          <Select id={`${source}-stage`} name="student_stage" options={stageOptions} />
          <FieldError state={state} name="student_stage" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${source}-email`}>邮箱</Label>
          <Input id={`${source}-email`} name="email" type="email" placeholder="可选" />
          <FieldError state={state} name="email" />
        </div>
        <div className="space-y-2">
          <Label htmlFor={`${source}-city`}>城市</Label>
          <Input id={`${source}-city`} name="city" placeholder="可选" />
          <FieldError state={state} name="city" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${source}-interest`}>最关心的内容</Label>
        <Input
          id={`${source}-interest`}
          name="interest"
          defaultValue={defaultInterest}
          placeholder="例如：AI工具 / 大学规划 / 表达展示"
        />
        <FieldError state={state} name="interest" />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${source}-note`}>补充说明</Label>
        <Textarea
          id={`${source}-note`}
          name="note"
          placeholder="可选：孩子专业方向、目标院校、目前困惑"
        />
        <FieldError state={state} name="note" />
      </div>

      {state.message ? (
        <div
          className={cn(
            "flex items-start gap-2 rounded-md border px-3 py-2 text-sm",
            state.ok
              ? "border-teal-300/25 bg-teal-300/10 text-teal-100"
              : "border-amber-300/25 bg-amber-300/10 text-amber-100",
          )}
        >
          {state.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : null}
          <span>{state.message}</span>
        </div>
      ) : null}

      <SubmitButton label={submitLabel} />
    </form>
  );
}
