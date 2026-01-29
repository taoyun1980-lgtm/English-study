# 📊 IELTS 数据保存与恢复

项目使用 **浏览器 localStorage** 保存数据：

## ✅ 优点
- **自动保存**：打卡、成绩、计划设置都会自动保存
- **本地存储**：无需联网
- **即时生效**：关闭浏览器再打开仍可恢复

## ⚠️ 注意
- 仅在当前浏览器有效
- 清空浏览器数据会丢失
- 隐私模式不保存

## 数据导出（备份）

在浏览器开发者工具 Console 执行：

```javascript
const data = localStorage.getItem('ieltsStore');
console.log('IELTS 数据:', data);
```

复制输出内容保存为 `backup.json`。

## 数据导入（恢复）

```javascript
const dataToImport = { ... }; // 粘贴备份 JSON
localStorage.setItem('ieltsStore', JSON.stringify(dataToImport));
location.reload();
```

## 数据结构（简化）

```
localStorage:
└── ieltsStore
    ├── targetBand
    ├── startDate
    ├── examDate
    ├── weeklyHoursGoal
    ├── phases
    ├── checkins
    └── scores
```

## 改进建议
- 增加“导出/导入”按钮
- 云端同步（账号/多设备）
