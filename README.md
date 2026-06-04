# 准大一30天大学开局训练营

面向高考毕业生和准大一新生的训练营 MVP 网站。第一版用于展示训练营、领取免费资料、收集报名线索、登录学员中心，并让 admin 在后台查看线索。

## 技术栈

- Next.js App Router + TypeScript
- Tailwind CSS + shadcn/ui 风格组件
- Supabase PostgreSQL + Auth + RLS
- Vercel 部署，阿里云域名 DNS 解析到 Vercel

## 本地运行

```bash
npm install
npm run dev
```

PowerShell 如果提示 `npm.ps1 cannot be loaded`，可以使用：

```bash
npm.cmd install
npm.cmd run dev
```

访问 `http://localhost:3000`。

## 环境变量

复制 `.env.example` 为 `.env.local`：

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

当前代码的表单、登录、学员中心和 admin 页面都通过 anon key + 用户会话 + RLS 工作。`SUPABASE_SERVICE_ROLE_KEY` 只应保存在服务端环境变量中，后续如做服务端管理任务再使用，不能暴露到前端。

## 页面

- `/` 首页
- `/camp` 训练营详情
- `/free` 免费资料领取
- `/apply` 报名意向
- `/login` 登录/注册
- `/dashboard` 学员中心
- `/admin/leads` 管理后台线索列表

## Supabase 表结构与 RLS

在 Supabase SQL Editor 执行：

```sql
-- 文件位置
supabase/schema.sql
```

核心规则：

- `leads`：`anon` 和 `authenticated` 只能 insert；只有 `profiles.role = 'admin'` 的用户可以 select/update/delete。
- `profiles`：用户只能查看和更新自己的资料；admin 可以管理所有 profiles。
- `courses`、`lessons`：只有已报名用户或 admin 可以读取；admin 可以管理。
- `enrollments`：用户可以查看自己的报名；admin 可以管理。
- `submissions`：用户可以查看和提交自己的作业；admin 可以管理和查看。

创建第一个管理员：

1. 在网站 `/login` 注册一个账号。
2. 到 Supabase Table Editor 打开 `profiles`。
3. 找到该用户对应行，把 `role` 改为 `admin`。
4. 访问 `/admin/leads`。

## Vercel 部署

1. 将项目推送到 GitHub。
2. 在 Vercel 新建项目并导入仓库。
3. 在 Vercel Project Settings 配置环境变量：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL`
4. 部署后把 `NEXT_PUBLIC_SITE_URL` 改成正式域名，例如 `https://example.com`。
5. 在 Supabase Auth URL Configuration 中加入正式站点 URL 和回调地址。

## 阿里云域名解析到 Vercel

1. 在 Vercel 项目中添加自定义域名。
2. 按 Vercel 提示到阿里云 DNS 添加记录：
   - 根域通常使用 `A` 记录指向 Vercel 给出的 IP。
   - `www` 通常使用 `CNAME` 指向 Vercel 给出的域名。
3. 等待 DNS 生效，并在 Vercel 确认证书签发完成。

## 开发与校验

```bash
npm run typecheck
npm run lint
npm run build
```

MVP 暂不包含复杂 CRM、支付、课程播放和作业批改系统。
