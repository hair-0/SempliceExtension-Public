<img src="icon.png" width="64" alt="">

# AI 统计

[下载 v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/ai-statistics-1.0.0.zip) · Semplice API 1.x · [安装与更新](../../README.md) · [更新记录](CHANGELOG.md)

了解模型用量、费用与任务记录，管理预算或撤销修改。

## 核对模型用量并设置预算

1. 启用 AI 统计后，通过 AI 曲库工具完成一次已授权的模型调用。
2. 按模型或任务切换视图，检查调用次数、失败数量、耗时和已知费用。费用旁的问号表示存在无法计价的调用。
3. 在「预算与单价」输入月预算及计价表。打开「修改记录」可核对并撤销仍可恢复的更改。

<img src="../../docs/images/ai-statistics.png" alt="AI 统计在 Semplice 中的操作界面" width="270">

## 权限与数据

仅读取和管理播放器中的统计、单价与修改记录。此插件不请求网络，也不需要模型密钥。

预算为美元估算值，0 表示关闭预算提醒。计价表的键使用服务商名称、空格、斜杠、空格和模型名，示例见下方。价格需要你按服务商实际费率更新。

示例字段分别代表每百万输入与输出 token 的费用，以及每分钟音频的费用。数值只演示格式。

```json
{"Example / my-model":{"input":1.5,"output":4,"audioMinute":0.01}}
```

[清单与授权域名](manifest.json) · [入口脚本](index.js) · [本地测试](../../docs/development.md)
