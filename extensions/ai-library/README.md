<img src="icon.png" width="64" alt="">

# AI 曲库工具

[下载 v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/ai-library-1.0.0.zip) · Semplice API 1.x · [安装与更新](../../README.md) · [更新记录](CHANGELOG.md)

比对歌曲信息和封面，听写、校时、翻译歌词或创建歌单。

## 比较不同发行版本的专辑封面

1. 点模式名称旁的下三角，选择「专辑封面」。找到要整理的歌曲，核对歌名与艺人并查找版本。
2. 按专辑名、年份和发行地区挑选。手动选择可直接预览封面，也可点「请模型推荐」并检查将发送的数据。
3. 核对图片后，选择「仅应用内」或「写入原文件」。原文件写入还取决于播放器的写入设置与系统授权。

<img src="../../docs/images/ai-library.png" alt="AI 曲库工具在 Semplice 中的操作界面" width="270">

## 权限与数据

联网用于 Apple Music、MusicBrainz、Deezer、LRCLIB 及相应图片服务。模型与听写服务通过播放器配置，逐次确认后调用。存储权限保存模式与提示词。

设置模型前也可手动比较版本。听写和校时会发送音频。文字处理只提交对应内容。建议先用测试曲目核对效果，并在更改原文件前保留备份。

[清单与授权域名](manifest.json) · [入口脚本](index.js) · [本地测试](../../docs/development.md)
