# 开发与验证

每个插件目录包含 `manifest.json`、`index.js`、`icon.png` 及使用说明和更新记录。播放器每次操作都会重新建立脚本环境，跨操作的数据由按钮参数或各插件自己的存储保留。接口和调用示例见 [Semplice SDK](https://github.com/hair-0/Semplice/tree/v1.0.0/sdk)。

## 运行测试

在仓库根目录使用 Node.js 22 或更高版本，直接运行下面的命令。测试只使用 Node.js 内置模块和模拟的播放器接口，无需安装依赖、联网或提供模型密钥。

```sh
node tests/plugins.test.mjs
```

测试覆盖四个插件的中英文页面、权限与域名、曲目字段选择、歌词时间轴、批量任务暂停恢复、播放统计及费用与撤销确认。模拟结果不能证明外部目录和付费模型当前可用。

## 核对发布包

准备 [Semplice v1.0.0 源码](https://github.com/hair-0/Semplice/tree/v1.0.0)、Python 3.10 或更高版本、Node.js 和 OpenSSL。把 `SDK` 指向该源码里的 `sdk` 目录，把 `ZIP` 指向下载的插件包。以下命令只做检查。

```sh
SDK=../Semplice/sdk
ZIP=ai-library-1.0.0.zip
python3 "$SDK/pack.py" extensions/ai-library
python3 "$SDK/pack.py" "$ZIP" --require-signature
```

也可将 [SHA256SUMS](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/SHA256SUMS) 与至少一个已下载的插件放在同一目录，运行 `sha256sum --check --ignore-missing SHA256SUMS`。

这四个插件使用保留 ID，导入时必须有播放器信任的发行签名。自行开发或修改插件时，请从 [SDK 模板](https://github.com/hair-0/Semplice/tree/v1.0.0/sdk/template) 开始，使用自己的 ID 和作者名，按需调整清单权限和域名。改动已签名文件会使原有签名失效。

[返回安装说明](../README.md) · [English](../README.en.md)
