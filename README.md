<!-- LOGO & CONTACT -->
<p align="right">
  <a href="https://qun.qq.com/universal-share/share?ac=1&authKey=jLD98s%2BuMM87y8zEcP6tBhrYEyCh2H9gnwigYoYoNLIjY4XqRWTFT0cmx0QDF4hT&busi_data=eyJncm91cENvZGUiOiI5NDUxMzg0MDgiLCJ0b2tlbiI6Imh0cHlaWUViTURaNXoyNklyMGI1akVIcFI5Q3ZIVEFzYktZTEQyRkUwallRck1tQ0d4SFN1d3haNmVMR0lzL3kiLCJ1aW4iOiIxODcxODE0NzQ5In0%3D&data=iw28-MBoXAQ6Pc8ThvaD6YOIC2xcOqodEkkc4rW6JgVNZWNxS5Ka8rqbOiJFZov5cN1L6atFKQwdpoHkdb34fw&svctype=4&tempid=h5_group_info" target="_blank">QQ群</a>
  &nbsp;·&nbsp;
  <a href="https://t.me/ghostproxifier" target="_blank">TG频道</a>
  &nbsp;·&nbsp;
  <a href="https://t.me/+SCVIJJFocWAxN2Y9" target="_blank">TG群组</a>
</p>

<p align="center"><img src="app_icon.ico" alt="Logo" width="64"></p>

<h1 align="center">Ghost Proxifier Pro</h1>

<p align="center">
  <a href="README-EN.md">🇬🇧 English</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/liliBestCoder/ghost-proxifier-pro/releases" target="_blank">下载</a>
  &nbsp;·&nbsp;
  <a href="https://ghostproxifier.com" target="_blank">官网</a>
</p>

<p align="center">
  <a href="#插件机制"><b>插件机制</b></a>
  &nbsp;·&nbsp;
  <a href="#核心特性">核心特性</a>
  &nbsp;·&nbsp;
  <a href="#已支持应用">支持应用</a>
  &nbsp;·&nbsp;
  <a href="#快速使用">快速使用</a>
  &nbsp;·&nbsp;
  <a href="#架构概览">架构</a>
  &nbsp;·&nbsp;
  <a href="#适用场景">适用场景</a>
  &nbsp;·&nbsp;
  <a href="#与同类工具对比">工具对比</a>
  &nbsp;·&nbsp;
  <a href="#运行截图">截图</a>
  &nbsp;·&nbsp;
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  Windows 原生进程级透明代理工具：完整支持 TCP 与 UDP 双协议转发。无需安装虚拟网卡或驱动，不修改系统路由表；拖入程序即可自动接管目标进程及其子进程的全部网络流量，转发至 HTTP / SOCKS5 代理。
</p>

<p align="center">
  🔧 <a href="https://github.com/liliBestCoder/ghost-proxifier" target="_blank"><b>Ghost Proxifier 开源版</b></a> — 纯命令行工具，MIT 开源
</p>

<p align="center">
  <b>🎬 使用视频：Ghost Proxifier 基础使用演示</b>
</p>

<p align="center">
  <a href="https://www.bilibili.com/video/BV1TkTP61Eyb/" target="_blank">
    <img src="bilibili-cover.png" alt="观看 Ghost Proxifier 使用介绍视频" width="640">
  </a>
</p>

### ⚠️ 使用注意
<blockquote>
<p><font color="#d93025"><b>关于 Windows 安全提示：</b></font><br>目前项目尚未购买微软代码签名证书，因此使用 Microsoft Edge 下载安装包时，部分杀毒软件可能会误报，Windows SmartScreen 也可能弹出拦截提示。</p>
<p>如果 Edge 阻止下载，可在 Edge 中进入：<code>设置 → 隐私、搜索和服务 → 安全性</code>，暂时关闭“防止有害网站和下载”，完成安装包下载后建议立即恢复该设置。</p>
<p>如果运行安装包时仍被 SmartScreen 拦截，在蓝色提示窗口中点击：<code>更多信息 → 仍要运行</code>。</p>
<p>请仅在确认安装包来自本项目官方 Releases 页面，并核对文件来源后再进行上述操作。</p>
<p><font color="#d93025"><b>注入前请确保目标程序及其子进程已经完全退出。</b></font><br>若程序已经在后台运行，注入可能不会生效。请先完全退出程序，再将快捷方式或 <code>.exe</code> 文件拖入窗口。</p>
</blockquote>

