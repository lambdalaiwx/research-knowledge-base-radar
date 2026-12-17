# Research Atlas / 科研论文知识库

V0.1 · React + Vite + JavaScript，组件化、数据与界面分离。七个模块：研究总览、论文知识库、数学模型库、创新方法库、技术路线图、学习进度、论文写作的语言技巧。

## 本地启动

Node.js 22.12+（或兼容的 Node 20.19+）。

```bash
npm install
npm run check
npm run dev
```

浏览器打开终端给出的地址。生产构建：`npm run build`；本地预览：`npm run preview`。

## 维护结构

- src/pages：独立功能页面。
- src/components：可复用界面组件。
- src/data：论文、模型、创新方法和学习路线 JSON。
- src/content/papers：每篇论文独立 Markdown，支持 LaTeX 数学公式。
- src/data/writing.json：写作卡片 W001 起，区分原文短语、教学例句、适用条件及关联论文。页面路径为 `#/writing`，单卡如 `#/writing/W001`。
- src/lib：数据加载与查询。
- scripts/check-data.mjs：关联 ID、阅读状态和笔记存在性检查。

新增论文使用稳定编号 P002、P003 等；模型和创新条目使用 M、I 前缀。每篇论文必须设置 primaryAspect（主分类）、secondaryAspects（辅助分类）和 aspectReason（分类依据），分类词表见 src/data/aspects.json。分类不是阅读阶段，可交叉归类。每次学习同步修改笔记、关联 ID、阅读状态与 checkpoint。done 表示已讨论，reading 表示学习中，pending 表示待学习。未学内容不得提前标为完成。

## 当前断点

P001–P003 已完成第一轮选择性阅读，采用问题驱动的文献学习方式。P005 第一轮选择性阅读与复盘完成；P006–P025 在读或已建档；[P026](src/content/papers/P026.md) 已讨论摘要与引言前两段，下次从引言第 3 段继续；阅读进度与独立民用教学实践分别记录。阅读策略、原有数学模型学习卡片与新增七维学术贡献分析卡片见 [文献分类与阅读方法](docs/reading-method.md)，研究总览页面同步展示。笔记为独立学习归纳，并非完整原文评述。

## 协作与安全

网页当前仅展示仓库数据，不含写入后端。远程更新后本地运行 git pull 同步，Vite 在源码变更时热更新。保持公开仓库内容仅限公开书目信息与通用学习笔记；不要提交私人项目材料、敏感信息、原始 PDF 或密钥。在线站点仅展示同样的公开内容。未发表团队文献及其阅读报告仅本地保存，不纳入此仓库或网页。

## 验证

每次提交由 GitHub Actions 执行数据检查和生产构建；具体结果以对应工作流为准。本地也可按上述命令验证。

## 在线部署

已配置 `.github/workflows/deploy.yml`，仓库公开时，在 main 分支更新或手动触发时执行数据检查、Vite 构建和 Pages 部署。私有状态下跳过发布流程。首次启用需仓库管理员在 Settings → Pages → Source 中选择 GitHub Actions。部署成功后，默认项目站点地址为 https://lambdalaiwx.github.io/research-knowledge-base-radar/ 。如未自动触发，可在 Actions 中手动运行 Deploy Research Atlas。实际部署结果以 Actions 和 Pages 页面为准。
