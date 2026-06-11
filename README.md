# I can（暂定）

> 把大目标拆成每天能完成的小格子。

一个为 P 型人格（感知型、容易拖延、讨厌僵化计划）设计的目标执行器。不是待办清单，不是项目管理，不是日历——首页只回答一个问题：**今天该做什么。**

## 设计原则（已落到代码里）

1. **只让你关注今天。** 首页不展示未来 30 天、不展示时间线、不展示甘特图。
2. **绝不羞辱你。** 没有连续签到、没有断签惩罚、没有红色警告、没有落后提醒。漏掉几天，系统自动把任务摊到后面更少的天里，你永远看不到"你落后了"。配色里刻意不用任何红/警告色。
3. **奖励总进度，不奖励连续天数。** 核心指标是完成百分比，签名元素是一排会被慢慢填满的格子。

## 技术栈

React 18 · TypeScript · Vite 5 · Tailwind 3 · Zustand（持久化到 localStorage）。无需登录，刷新/关闭浏览器都不丢数据。

## 运行

```bash
npm install
npm run dev      # 本地开发
npm run build    # 生产构建到 dist/
npm run preview  # 预览构建产物
```

## 接入 AI 拆解（可选）

把 `.env.example` 复制成 `.env`，填入任一密钥即可：

```bash
# 用 Claude
VITE_AI_PROVIDER=anthropic
VITE_ANTHROPIC_API_KEY=sk-ant-xxxx

# 或用 OpenAI
VITE_AI_PROVIDER=openai
VITE_OPENAI_API_KEY=sk-xxxx
```

- Vite 要求暴露给前端的变量必须以 `VITE_` 开头，所以这里用的是 `VITE_ANTHROPIC_API_KEY` / `VITE_OPENAI_API_KEY`，对应你需求文档里的 `ANTHROPIC_API_KEY` / `OPENAI_API_KEY`。
- **不配置也能用**：没检测到密钥时会用本地兜底拆解，把目标切成每天若干个"25 分钟专注块"。能跑，但拆得不如 AI 细——自用建议接上密钥。
- 拆解用的系统提示词就是你给的那版（具体、可执行、30 分钟内完成、只输出 JSON）。

### ⚠️ 关于密钥安全

前端直连方案会把密钥打进浏览器包里。**本地自己用没问题**；如果你要公开部署（比如挂到 GitHub Pages / Vercel 让别人也能访问），请改成走一个 Serverless / 服务端代理来转发 AI 请求，别让密钥进前端。`src/lib/ai.ts` 里两个 `callAnthropic` / `callOpenAI` 函数就是改造点——把 fetch 的目标从官方 API 换成你自己的代理地址即可。

## 自动重排是怎么工作的

`src/lib/scheduler.ts` 是核心。今天的配额 = `向上取整(今天开始时的剩余任务 / 剩余天数)`，封顶 `每日上限`。因为"剩余天数"随真实日历每天减少，跳过/漏掉的任务会自然摊到后面。配额按"今天开始时的剩余量"算并对当天固定，所以你做完今天的几格后，明天的任务不会偷偷冒出来——你能真正看到"今天完成了"。

## 目录

```
src/
  App.tsx                 空状态 / 首页 / 弹窗
  types.ts                数据结构
  lib/
    date.ts               日期与剩余天数
    scheduler.ts          配额计算与自动重排（核心）
    ai.ts                 OpenAI / Anthropic / 本地兜底
  store/useStore.ts       Zustand + localStorage
  components/
    Home.tsx              今天该做什么
    GoalCreate.tsx        创建 / 调整目标
    ProgressCells.tsx     进度格子（签名元素）
    TaskRow.tsx           点击即完成
    Confetti.tsx          撒花
```

## 暂未实现（按需求"暂时不要做"）

社区、排行榜、打卡、勋章、好友、聊天、日历视图、甘特图、番茄钟——这些都会增加复杂度，先不做。

删除目标的逻辑已经写在 `store` 里（`deleteGoal`），但首页暂时没放入口，避免多按钮。需要时接一下即可。
