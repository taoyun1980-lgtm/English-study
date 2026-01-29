# EN-Study · IELTS Study Studio

面向 4 个月冲刺雅思 6.5 的学习计划与打卡追踪工具，支持：
- 分阶段学习计划（可编辑）
- 每日打卡记录（时长/心情/专注）
- 成绩记录与平均分趋势
- 本地持久化（localStorage）

## 本地启动

```bash
cd /Users/yuntao/工作/My_AI_App/EN-Study/en-plan
npm install
npm run dev
```

浏览器打开 `http://localhost:3000`。

## 目录结构（核心）

- `src/store/ieltsStore.ts` 数据与持久化
- `src/components/ielts/*` 主要功能组件
- `src/app/page.tsx` 页面入口

## 数据存储

数据保存在浏览器 localStorage 的 `ieltsStore` 键中，清空浏览器数据会丢失记录。
