# OpenVision

[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [한국어](README.ko.md)

> 重新看见自己曾经看见的，也能在获得授权的前提下，看见他人所见。

OpenVision 是一个面向可信第一人称体验媒体的开源项目，聚焦采集、回放、私密分享与来源追溯。

[![在线观看《此刻，与你》 · OpenVision](https://raw.githubusercontent.com/Alkaid-Friderich/OpenVision/gh-pages/film/poster.jpg)](https://alkaid-friderich.github.io/OpenVision/?lang=zh)

**[▶ 在线观看《此刻，与你》](https://alkaid-friderich.github.io/OpenVision/?lang=zh)** · 02:39 · [4K 播放](https://alkaid-friderich.github.io/OpenVision/?lang=zh&quality=4k) · [下载高清版](https://raw.githubusercontent.com/Alkaid-Friderich/OpenVision/gh-pages/film/here-with-you.mp4) · [下载 4K 版](https://raw.githubusercontent.com/Alkaid-Friderich/OpenVision/gh-pages/film/here-with-you-4k.mp4)

一部关于视野共享与机械分身的愿景短片，采用合成影像与声音。

## 为什么需要 OpenVision？

今天的媒体可以保存图像，却常常丢失让个人体验具有意义的视角、上下文和信任信息。录制内容也可能被锁定在单一设备、应用或账户中。

OpenVision 探索一条以人为本的路径：帮助人们从自己的视角保存有意义的时刻，日后重新体验，有意识地分享，并了解媒体来自哪里、经历过哪些改变。

本项目不声称能够复现意识、读取视觉记忆，也不声称可以判定所有媒体究竟是“真”还是“假”。

## 我们希望构建什么

- **采集：** 创建带有清晰来源信息的第一人称记录。
- **回放：** 在受支持的设备与应用中重新体验记录。
- **私密分享：** 在技术允许的范围内，选择谁可以访问个人媒体以及访问时长。
- **来源追溯：** 保存便于理解的来源与变更信息。
- **可移植性：** 让人们能够保留和迁移自己的记录，而不必永久依赖单一提供方。

OpenVision 仍处于创始阶段。以上是公开目标，并不代表已有稳定规范或可投入生产的实现。

## 信任模型

可验证的来源信息并不等同于通用的 AI 伪造检测。OpenVision 使用三种顶层状态：

- **已验证采集：** 参与系统可以验证其所声明的采集来源及其所证明的处理历史。
- **已声明的合成或增强内容：** 明确标识合成、生成、重建或经过实质增强的内容。
- **来源未知：** 无法充分验证来源或历史。未知并不意味着虚假。

来源信息支持具体、可检查的声明，但不能取代上下文、同意、新闻核验或人的判断。

## 原则

- 将人的自主权、尊严与可访问性放在首位。
- 将隐私与有意义的同意作为产品基础。
- 优先采用默认私密的体验和易于理解的控制方式。
- 区分源材料与合成或增强后的派生内容。
- 保持记录可移植，并如实说明信任声明的边界。
- 建设可与独立产品和专有产品共存的开放基础。

## 方向性路线图

1. **基础：** 建立共同词汇、伦理、治理和互操作目标。
2. **采集与回放：** 提供创建并重新体验第一人称记录的实用路径。
3. **私密分享：** 改善选择性访问、可移植性与透明处理方式。
4. **生态系统：** 支持实现之间的互操作，并逐步扩大开放与去中心化参与。

项目进展取决于经过验证的用户价值、安全性、隐私与可信度，而不只是技术能力。

## 开放协作

OpenVision 欢迎公开提案、研究、文档、参考工作与批判性审阅。共享接口与信任原则应让开源、商业和专有实现在同一生态中诚实地参与。

请先阅读 [RFC 0000：Open Vision 宣言](docs/rfc-0000-open-vision-manifesto.md)。你还可以阅读[项目愿景](docs/vision.md)、[路线图](docs/roadmap.md)、[伦理原则](ETHICS.md)、[治理方式](GOVERNANCE.md)和[贡献指南](CONTRIBUTING.md)。

## 许可证

除非文件另有说明，代码与项目文档均依据 [Apache License 2.0](LICENSE) 发布。其他资产可能采用另行明确说明的条款。
