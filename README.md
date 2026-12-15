<p align="center">
  <a href="extensions/ai-library/"><img src="extensions/ai-library/icon.png" width="54" alt="AI 曲库工具"></a>　
  <a href="extensions/batch-workspace/"><img src="extensions/batch-workspace/icon.png" width="54" alt="批量操作台"></a>　
  <a href="extensions/listening-statistics/"><img src="extensions/listening-statistics/icon.png" width="54" alt="听歌统计"></a>　
  <a href="extensions/ai-statistics/"><img src="extensions/ai-statistics/icon.png" width="54" alt="AI 统计"></a>
</p>
<h1 align="center">Semplice 配套插件</h1>
<p align="center"><strong>为一首歌挑对封面，给整张专辑补齐信息，看看这周最爱听谁。</strong></p>
<p align="center">
  <a href="https://github.com/hair-0/Semplice/releases/tag/v1.0.0">下载播放器</a> ·
  <a href="https://github.com/hair-0/SempliceExtension-Public/releases/tag/v1.0.0">全部安装包</a> ·
  <a href="docs/development.md">开发与验证</a> ·
  <a href="README.en.md">English</a>
</p>

## 选一个插件

适用于 **Semplice v1.0.0 · JavaScript API 1.x**。四个插件分别安装。只想知道自己最近在听什么，下载「听歌统计」一个就够了。

| 插件 | 想做的事 | 签名 ZIP |
| --- | --- | --- |
| [AI 曲库工具](extensions/ai-library/) | 比较发行版本、挑封面、听写或翻译歌词、生成歌单 | [下载 v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/ai-library-1.0.0.zip) |
| [批量操作台](extensions/batch-workspace/) | 选多首歌，按顺序执行步骤，中途暂停后继续 | [下载 v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/batch-workspace-1.0.0.zip) |
| [听歌统计](extensions/listening-statistics/) | 看收听时长、播放次数、趋势和排行，点曲目重听 | [下载 v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/listening-statistics-1.0.0.zip) |
| [AI 统计](extensions/ai-statistics/) | 查模型用量、估算费用、设置预算、回看修改记录 | [下载 v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/ai-statistics-1.0.0.zip) |

**要批量整理歌曲，请先安装并启用「AI 曲库工具」。** 它为本套插件中的「批量操作台」提供处理步骤。两个统计插件均可单独运行，无需联网或配置模型密钥。

## 装到播放器里

```mermaid
flowchart LR
    A["下载单个 ZIP"] --> C["探索 → 导入插件"]
    B["复制下载链接"] --> C
    C --> D["选择本地文件或读取链接"]
    D --> E["核对签名和权限"]
    E --> F["确认导入"]
```

1. 从表格下载需要的 ZIP，**保留压缩包原样**。也可以长按下载按钮复制链接。GitHub 自动生成的 Source code 压缩包仅用于查看源码。
2. 打开 Semplice 的「探索 → 导入插件」，选择本地 ZIP，或粘贴下载地址并点「读取链接」。
3. 检查名称、版本、作者 `hair-0` 及「已验证发行签名」，核对访问域名并勾选所需权限。若签名异常，请停止导入并重新下载。可用 [SHA256SUMS](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/SHA256SUMS) 核对文件。
4. 点「确认导入」，回到「探索」打开插件。如果入口没有出现，请检查「设置 → 插件管理」中的启用状态和探索页的入口可见性。

## 从一首歌到整张专辑

以下四张截图来自 Android 10 测试设备，使用英文界面和空白曲库。点击图片可看原图。

| [AI 曲库工具](extensions/ai-library/) | [批量操作台](extensions/batch-workspace/) |
| :---: | :---: |
| <a href="docs/images/ai-library.png"><img src="docs/images/ai-library.png" width="245" alt="曲库工具的搜索框、模式选择、曲库助手和模型设置"></a> | <a href="docs/images/batch-workspace.png"><img src="docs/images/batch-workspace.png" width="245" alt="批量操作台的编辑流程和核对歌曲入口"></a> |
| 先挑一首，检查发行年份和封面。 | 对其余曲目重复同一套步骤。 |

**先看封面。** 在「AI 曲库工具」切换到「专辑封面」，选歌后点「查找版本」。如果同一张专辑有原版和再版，可以按年份、地区手动挑选，预览后选「仅应用内」。手动比较版本无需配置模型。

**再补空缺。** 先在「AI 曲库工具 → 模型设置」配置模型，再到「批量操作台」点「编辑流程」，依次选「元数据」「补空缺封面」并保存。勾选同一张专辑的歌曲，点「核对歌曲 → 逐项预览 → 执行」。已有封面的歌曲会跳过补图步骤。连续处理时，模型调用和保存仍需确认。

## 回看收听和用量

| [听歌统计](extensions/listening-statistics/) | [AI 统计](extensions/ai-statistics/) |
| :---: | :---: |
| <a href="docs/images/listening-statistics.png"><img src="docs/images/listening-statistics.png" width="245" alt="近七天收听统计，可切换趋势、曲目、艺人和专辑"></a> | <a href="docs/images/ai-statistics.png"><img src="docs/images/ai-statistics.png" width="245" alt="模型调用次数、估算费用、预算和修改记录"></a> |
| 选「近 7 天 → 艺人」，切换时长与次数排行。 | 选「按功能」，查看不同任务的调用和费用。 |

**最常播放的歌，也是听得最久的吗？** 在「听歌统计」打开「曲目」，分别按次数和时长排序。点曲目即可重听。选「趋势」还能看到哪些天没有播放记录。

**整理一张专辑花了多少？** 在「AI 统计 → 预算与单价」填写服务商费率，再查看模型或任务汇总。`?` 表示有调用缺少价格，显示金额只包含能估算的部分。可在「修改记录」中查看并撤销仍可恢复的修改。

```mermaid
flowchart TD
    A["批量操作台选歌和安排步骤"] --> B["AI 曲库工具"]
    C["单曲手动操作"] --> B
    B --> D["预览并确认修改"]
    B -->|"使用模型时"| E["播放器记录用量"]
    D --> F["本地曲库"]
    E --> G["AI 统计"]
    F -->|"在播放器中收听"| H["听歌统计"]
```

## 授权与更新

- **数据去向**　查找版本会向音乐目录发送查询信息。听写和校时会向配置的服务发送音频，翻译会发送相应歌词。模型调用可能计费，请在确认前检查内容与服务商。
- **文件修改**　单曲操作允许选择写入位置。写入原文件前请备份。批量修改保存在应用内，清除任务或卸载插件不会撤销已经保存的内容。
- **更新与回退**　从相同入口导入同一插件较新的签名 ZIP，核对新增权限。可在「设置 → 插件管理」停用、撤权、回退上一版或卸载。

[播放器](https://github.com/hair-0/Semplice) · [开发指南](https://github.com/hair-0/Semplice/tree/main/sdk) · [更新记录](CHANGELOG.md) · [GPL-3.0-only](LICENSE) · [第三方说明](THIRD_PARTY_NOTICES.md)
