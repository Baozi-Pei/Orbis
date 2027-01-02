# Orbis Agent Skill

[下载 Skill ZIP · Download](https://github.com/Baozi-Pei/Orbis/raw/refs/heads/main/skills/orbis-skill.zip) · [使用说明 / Guide](orbis/SKILL.md) · [命令 / CLI](orbis/references/cli-reference.md) · [接口 / Protocol](orbis/references/protocol.json)

## 安装

需要带有 Agent 菜单和 orbis-cli.exe 的 Windows 版 Orbis 0.4.10 或带有相同接口的本地测试版。旧版 0.4.9 无法使用。此下载只提供 Skill，不含 Orbis 主程序、CLI、模型和科研数据。

1. 解压 ZIP。将 orbis 文件夹放到用户目录下的 .codex/skills/，确认路径是 ~/.codex/skills/orbis/SKILL.md。更新前先将同名旧目录备份到 skills 之外。
2. 重启支持 Skill 的客户端，打开 Orbis 的全球查看，选择一张地图。主窗口和独立全球查看右上角的 Agent 菜单可切换权限。若有多个版本，请将 ORBIS_CLI 环境变量设为目标程序旁的 orbis-cli.exe 完整路径。
3. 在对话框输入「$orbis 看看当前地图，优先加载我圈选的位置。请在图上临时圈出一个值得核查的目标，说明理由」。要就地回复，可要求「在地图上问我，等我回复」。只有主动等待的那一轮会接收回复。
4. Ctrl+Alt+Space 暂停或恢复，Ctrl+Alt+O 打开菜单。拖动地图时优先响应手动操作。可在菜单清除临时标记、恢复原视野或断开。

本机连接使用当前系统账户的权限。0.4.10 默认启用研究模式，共用电脑可改为只读或断开。耗时任务和持久更改需要明确授权。请在使用外部智能体前确认科研数据的共享范围。不要发送私有数据、路径或连接凭据。

## Installation

Requires a compatible Windows Orbis desktop with the Agent menu and its adjacent orbis-cli.exe (public 0.4.10, protocol 1.0). The older 0.4.9 release cannot connect. This download contains only the skill. Keep the desktop installation intact.

Extract the orbis directory to ~/.codex/skills/orbis so SKILL.md is directly inside it. Back up an existing skill outside the skills folder first. Restart your compatible agent client. Open a map and check Agent access. Set ORBIS_CLI to the full trusted executable path if multiple installations are running.

Try “$orbis inspect my current map, prioritize the selected location, mark one candidate temporarily and explain the evidence.” Ask for a map question if you want to respond inside the viewer during a listening turn. The panel does not mirror chat history.

The local bridge is available to processes under your Windows account. Orbis 0.4.10 starts in Research mode. Choose Observe or Disconnect on shared machines. Ctrl+Alt+Space pauses and resumes. Ctrl+Alt+O opens access controls. Review data policy before allowing a third-party agent to process your imagery.

## 标注交接 / Human handoff

在已打开的工程中，可以说「$orbis 把第 2 张工程影像打开到识别标注，我画完再检查数据」。确认保存后点「标注完成」。训练需另有明确指令，也可在同一条请求中预先指定模型和训练参数。关闭窗口或超时不会自动启动。分割需要工程内已关联的掩膜文件夹。

For project annotation ask your agent to open a specific image and wait. Save and choose Finish labels. Training is a separate explicitly authorized action. Closing the editor or a timeout never starts training. Check system capabilities for annotation queue and annotation handoff support.


## 研究与数据 / Research and data

可以直接问「$orbis 查看选区内有哪些数据，查相关原始论文，提出三个以内值得验证的现象。列出反例、缺失数据与验证方法，暂不下载。」如果需要补充影像，请再说明允许下载的范围和大小。没有可靠数据时不强行给出结论。

The [research workflow](orbis/references/investigation.md) covers missing coverage, literature review, multispectral sampling and scale-aware exploratory checks. The external agent needs web access for papers and downloads. The optional association helper requires Python 3 in the agent environment. Import supports verified, georeferenced GeoTIFFs with compatible coordinates and explicit authorization.
