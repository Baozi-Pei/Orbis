# Orbis Agent Skill

[English](README.en.md)　·　[下载 Skill](https://github.com/Baozi-Pei/Orbis/raw/refs/heads/main/skills/orbis-skill.zip)　·　[下载 Orbis](https://github.com/Baozi-Pei/Orbis/releases/latest)　·　[交互教程](https://baozi-pei.github.io/Orbis/manual/guide-zh.html#practice)

**南方科技大学 · 行星与人工智能实验室**开发了 Orbis 和配套的 Agent Skill。Orbis 是 Windows 上的行星影像工作台。安装 Skill 后，你可以在支持它的智能体里用自然语言提问，让智能体通过本机 CLI 读取正在看的地图、定位地貌、量取剖面，或在你完成标注后按授权启动训练。

## 用一个问题试试

打开火星影像和对应的数字高程模型（DEM），在地图上选中一座台地，然后把下面这段话发给智能体。

> $orbis 这座台地哪一侧更陡？先核对选区、影像和 DEM 的覆盖。沿看得清的边缘画临时轮廓，比较北、中、南三条东西向剖面。说明证据、不确定性和其他可能解释。只做临时标记，不写回工程。

[![火星台地的三维展示，CTX 影像叠加超分 DEM](../assets/mesa-drape.webp)](https://baozi-pei.github.io/Orbis/?lang=zh#skill)

[打开这个案例](https://baozi-pei.github.io/Orbis/?lang=zh#skill)可以切换剖面、移动标记，检查同一位置的高程。立体图采用模型估算的超分 DEM，垂直夸张 3 倍。坡度比较使用原始 DEM。示例轮廓来自已有标注。

## 它能帮你做什么

| 研究任务 | 可以交给智能体 | 需要你判断 |
| --- | --- | --- |
| 调查研究区 | 检查图层覆盖、读取原始影像、定位值得复查的位置 | 影像质量和地质背景是否合适 |
| 建立样本 | 标出候选边界，打开指定影像，等待你保存标注 | 校正边界、确认标签、授权训练 |
| 分析地形 | 比较坡度、高差和地貌分布，核对影像与 DEM 配准 | 测量尺度、参考面和误差是否合理 |
| 提出假设 | 结合热惯量、多波段数据和已有研究列出可能解释、反例和验证方案 | 哪些证据足以支持成因判断 |

## 安装

1. 在 Windows 安装 [Orbis 0.4.10 或后续兼容版本](https://github.com/Baozi-Pei/Orbis/releases/latest)。确认程序目录有 `orbis-cli.exe`，窗口有 Agent 菜单。
2. 下载 [orbis-skill.zip](https://github.com/Baozi-Pei/Orbis/raw/refs/heads/main/skills/orbis-skill.zip)。解压后把整个 `orbis` 文件夹放进智能体的技能目录。Codex 默认路径为 `%USERPROFILE%\.codex\skills\orbis\SKILL.md`。更新前把旧目录备份到技能目录之外。
3. 重新打开客户端或开始新会话。在 Orbis 的「全球查看」里打开地图，发送 `$orbis 只读检查连接，告诉我地图名称、当前天体和可见图层。`
4. 如果存在多套 Orbis，设置环境变量 `ORBIS_CLI` 指向目标安装目录的 `orbis-cli.exe`。Skill 压缩包不含桌面程序、模型或拓展。

**权限**　0.4.10 默认开启研究模式，当前 Windows 账户下的本机进程可以访问连接。共享电脑可在 Agent 菜单切到只读或断开。Ctrl+Alt+Space 暂停或恢复，Ctrl+Alt+O 打开菜单。使用外部智能体前请确认课题组允许共享哪些信息。

## 常用功能

- **地图与标记**　定位、缩放、优先加载局部图幅。用多边形描绘完整边界，折线标出局部边缘，圆形标记近圆目标。可以清除临时标记、恢复视野。[地图操作](orbis/references/observation.md)
- **地形与空间分析**　读取高程、剖面，检查像元大小、数据空洞和坐标系。大范围研究先规划覆盖、时间和存储预算。[测量方法](orbis/references/measurement.md)
- **标注和训练**　打开工程中的指定影像。你保存并点击「标注完成」后，智能体检查数据。需要明确授权才能训练。关窗或超时不会自动训练。[交接流程](orbis/references/models.md)
- **文献与数据**　可联网的智能体能查找原始论文、列出缺失数据。经你授权，可下载坐标兼容的公开 GeoTIFF 并添加为图层。可选的关联分析脚本需要 Python 3。[科研分析](orbis/references/investigation.md)

## 使用边界与下一步

先核对原始影像、实际取图位置和有效像元。使用 0.4.10 时，多尺度观察请明确传入目标经纬度，逐层核对掩膜。单点有效不能代表全区覆盖。模型预测需要人工复核，相关性本身不足以确定地貌成因。

下一步优先完善取图定位、渲染状态核验和测量依据记录，再推进跨研究区复算、长任务恢复与多源证据对照。

[命令索引](orbis/references/cli-reference.md)　·　[接口定义](orbis/references/protocol.json)　·　[Skill 入口](orbis/SKILL.md)

## 复制给 Agent，帮我安装

```text
请在这台 Windows 电脑上安装南方科技大学行星与人工智能实验室的 Orbis Agent Skill。
只从 https://github.com/Baozi-Pei/Orbis/tree/main/skills 获取 orbis 目录或 orbis-skill.zip。
先确认当前客户端支持 Skill 并找到技能目录。检查下载内容，只将 orbis 文件夹安装到该目录。
已有同名版本请先备份到技能目录之外，并告诉我备份位置。不要改动其他技能。
检查 orbis/SKILL.md、references 和 scripts 是否齐全，确认 Orbis 与 orbis-cli.exe 是否已安装。
若桌面程序缺失，给我官方下载地址。若已运行且允许连接，只读检查会话，不移动地图。
不要上传科研数据、调整权限、下载模型或启动训练。最后告诉我安装路径、验证结果和如何开始使用。
```
