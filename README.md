# Velocity for EdgeEver

参考 Obsidian 的 Velocity 默认配色，将浅灰画布、石墨色深色模式和蓝色强调移植到 EdgeEver 的工作区。主题分别调整侧栏、笔记列表、编辑区、悬停和选中态，也覆盖链接、引用、行内代码和代码块。正文默认行高为1.6，阅读宽度为800px，由 EdgeEver 的编辑器设置决定最终排版。

适用于支持 Theme API 1 的 EdgeEver Web 和桌面版。主题清单是独立的 JSON 文件，无需构建。EdgeEver 会按应用当前的明暗模式应用对应配色。

## 从 GitHub 安装

在 EdgeEver 打开「插件与主题」，粘贴仓库地址 `https://github.com/wojin-creator/edgeever-theme-velocity`，点击安装，然后启用 **Velocity for EdgeEver**。

## 圆角编辑器与列表卡片

启用上面的主题后，在同一安装框粘贴下面的清单地址，安装并启用 **Velocity Workspace**。

```text
https://raw.githubusercontent.com/wojin-creator/edgeever-theme-velocity/main/workspace/manifest.json
```

宽度达到1024px的三栏笔记工作区会显示带17px圆角的编辑面板。标题栏、工具栏和正文共用一圈边框，当前笔记以灰色圆角底突出显示。关闭布局插件可恢复宿主布局。插件仅在 Velocity 主题生效时应用样式。

## 本地安装

1. 解压后在当前文件夹打开终端。在 Windows 上可以在文件夹地址栏输入 `powershell`。
2. 使用 Node.js 执行 `node serve-manifest.mjs`，保持终端开启。
3. 在同一台电脑的 EdgeEver 打开「插件与主题」，输入 `http://127.0.0.1:8765/manifest.json`，点击安装，然后启用 **Velocity for EdgeEver**。
4. 如果网页询问是否允许访问本地网络，允许后重试。若客户端环境限制本地 HTTP 请求，可用下方的 HTTPS 地址安装方式。

可在 EdgeEver 的外观设置里切换浅色或深色。如果当前使用了独立编辑器排版主题，切回默认编辑器主题可看到本扩展设定的正文基线。

## 通过 HTTPS 或 GitHub 安装

- 将 `manifest.json` 放到可访问的 HTTPS 静态地址，在「插件与主题」输入文件的完整 URL。跨域托管时需允许 EdgeEver 所在来源读取该文件。
- 如需使用 GitHub 仓库地址安装，把 `manifest.json` 放在公开仓库根目录，创建 `v1.1.0` Release，并将同一份 `manifest.json` 上传为 Release 资产。在「插件与主题」输入该仓库的 URL。

## 可选正文样式

打开 `note-prose.css`，将内容粘贴到「设置 → 阅读与排版 → 外观与自定义样式 → 自定义 CSS」并保存。它会为一级标题加细分隔线，调整次级标题字重，并为引用加细边线。此样式由 EdgeEver 的正文偏好单独保存。切换到其他主题后，可以在同一入口清除这组规则。

EdgeEver 的声明式主题保留原有面板布局。Velocity 的磨砂玻璃、浮动面板、自动隐藏侧栏和 Obsidian Style Settings 选项属于上游界面效果。此移植使用系统字体回退，便于中文显示。

## 参考

- [Obsidian Velocity · Floodlight](https://github.com/gonzalo-d-sales/obsidian-velocity)
- [New York for EdgeEver · JeffordCong](https://github.com/JeffordCong/edgeever-theme-new-york)
- [EdgeEver 插件开发指南](https://github.com/tianma-if/edgeever/blob/main/docs/plugin-development.zh-CN.md)
