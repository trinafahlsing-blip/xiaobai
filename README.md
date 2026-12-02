# 妮妮绘图扩展

SillyTavern（酒馆）扩展，支持 NovelAI 第三方绘图、剧情记忆、变量管理和语音。

Based on LittleWhiteBox by biex. [原项目 小白X](https://github.com/RT15548/LittleWhiteBox) · [上游 v3.3.0 源码](https://github.com/RT15548/LittleWhiteBox/tree/af0c9054820084a7f449e0b53860f60031c4b45d)

## 安装

在酒馆打开 **扩展 → 安装扩展**，把下面的仓库地址粘贴到安装框。

```text
https://github.com/trinafahlsing-blip/xiaobai.git
```

手动安装时，下载 ZIP 并解压到酒馆的扩展目录。[下载 ZIP](https://github.com/trinafahlsing-blip/xiaobai/releases) · [安装与更新](./docs/user/index.md#安装与更新)

## 妮妮站点接入

1. 打开 **扩展设置 → 妮妮绘图扩展**，勾选 **启用妮妮绘图扩展**。
2. 进入 **辅助工具 → AI 画图**，将 **画图后端**设为 **NovelAI**，再点 **画图设置**。
3. 在 **API 配置**里点 Key 栏旁的 **妮妮站点接入教程**，按提示填写收到的中转卡密和配套绘图 API 地址。
4. 使用妮妮站点的 V5 时，在 **V5 请求格式**选 **JSON 直返图片**，保存后到 **快速测试**试画。

[第三方绘图接入说明](./docs/user/novelai-setup.md)

## 本版改动

- 在绘图面板内加入妮妮站点接入教程。
- 在 NovelAI API 预设中加入 V5 JSON 请求格式，支持读取返回的 ZIP 图片。官方流式模式仍是默认选项。
- 更新全局、个人和手动 ZIP 安装说明。首次使用本发行版的 **后端发送**或**后台任务**时，需安装随扩展提供的 [酒馆后端插件](./docs/user/server.md)。

安装后可在 **扩展设置 → 妮妮绘图扩展 → 功能文档** 查看使用说明。[网页版功能文档](./docs/user/index.md)

## 开发构建

执行 `npm run build` 构建整个插件，`npm run check` 完成整体验收。[构建与发布资源](./scripts/build/README.md)

## 许可与署名

[Apache 2.0 正文](./LICENSE) · [项目许可与署名](./docs/LICENSE.md) · [版权说明](./docs/COPYRIGHT) · [第三方声明](./docs/NOTICE)
