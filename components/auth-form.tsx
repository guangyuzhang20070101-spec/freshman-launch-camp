"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { LogIn, Loader2, UserPlus } from "lucide-react";
import {
  initialAuthState,
  signInWithPassword,
  signUpWithPassword,
  type AuthActionState,
} from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function FieldError({
  state,
  name,
}: {
  state: AuthActionState;
  name: string;
}) {
  const message = state.errors?.[name]?.[0];

  if (!message) {
    return null;
  }

  return <p className="text-xs text-amber-200">{message}</p>;
}

function AuthSubmitButton({ mode }: { mode: "signin" | "signup" }) {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full" size="lg" type="submit" disabled={pending}>
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : mode === "signin" ? (
        <LogIn className="h-4 w-4" />
      ) : (
        <UserPlus className="h-4 w-4" />
      )}
      {pending ? "处理中" : mode === "signin" ? "登录学员中心" : "注册账号"}
    </Button>
  );
}

export function AuthForm({ next = "/dashboard" }: { next?: string }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [signInState, signInAction] = useActionState(
    signInWithPassword,
    initialAuthState,
  );
  const [signUpState, signUpAction] = useActionState(
    signUpWithPassword,
    initialAuthState,
  );
  const state = mode === "signin" ? signInState : signUpState;

  return (
    <div className="glass-panel rounded-lg p-5 md:p-6">
      <div className="grid grid-cols-2 gap-2 rounded-md border border-white/10 bg-white/[0.04] p-1">
        <button
          type="button"
          className={cn(
            "rounded-md px-3 py-2 text-sm font-semibold text-slate-300 transition",
            mode === "signin" && "bg-white/[0.12] text-white",
          )}
          onClick={() => setMode("signin")}
        >
          登录
        </button>
        <button
          type="button"
          className={cn(
            "rounded-md px-3 py-2 text-sm font-semibold text-slate-300 transition",
            mode === "signup" && "bg-white/[0.12] text-white",
          )}
          onClick={() => setMode("signup")}
        >
          注册
        </button>
      </div>

      <form action={mode === "signin" ? signInAction : signUpAction} className="mt-5 grid gap-4">
        <input type="hidden" name="next" value={next} />

        {mode === "signup" ? (
          <div className="space-y-2">
            <Label htmlFor="full_name">姓名/称呼</Label>
            <Input id="full_name" name="full_name" placeholder="例如：林同学" />
            <FieldError state={state} name="full_name" />
          </div>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="email">邮箱</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" />
          <FieldError state={state} name="email" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">密码</Label>
          <Input id="password" name="password" type="password" placeholder="至少 6 位" />
          <FieldError state={state} name="password" />
        </div>

        {state.message ? (
          <div
            className={cn(
              "rounded-md border px-3 py-2 text-sm",
              state.ok
                ? "border-teal-300/25 bg-teal-300/10 text-teal-100"
                : "border-amber-300/25 bg-amber-300/10 text-amber-100",
            )}
          >
            {state.message}
          </div>
        ) : null}

        <AuthSubmitButton mode={mode} />
      </form>
    </div>
  );
}
