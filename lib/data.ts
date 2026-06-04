import {
  ArrowUpRight,
  Brain,
  Compass,
  FileText,
  GraduationCap,
  MessageSquareText,
  Presentation,
  Radar,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "首页" },
  { href: "/camp", label: "训练营" },
  { href: "/free", label: "免费资料" },
  { href: "/apply", label: "报名意向" },
];

export const painPoints = [
  {
    title: "高考后彻底放空",
    description: "休息当然重要，但如果 30 天完全失速，开学后的节奏会被动很多。",
    icon: Zap,
  },
  {
    title: "不知道大学怎么赢",
    description: "专业、社团、竞赛、绩点、人际，全都听过，却没有清晰优先级。",
    icon: Compass,
  },
  {
    title: "表达和展示偏弱",
    description: "自我介绍、课堂展示、小组合作，是大一很快会遇到的真实场景。",
    icon: MessageSquareText,
  },
  {
    title: "AI 工具只会浅用",
    description: "会聊天不等于会学习、会做 PPT、会规划任务和整理信息。",
    icon: Brain,
  },
];

export const outcomes = [
  {
    title: "大学开局规划表",
    description: "把专业学习、社交、机会探索拆成可执行的第一月节奏。",
    icon: FileText,
  },
  {
    title: "1 分钟自我介绍",
    description: "让新同学、辅导员、社团面试快速记住你的特点。",
    icon: Sparkles,
  },
  {
    title: "AI 辅助 PPT",
    description: "从选题、结构、素材到讲稿，做出大学课堂可用的展示。",
    icon: Presentation,
  },
  {
    title: "大一机会清单",
    description: "整理奖学金、竞赛、社团、实验室、实习和交换项目入口。",
    icon: Radar,
  },
];

export const courseModules = [
  {
    title: "大学认知转换",
    eyebrow: "Week 1",
    description: "从被安排到主动规划，理解大学评价体系和机会分布。",
    icon: GraduationCap,
    points: ["专业学习地图", "绩点与成长的关系", "大一常见误区"],
  },
  {
    title: "表达力训练",
    eyebrow: "Week 2",
    description: "训练自我介绍、课堂发言、小组协作和公开展示。",
    icon: MessageSquareText,
    points: ["1 分钟介绍", "观点表达结构", "展示反馈迭代"],
  },
  {
    title: "AI 工具使用",
    eyebrow: "Week 3",
    description: "用 AI 做学习规划、资料整理、PPT 辅助和英文阅读。",
    icon: Workflow,
    points: ["提示词框架", "AI 辅助 PPT", "学习任务流"],
  },
  {
    title: "大学机会地图",
    eyebrow: "Week 4",
    description: "把社团、竞赛、项目、实习与个人目标连接起来。",
    icon: ArrowUpRight,
    points: ["机会筛选法", "大一行动清单", "家长沟通建议"],
  },
];

export const freeResources = [
  "《准大一开学准备清单》PDF",
  "《大学第一月规划表》Notion/Excel 模板",
  "《AI 辅助课堂展示提示词》",
  "《家长沟通版：如何支持孩子进入大学》",
];
