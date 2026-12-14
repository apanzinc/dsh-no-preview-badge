# 去除预览版标签

![dsh-no-preview-badge](https://raw.githubusercontent.com/apanzinc/dsh-no-preview-badge/main/banner.png)

[![npm version](https://img.shields.io/npm/v/dsh-no-preview-badge)](https://www.npmjs.com/package/dsh-no-preview-badge) [![License](https://img.shields.io/npm/l/dsh-no-preview-badge)](https://www.npmjs.com/package/dsh-no-preview-badge) [![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/apanzinc/dsh-no-preview-badge) [![dsh.so risk](https://cdn.dsh.so/badge/dsh-no-preview-badge.svg)](https://www.dsh.so/artifact/dsh-no-preview-badge/?ref=badge)

> 语言：**中文** ｜ [English](README.en.md)

隐藏 DSH（DeepSeek Harness）首页 Logo 旁的“预览版”小标。零依赖、卸载即恢复原样。

## 功能

- 隐藏首页 Logo 旁的“预览版”小标
- 适配 DeepSeek 官方 0.3.x：小标逻辑已从主前端包迁移到 `dsh-client-ui-conversation`

## 原理（v2）

针对官方最近的改动，采用多重兜底，比旧版“单条 CSS 规则”更稳定：

1. **CSS 优先注入**：尽早写入 `<head>`，防止页面加载时小标闪现。
2. **不绑定完整类名**：只用 `[class*="previewBadge"]` 匹配，忽略随构建变化的哈希前缀（如 `pXSMma_`）。
3. **文本兜底**：若官方改了类名语义，仍可通过“内容恰好是‘预览版 / Preview’”识别短标签。
4. **动态渲染兜底**：用 `MutationObserver` 监听 React 异步插入的节点，新节点出现也能立即隐藏。
5. **干净卸载**：卸载插件时移除样式与标记，页面恢复原样。

> 注：官方的“预览版说明”欢迎弹窗只在首次启动时出现，那时插件尚未安装，之后不会再弹出，因此本插件不处理它。

## 安装

```bash
npm install dsh-no-preview-badge
```

也可以从源码安装：克隆本仓库，按你平时安装本地 DSH 插件的方式装入（DSH 会读取 `package.json` 的 `dsh` 字段并合并 `cordis.patch.yml`），刷新页面即可生效。卸载插件即可恢复原样。

## 文件结构

| 文件 | 作用 |
| --- | --- |
| `client.js` | 客户端脚本：注入样式、文本兜底、MutationObserver |
| `index.js` | 宿主侧入口（空实现） |
| `cordis.patch.yml` | DSH 配置补丁：注册插件 |
| `locale/` | 插件名称与描述（zh / en） |
| `icon.svg` | 插件图标 |

`README.md`、`README.en.md`、`LICENSE`、`banner.png`、`icon.png`、`screenshot-1.png`、`screenshots.json` 为仓库文件，不随插件打包。

## 关于转载与署名

本项目欢迎被各类站点引入与集成，并对由此获得的认可表示感谢。若他人在推荐或基于本项目进行修改时，请标注原作者信息。

> 说明：上述署名要求属于作者的请求与社区惯例，并非 MIT 许可证的强制条款。MIT 许可证仅要求分发时保留版权声明与许可声明（详见 [LICENSE](LICENSE)），并允许修改、再分发及商业使用。标注原作者是对原作者劳动成果的尊重，特此倡议。

## 许可

[MIT](LICENSE) © 2026 apanzinc
