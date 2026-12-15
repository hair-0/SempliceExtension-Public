<img src="icon.png" width="64" alt="">

# 听歌统计

[下载 v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/listening-statistics-1.0.0.zip) · Semplice API 1.x · [安装与更新](../../README.md) · [更新记录](CHANGELOG.md)

按时间段查看收听趋势、歌曲、艺人与专辑排行。

## 查看本周最常播放的歌曲

1. 为插件授予统计权限，播放几首本地歌曲后打开「听歌统计」。
2. 切到「近 7 天」和「曲目」，比较播放时长和次数。点歌曲可播放，点「隐藏封面」可精简列表。
3. 切换至「艺人」「专辑」或「趋势」，查看对应分组和日历统计。

<img src="../../docs/images/listening-statistics.png" alt="听歌统计在 Semplice 中的操作界面" width="270">

## 权限与数据

统计数据由播放器在本地汇总。播放权限用于点击歌曲试听，存储权限用于保留封面显示偏好。此插件不请求网络。

没有记录的日期保留空条，便于比较连续日期。全天统计按设备当地日期分组。首次启用前没有采集到的数据无法补录。

[清单与授权域名](manifest.json) · [入口脚本](index.js) · [本地测试](../../docs/development.md)