## 插件机制

[插件开发文档](https://ghostproxifier.com/docs-plugin-sdk.html) · [插件 SDK](https://github.com/liliBestCoder/ghost-plugin-sdk) · [在线插件商店](https://store.ghostproxifier.com/v1/)

在客户端左侧进入 **插件中心**，即可在 **插件商店** 一键安装官方与社区插件，或在 **设置 → 插件设置** 开启「插件开发者模式」后从本地导入 `.gpkg` 包。启用后的插件既可在插件中心管理，也可在应用管理页底部的 **可折叠插件抽屉** 中随时弹出使用。

#### 现有插件一览

<table>
  <tbody><tr>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-chrome-launcher" target="_blank"><img src="icons/plugins/chrome-launcher.png?v=1.0.2" width="44" height="44" alt="Chrome 多开" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-chrome-launcher" target="_blank">Chrome 多开</a></b> &nbsp;<code>免费</code><br>
      <sub>为每个实例绑定独立数据目录、Target 别名与上游节点，一键多开隔离出口 IP。</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-chatgpt-launcher" target="_blank"><img src="icons/plugins/chatgpt-launcher.png" width="44" height="44" alt="ChatGPT 多开器" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-chatgpt-launcher" target="_blank">ChatGPT 多开器</a></b> &nbsp;<code>免费</code><br>
      <sub>多个账号同时登录，各用独立数据目录，可分别选择直连或上游节点。</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-flow-stats" target="_blank"><img src="icons/plugins/flow-stats.png" width="44" height="44" alt="流量历史" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-flow-stats" target="_blank">流量历史</a></b> &nbsp;<code>免费</code><br>
      <sub>后台持续采样写入本地 SQLite，提供趋势图、热力图、Top 排行与月度配额监控。</sub>
    </td>
  </tr></tbody>
  <tbody><tr>
    <td width="33%" valign="top">
      <a href="https://github.com/xieyos/ghost-plugin-port-forwarder" target="_blank"><img src="icons/plugins/port-forwarder.png" width="44" height="44" alt="端口转发" /></a><br>
      <b><a href="https://github.com/xieyos/ghost-plugin-port-forwarder" target="_blank">端口转发</a></b> &nbsp;<code>免费</code><br>
      <sub>将本机端口映射到远端地址，完整支持 TCP / UDP，可直连或经上游节点转发。</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/snagbox" target="_blank"><img src="icons/plugins/snagbox.png" width="44" height="44" alt="茄盒 Snagbox" /></a><br>
      <b><a href="https://github.com/liliBestCoder/snagbox" target="_blank">茄盒 Snagbox</a></b> &nbsp;<code>付费</code><br>
      <sub>面向 AI Agent 的流量采集与分析工具，落盘 SQLite 并通过 MCP 供 Agent 查询。</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-plugin-tunnels" target="_blank"><img src="icons/plugins/tunnels.png" width="44" height="44" alt="隧道" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-plugin-tunnels" target="_blank">隧道</a></b> &nbsp;<code>付费</code><br>
      <sub>管理 SSH 端口转发和 FRP 隧道，断线自动重连。免费试用 7 天。</sub>
    </td>
  </tr></tbody>
  <tbody><tr>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-pat-all-in-one" target="_blank"><img src="icons/plugins/pat-all-in-one.png" width="44" height="44" alt="PAT All in One" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-pat-all-in-one" target="_blank">PAT All in One</a></b> &nbsp;<code>付费</code><br>
      <sub>加密托管 Git、SSH 等凭据，按进程授权，支持本地 MCP。免费试用 7 天。</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-plugin-events-viewer" target="_blank"><img src="icons/plugins/events-viewer.svg" width="44" height="44" alt="事件查看器" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-plugin-events-viewer" target="_blank">事件查看器</a></b> &nbsp;<code>官方模板</code><br>
      <sub>实时订阅控制面事件流并在嵌入页展示，适合快速上手的 Python 插件模板。</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-plugin-showcase" target="_blank"><img src="icons/plugins/showcase.svg" width="44" height="44" alt="插件能力示例" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-plugin-showcase" target="_blank">插件能力示例</a></b> &nbsp;<code>官方示例</code><br>
      <sub>逐项演示 v1 插件全部能力与权限模型，是开发插件时的标准官方参考。</sub>
    </td>
  </tr></tbody>
</table>

> 想把自用脚本或团队工具做成插件？请查阅 [插件开发文档](https://ghostproxifier.com/docs-plugin-sdk.html) 与 [Ghost Plugin SDK](https://github.com/liliBestCoder/ghost-plugin-sdk)，本地调试完成后可前往 [官方开发者 QQ 群 945138408](https://qun.qq.com/universal-share/share?ac=1&authKey=jLD98s%2BuMM87y8zEcP6tBhrYEyCh2H9gnwigYoYoNLIjY4XqRWTFT0cmx0QDF4hT&busi_data=eyJncm91cENvZGUiOiI5NDUxMzg0MDgiLCJ0b2tlbiI6Imh0cHlaWUViTURaNXoyNklyMGI1akVIcFI5Q3ZIVEFzYktZTEQyRkUwallRck1tQ0d4SFN1d3haNmVMR0lzL3kiLCJ1aW4iOiIxODcxODE0NzQ5In0%3D&data=iw28-MBoXAQ6Pc8ThvaD6YOIC2xcOqodEkkc4rW6JgVNZWNxS5Ka8rqbOiJFZov5cN1L6atFKQwdpoHkdb34fw&svctype=4&tempid=h5_group_info) 提交审核上架。

## 适用场景

- AI 编程，例如 Codex、Claude Desktop、Claude Code、Antigravity、Cursor 等等。
- 多个 VPN/代理软件混用时，只代理指定应用，减少虚拟网卡和路由规则之间的冲突。
- 为不遵循系统代理的命令行工具、开发工具和游戏客户端配置独立代理。
- 为不同应用或账号分配不同代理节点，实现网络 IP 层面的隔离。

## 赞助商

<p align="center">
  <a href="https://www.ipwo.net/?ref=githubproxifierpro" target="_blank">
    <img src="sponsor-ipwo.jpg" width="880" alt="IPWO 全球住宅代理" />
  </a>
</p>

**[IPWO](https://www.ipwo.net/?ref=githubproxifierpro)** 专注于全球住宅代理服务，拥有 **195+ 个地区的 9000 万+ 活跃住宅 IP 资源**，提供动态、静态及不限量住宅代理，支持 HTTP(S)、SOCKS5 协议和灵活的 IP 定位。

结合 Ghost Proxifier Pro 的进程级代理管理能力，用户可以为不同应用配置合适的住宅代理资源，满足多应用网络连接与跨区域测试需求。

> 🎁 **专属福利**：静态 IP 低至 **9.9 元/月/条**，动态 IP 支持**免费测试** ｜ 优惠码：`0205` ｜ [立即前往 IPWO 官网 →](https://www.ipwo.net/?ref=githubproxifierpro)

## 核心特性

- **[启动台](#启动台)（v1.3.1 新增）** — 按 `Alt+Shift+G` 搜索并启动已配置的应用或代理终端，也可以直接切换到正在运行的窗口。
- **[AI Agent 路由 Skills](#ai-agent-路由-skills)** — 在提示词开头加上 `/upstream` 或 `/no-upstream`，为本轮终端命令选择上游代理或本地直连。
- **系统级安全服务与零明文凭据保护（v1.3.0+）**：独立 Windows 安全服务（Watchdog）统一加密存盘上游凭据并代发 `CONNECT` 握手，其他进程无法解密；目标密钥不落盘、不经环境变量，由注入器直注指定进程内存，全程零明文泄露。
- **TCP & UDP 双协议完整支持**：全量接管目标进程网络流量。无论是 HTTP/HTTPS 等 TCP 连接，还是游戏、语音、DNS 等 UDP 数据包，均可通过 SOCKS5 / HTTP 代理透明转发。
- **免装虚拟网卡，零内核驱动**：无需安装 TUN/TAP 虚拟网卡，不走 WFP 内核驱动，不修改系统全局路由表。极度轻量，单进程精准接管，不污染其他网络，杜绝系统蓝屏或断网风险。
- **拖拽即用，子进程自动追踪**：将快捷方式或 `.exe` 文件拖入窗口秒级生效。全自动递归接管目标程序创建的所有子进程（如浏览器多进程架构），无需手动获取或配置 PID。
- **严格防泄露机制（DNS / DoH / QUIC）**：DNS 查询自动由代理端远端解析，支持 DNS 严格防泄露模式；内置 DoH 阻断机制，并自动拦截 QUIC 降级为 TCP，杜绝浏览器通过 UDP 绕过代理。
- **WinStore 应用原生支持**：完美代理 ChatGPT、Claude 等 Windows 商店应用；WinStore 应用自动更新后能自动感知适应，无需重新配置路径。
- **代理协议与认证支持**：全面兼容 HTTP / SOCKS5 代理协议，支持配置用户名与密码认证，满足各种网络代理环境。
- **实时流量监控与稳定守护**：直观展示各个进程的实时上下行速率与连接统计，内置后台守护机制保障长连接稳定运行。
- **个性化设置与多语言**：支持自定义关闭窗口行为（如最小化至系统托盘后台运行）；界面原生支持简体中文与英文一键切换。
- **一键排障诊断包**：设置页面提供一键导出脱敏排障包功能，方便快速提交反馈与定位问题。

## 已支持应用

<table width="100%" style="table-layout: fixed;">
  <tr valign="top">
    <td align="center" width="16.67%"><img src="icons/chrome.exe.png" width="40" alt="Chrome"><br><sub>Chrome</sub></td>
    <td align="center" width="16.67%"><img src="icons/msedge.exe.png" width="40" alt="MS Edge"><br><sub>MS Edge</sub></td>
    <td align="center" width="16.67%"><img src="icons/firefox.exe.png" width="40" alt="Firefox"><br><sub>Firefox</sub></td>
    <td align="center" width="16.67%"><img src="icons/chatgpt.png" width="40" alt="ChatGPT"><br><sub>ChatGPT</sub></td>
    <td align="center" width="16.67%"><img src="icons/gemini.png" width="40" alt="Gemini"><br><sub>Gemini</sub></td>
    <td align="center" width="16.67%"><img src="icons/claude_desktop.png" width="40" alt="Claude Desktop"><br><sub>Claude Desktop</sub></td>
  </tr>
  <tr valign="top">
    <td align="center"><img src="icons/claude.exe.png" width="40" alt="Claude Code"><br><sub>Claude Code</sub></td>
    <td align="center"><img src="icons/Codex.png" width="40" alt="Codex"><br><sub>Codex</sub></td>
    <td align="center"><img src="icons/antigravity.exe.png" width="40" alt="Antigravity"><br><sub>Antigravity</sub></td>
    <td align="center"><img src="icons/deepseek-harness.png" width="40" alt="DeepSeek Harness"><br><sub>DeepSeek Harness</sub></td>
    <td align="center"><img src="icons/artcraft-launcher.png" width="40" alt="ArtCraft Launcher"><br><sub>ArtCraft Launcher</sub></td>
    <td align="center"><img src="icons/fork.png" width="40" alt="Fork"><br><sub>Fork</sub></td>
  </tr>
  <tr valign="top">
    <td align="center"><img src="icons/node.png" width="40" alt="Node.js"><br><sub>Node.js</sub></td>
    <td align="center"><img src="icons/python.exe.png" width="40" alt="Python"><br><sub>Python</sub></td>
    <td align="center"><img src="icons/ssh.png" width="40" alt="SSH"><br><sub>SSH</sub></td>
    <td align="center"><img src="icons/cmd.exe.png" width="40" alt="CMD"><br><sub>CMD</sub></td>
    <td align="center"><img src="icons/powershell.exe.png" width="40" alt="PowerShell"><br><sub>PowerShell</sub></td>
    <td align="center"><img src="icons/unigetui.png" width="40" alt="UniGetUI"><br><sub>UniGetUI</sub></td>
  </tr>
  <tr valign="top">
    <td align="center"><img src="icons/finalshell.exe.png" width="40" alt="FinalShell"><br><sub>FinalShell</sub></td>
    <td align="center"><img src="icons/xshell.exe.png" width="40" alt="Xshell"><br><sub>Xshell</sub></td>
    <td align="center"><img src="icons/mysqlworkbench.exe.png" width="40" alt="MySQL Workbench"><br><sub>MySQL Workbench</sub></td>
    <td align="center"><img src="icons/mstsc.exe.png" width="40" alt="MSTSC (远程桌面)"><br><sub>MSTSC</sub></td>
    <td align="center"><img src="icons/rclone-manager.png" width="40" alt="RClone Manager"><br><sub>RClone Manager</sub></td>
    <td align="center"><img src="icons/multilogin.exe.png" width="40" alt="Multilogin"><br><sub>Multilogin</sub></td>
  </tr>
  <tr valign="top">
    <td align="center"><img src="icons/spotify.png" width="40" alt="Spotify"><br><sub>Spotify</sub></td>
    <td align="center"><img src="icons/ytdlp-interface.png" width="40" alt="ytdlp-interface"><br><sub>ytdlp-interface</sub></td>
    <td align="center"><img src="icons/hyperdown.png" width="40" alt="HyperDown"><br><sub>HyperDown</sub></td>
    <td align="center"><img src="icons/bluestacks_x.png" width="40" alt="BlueStacks X"><br><sub>BlueStacks X</sub></td>
    <td align="center"><img src="icons/cf.exe.png" width="40" alt="CF (穿越火线)"><br><sub>CF</sub></td>
    <td align="center"><img src="icons/cainxy.svg" width="40" alt="CainXY"><br><sub>CainXY</sub></td>
  </tr>
</table>

> Ghost 可托管使用 Winsock 的 Windows 应用。添加应用后，请在应用内发起一次网络请求，按[验证步骤](https://ghostproxifier.com/docs-quickstart.html#verify)确认实际出口。

## 快速使用

[图文快速上手与常见问题](https://ghostproxifier.com/docs-quickstart.html)

1. 从 [Releases](https://github.com/liliBestCoder/ghost-proxifier-pro/releases) 下载并启动 Ghost Proxifier Pro。
2. 在界面中配置上游 HTTP / SOCKS5 代理和 DNS 设置。
3. 将目标程序的快捷方式或 `.exe` 文件拖入窗口，启动代理进程。

### 启动台

按 `Alt+Shift+G`，或右键单击系统托盘中的 Ghost 图标，选择「启动台」。输入应用名，按 `Enter` 启动第一个匹配项，也可以用方向键选择其他结果。按 `Ctrl+K` 或 `/` 可重新聚焦搜索框。

<p align="center">
  <img src="launchpad.png" width="880" alt="高定浅色主题下的启动台，上方是应用网格，下方是代理终端和搜索框" /><br>
  <sub>启动台 · 高定浅色。绿点表示应用正在运行，红色数字表示当前连接数。</sub>
</p>

启动台沿用应用卡片的上游节点和分流规则。点击已运行的应用可将窗口切到前台。在「设置」中可自定义唤醒和搜索快捷键，也可开启「启动台启动后自动收起」。

### AI Agent 路由 Skills

通过 Ghost 启动 AI Agent 后，可以让它在拉取公网依赖时走上游，访问公司内网时走直连，无需把 `node.exe` 或 `python.exe` 长期设为直连。

在应用配置中展开「路由名单」，点击「打开 Skills 目录」，按 `INSTALL.md` 为所用的 AI Agent 安装技能。安装后，在提示词开头加上对应指令。

| 提示词示例 | 本轮终端命令的路由方式 |
| --- | --- |
| `/upstream 从 npm 查询 TypeScript 的最新版本` | 使用为 AI Agent 配置的上游代理节点 |
| `/no-upstream 检查公司内网 Git 仓库是否可访问` | 绕过上游，使用本地网络直连。也可用 `/direct` |

这两个指令只影响 AI Agent 本轮执行的终端命令，不会修改应用卡片的路由规则。

## 架构概览

<p align="center">
  <img src="architecture.png" width="880" alt="Ghost Proxifier Pro 1.3 系统架构图" />
</p>

不装 TUN/TAP 虚拟网卡，不走 WFP 内核驱动。系统清晰划分为五大隔离模块：**注入引擎**（Win32 / Packaged Win32 / WoW64 / Cygwin / UWP 兼容层、WinStore / Squirrel 路径自动追踪、进程树追踪、路由名单与共享环境变量/参数传递）、**插件宿主 Host**（插件生命周期管理、Low-IL 权限隔离与 API 中转监控）、**插件应用**（沙箱内独立运行的官方与社区插件进程）、**Watchdog 安全服务**（安全保险箱、上游节点代握手、安全环境变量注射器与日志排障体系）以及**目标应用**（`ghost_core.dll` MinHook 用户态透明接管）。

## 与同类工具对比

| 特性 | Ghost Proxifier Pro | Proxifier | ProxyBridge | Antigravity-Proxy |
| :--- | :---: | :---: | :---: | :---: |
| TCP 协议代理 | ✅ 完整支持 | ✅ 支持 | ✅ 支持 | ⚠️ 部分支持 |
| UDP 协议转发 | ✅ 完整支持 | ✅ 支持 | ⚠️ 依赖系统配置 | ❌ 不支持 |
| 图形界面与拖拽操作 | ✅ | ⚠️ 需配置规则 | ⚠️ 需配置规则 | ❌ |
| 子进程自动追踪 | ✅ | ⚠️ 规则匹配 | ⚠️ 规则匹配 | ❌ |
| 是否需要虚拟网卡/驱动 | ❌ | ⚠️ WFP 驱动 | ⚠️ WinDivert 驱动 | ❌ |
| 适用范围 | ✅ 通用多应用 | ✅ 通用多应用 | ✅ 通用多应用 | ⚠️ 主要面向单一应用 |
| DNS / DoH / QUIC 处理 | ✅ 内置处理 | ⚠️ 需额外配置 | ⚠️ 需额外配置 | ❌ |
| 凭据加密与进程零明文（KeyVault / Broker） | ✅ 系统安全服务 + 代签握手 | ❌ | ❌ | ❌ |
| 插件生态与工作台扩展 | ✅ 沙箱插件 + 商店 | ❌ | ❌ | ❌ |

## 运行截图

### 进程管理
<p align="center">
  <img src="process.png" width="880" alt="进程管理工作台" /><br>
  <sub>进程管理工作台（资产卡片网格与状态指示）</sub>
</p>

<p align="center">
  <img src="process_menu.png" width="880" alt="单应用快捷菜单" /><br>
  <sub>单应用快捷菜单（独立上游 / DNS / 路由名单 / 强制终止）</sub>
</p>

<p align="center">
  <img src="card_group.png" width="880" alt="卡片组管控" /><br>
  <sub>卡片组批量管控（批量启动 / 终止 / 解散）</sub>
</p>

### 配置程序和路由名单管理
<p align="center">
  <img src="target_config.png" width="880" alt="配置新程序" /><br>
  <sub>配置目标程序（程序路径与参数）</sub>
</p>

<p align="center">
  <img src="routing_rules.png" width="880" alt="专属路由名单与规则" /><br>
  <sub>单程序专属路由名单与 AI Agent 规则联动配置</sub>
</p>

<p align="center">
  <img src="direct_routing_tester.png" width="880" alt="路由名单与规则命中测试器" /><br>
  <sub>独立路由名单编辑与实时规则命中仿真测试器</sub>
</p>

### DNS 与网络核心
<p align="center">
  <img src="safe_dns.png" width="880" alt="安全 DNS" /><br>
  <sub>零泄漏安全 DNS 隧道防护（严格模式与防泄漏策略）</sub>
</p>

<p align="center">
  <img src="upstream.png" width="880" alt="上游代理设置" /><br>
  <sub>上游节点调度与节点健康自动探测</sub>
</p>

<p align="center">
  <img src="flow.png" width="880" alt="流量监控" /><br>
  <sub>实时流量透视、吞吐趋势与活跃连接会话明细</sub>
</p>

### 插件中心
<p align="center">
  <img src="plugins.png" width="880" alt="插件管理" /><br>
  <sub>插件中心（本地已安装插件管理与状态监控）</sub>
</p>

<p align="center">
  <img src="plugin_store.png" width="880" alt="插件商店" /><br>
  <sub>官方插件商店（海量生态扩展与一键安装）</sub>
</p>

### 全局设置
<p align="center">
  <img src="settings.png" width="880" alt="全局设置" /><br>
  <sub>全局设置（泄漏防护、网络存活探测与引擎参数）</sub>
</p>

## FAQ

**Ghost Proxifier Pro 收费吗？**

Ghost Proxifier Pro 现已**完全免费开放（FREE & UNLOCKED）**。¥0.00 无需注册或激活，即可无限制使用拖拽注入、无限应用代理、SOCKS5 / UDP 转发、进程树追踪等全部高级功能。

**Pro 版和开源版有什么区别？**

Pro 版提供图形界面、进程规则管理、流量监控、子进程自动追踪、SOCKS5/HTTP 认证支持、Watchdog 系统级安全服务（凭据加密与代签握手）、插件生态以及 MSI / 便携版分发。开源版是纯命令行工具。

**什么是 GhostProxifier 安全服务（Watchdog）？它如何保护凭据？**

GhostProxifier 安全服务（`NT SERVICE\GhostProxifier`）是 1.3.0 引入的本地 Windows 系统服务，仅在本机回环与受控管道上提供安全隔离能力，不上传任何用户数据，核心完成两件事：

1. **目标密钥凭据零泄露直注**：不明文存储密钥凭据，也不通过环境变量传递凭据，而是经由注入器直接把凭据安全注入到指定目标进程内——其他程序**从硬盘上读不到、从环境变量中读不到、从命令行标准输出里读不到、也从 `cmdline` 参数里读不到**（并在派生子进程时自动剥离）。
2. **上游节点凭据统一收口与代签握手**：所有上游代理节点的认证凭据统一收口到 Watchdog 加密存盘（Service-SID 权限锁定 KeyVault），本机其他进程均无权访问密钥、无法解密；目标进程本身无需拿到任何代理凭据，发起连接时由 Watchdog 解密并**代目标程序向上游发送 `CONNECT` / 认证握手**，再将已建立的连接安全移交给目标进程。

**下载或运行提示“不支持 Win11/Win10”或安装包打不开？**

这通常**不是系统不兼容**，而是由于浏览器或安全软件拦截了未签名 `.msi` 下载，导致本地仅生成了未完成的临时占位文件（因此双击无响应或提示损坏）。

请直接参考顶部的 **【⚠️ 使用注意】** 章节操作：按说明解除浏览器拦截防护后重新下载，并在 SmartScreen 提示中点击 **“更多信息 → 仍要运行”** 即可。确认下载后的安装包大小在 **3 MB ~ 5 MB** 左右即可正常安装，软件原生完美支持 **Windows 10 / Windows 11 (64位)** 系统。

**安装完成后启动程序提示找不到 `ghost_launcher_x86.exe` / `ghost_launcher_x64.exe` / `ghost_launcher_uwp.exe`，或报错 `CreateProcessW` / `createprocess error 2`？**

这多半是因为 Ghost Proxifier 的部分组件文件被安全软件或 Windows Defender 误报并隔离了。解决方法非常简单：先在安全软件中将 **Ghost Proxifier 的安装目录** 添加到白名单（排除项），然后重新双击运行下载好的 `.msi` 安装包并选择 **Repair（修复）**，把被隔离缺失的文件自动恢复回来后即可正常使用。

**如果上游节点页面不能新增节点或编辑节点怎么办？**

多半是软件安装目录配置文件损坏或权限异常导致的。解决方法非常简单：重新点击运行下载的 `.msi` 安装文件，在弹出的安装界面中选择 **Repair (修复)**，完成自动修复后重启 Ghost Proxifier Pro 即可恢复正常。

**启动 ChatGPT / Claude WinStore 程序遇到 `create process error 5` 异常？**

出现 `create process error 5` 错误多半是因为 Windows 当前登录账户不在管理员组、缺乏某些底层 API 调用权限导致的。只需右键桌面或开始菜单中的 **Ghost Proxifier Pro 快捷方式**，选择 **“以管理员身份运行”** 重新启动软件即可。

**如何反馈问题？**

您可以在软件的“设置”页面点击 **【导出排障包】** 生成脱敏诊断文件，然后通过 [GitHub Issue](https://github.com/liliBestCoder/ghost-proxifier-pro/issues) 或官方社群发给开发者排查。

## 企业合作与社群

如果您的企业在出海运营、跨境电商、游戏代理、研发办公或合规审计等场景下，需要更强大的集中管理功能（如全局配置下发、访问审计与监控、动态访问阻断、专有驱动与协议定制），欢迎联系我们探讨合作。

- [QQ 交流群 945138408](https://qun.qq.com/universal-share/share?ac=1&authKey=jLD98s%2BuMM87y8zEcP6tBhrYEyCh2H9gnwigYoYoNLIjY4XqRWTFT0cmx0QDF4hT&busi_data=eyJncm91cENvZGUiOiI5NDUxMzg0MDgiLCJ0b2tlbiI6Imh0cHlaWUViTURaNXoyNklyMGI1akVIcFI5Q3ZIVEFzYktZTEQyRkUwallRck1tQ0d4SFN1d3haNmVMR0lzL3kiLCJ1aW4iOiIxODcxODE0NzQ5In0%3D&data=iw28-MBoXAQ6Pc8ThvaD6YOIC2xcOqodEkkc4rW6JgVNZWNxS5Ka8rqbOiJFZov5cN1L6atFKQwdpoHkdb34fw&svctype=4&tempid=h5_group_info)
- [Telegram 频道 @ghostproxifier](https://t.me/ghostproxifier)
- [Telegram 群组](https://t.me/+SCVIJJFocWAxN2Y9)

## 支持项目

如果 Ghost Proxifier 对你有帮助，欢迎通过微信或 PayPal 支持项目。你的支持将用于软件的持续更新、维护和日常运营：

<table><tr>
  <td align="center"><img src="weixin-pay.jpg" alt="微信支付捐助二维码" width="240" height="240" style="object-fit: contain;"></td>
  <td align="center"><img src="palpay-pay.jpg" alt="PayPal 捐助二维码" width="240" height="240" style="object-fit: contain;"></td>
</tr></table>
