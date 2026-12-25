<!-- LOGO & CONTACT -->
<p align="right">
  <a href="https://qun.qq.com/universal-share/share?ac=1&authKey=jLD98s%2BuMM87y8zEcP6tBhrYEyCh2H9gnwigYoYoNLIjY4XqRWTFT0cmx0QDF4hT&busi_data=eyJncm91cENvZGUiOiI5NDUxMzg0MDgiLCJ0b2tlbiI6Imh0cHlaWUViTURaNXoyNklyMGI1akVIcFI5Q3ZIVEFzYktZTEQyRkUwallRck1tQ0d4SFN1d3haNmVMR0lzL3kiLCJ1aW4iOiIxODcxODE0NzQ5In0%3D&data=iw28-MBoXAQ6Pc8ThvaD6YOIC2xcOqodEkkc4rW6JgVNZWNxS5Ka8rqbOiJFZov5cN1L6atFKQwdpoHkdb34fw&svctype=4&tempid=h5_group_info" target="_blank">QQ Group</a>
  &nbsp;·&nbsp;
  <a href="https://t.me/ghostproxifier" target="_blank">TG Channel</a>
  &nbsp;·&nbsp;
  <a href="https://t.me/+SCVIJJFocWAxN2Y9" target="_blank">TG Group</a>
</p>

<p align="center"><img src="app_icon.ico" alt="Logo" width="64"></p>

<h1 align="center">Ghost Proxifier Pro</h1>

<p align="center">
  <a href="README.md">🇨🇳 中文</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/liliBestCoder/ghost-proxifier-pro/releases" target="_blank">Download</a>
  &nbsp;·&nbsp;
  <a href="https://ghostproxifier.com" target="_blank">Website</a>
</p>

<p align="center">
  <a href="#plugin-ecosystem"><b>Plugins</b></a>
  &nbsp;·&nbsp;
  <a href="#core-features">Core Features</a>
  &nbsp;·&nbsp;
  <a href="#supported-apps">Supported Apps</a>
  &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a>
  &nbsp;·&nbsp;
  <a href="#architecture-overview">Architecture</a>
  &nbsp;·&nbsp;
  <a href="#use-cases">Use Cases</a>
  &nbsp;·&nbsp;
  <a href="#comparison">Comparison</a>
  &nbsp;·&nbsp;
  <a href="#screenshots">Screenshots</a>
  &nbsp;·&nbsp;
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  A native Windows process-level transparent proxy with full TCP & UDP protocol support. Routes all network traffic from designated applications and their child processes through HTTP / SOCKS5 proxies — without virtual network adapters, kernel drivers, or routing table modifications.
</p>

<p align="center">
  🔧 <a href="https://github.com/liliBestCoder/ghost-proxifier" target="_blank"><b>Ghost Proxifier Open Source</b></a> — CLI-only, MIT licensed
</p>

<p align="center">
  <b>🎬 Video Tutorial: Ghost Proxifier Basic Usage</b>
</p>

<p align="center">
  <a href="https://www.bilibili.com/video/BV1TkTP61Eyb/" target="_blank">
    <img src="bilibili-cover.png" alt="Watch the Ghost Proxifier video tutorial" width="640">
  </a>
</p>

### ⚠️ Important
<blockquote>
<p><font color="#d93025"><b>About Windows security warnings:</b></font><br>The project does not yet have a Microsoft code-signing certificate. When downloading the installer through Microsoft Edge, some antivirus software may report a false positive and Windows SmartScreen may block the download or launch.</p>
<p>If Edge blocks the download, open <code>Settings → Privacy, search, and services → Security</code> and temporarily disable “Block potentially unwanted apps and downloads”. Re-enable this setting after downloading the installer.</p>
<p>If SmartScreen still blocks the installer, click <code>More info → Run anyway</code> in the blue warning dialog.</p>
<p>Only do this after confirming that the installer came from the official project Releases page and verifying its source.</p>
<p><font color="#d93025"><b>Make sure the target application and its child processes are fully closed before injection.</b></font><br>Injection may fail if an existing instance is already running in the background. Fully exit the application before dropping its shortcut or <code>.exe</code> file into the window.</p>
</blockquote>

## Plugin Ecosystem

[Plugin Developer Docs](https://ghostproxifier.com/docs-plugin-sdk.html) · [Plugin SDK](https://github.com/liliBestCoder/ghost-plugin-sdk) · [Online Plugin Store](https://store.ghostproxifier.com/v1/)

Open **Plugins** in the client sidebar to browse and one-click install official or community plugins from the **Plugin Store**, or enable **Plugin Developer Mode** under **Settings → Plugins** to import a local `.gpkg` package. Enabled plugins can be managed from the Plugins page or popped open anytime from the **collapsible bottom plugin drawer** on the main App Management workbench.

#### Featured Plugins

<table>
  <tbody><tr>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-chrome-launcher" target="_blank"><img src="icons/plugins/chrome-launcher.png?v=1.0.2" width="44" height="44" alt="Chrome Launcher" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-chrome-launcher" target="_blank">Chrome Launcher</a></b> &nbsp;<code>Free</code><br>
      <sub>Isolated user-data dirs, Target aliases &amp; upstream nodes with one-click IP isolation.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-chatgpt-launcher" target="_blank"><img src="icons/plugins/chatgpt-launcher.png" width="44" height="44" alt="ChatGPT Multi-Launcher" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-chatgpt-launcher" target="_blank">ChatGPT Multi-Launcher</a></b> &nbsp;<code>Free</code><br>
      <sub>Run multiple accounts with separate profiles and choose a proxy or direct access for each.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-flow-stats" target="_blank"><img src="icons/plugins/flow-stats.png" width="44" height="44" alt="Flow Stats" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-flow-stats" target="_blank">Flow Stats</a></b> &nbsp;<code>Free</code><br>
      <sub>SQLite traffic history with trends, hourly heatmaps, Top-10 rankings &amp; monthly quotas.</sub>
    </td>
  </tr></tbody>
  <tbody><tr>
    <td width="33%" valign="top">
      <a href="https://github.com/xieyos/ghost-plugin-port-forwarder" target="_blank"><img src="icons/plugins/port-forwarder.png" width="44" height="44" alt="Port Forwarder" /></a><br>
      <b><a href="https://github.com/xieyos/ghost-plugin-port-forwarder" target="_blank">Port Forwarder</a></b> &nbsp;<code>Free</code><br>
      <sub>Maps local ports to remote hosts with full TCP/UDP support, direct or via proxy nodes.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/snagbox" target="_blank"><img src="icons/plugins/snagbox.png" width="44" height="44" alt="Snagbox" /></a><br>
      <b><a href="https://github.com/liliBestCoder/snagbox" target="_blank">Snagbox</a></b> &nbsp;<code>Paid</code><br>
      <sub>Traffic capture &amp; structured SQLite analysis for AI Agents exposed via standard MCP.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-plugin-tunnels" target="_blank"><img src="icons/plugins/tunnels.png" width="44" height="44" alt="Tunnels" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-plugin-tunnels" target="_blank">Tunnels</a></b> &nbsp;<code>Paid</code><br>
      <sub>Manage SSH port forwarding and FRP tunnels with automatic reconnection. Includes a 7-day trial.</sub>
    </td>
  </tr></tbody>
  <tbody><tr>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-pat-all-in-one" target="_blank"><img src="icons/plugins/pat-all-in-one.png" width="44" height="44" alt="PAT All in One" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-pat-all-in-one" target="_blank">PAT All in One</a></b> &nbsp;<code>Paid</code><br>
      <sub>Manage Git and SSH credentials with per-process access and local MCP support. Free 7-day trial.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-plugin-events-viewer" target="_blank"><img src="icons/plugins/events-viewer.svg" width="44" height="44" alt="Events Viewer" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-plugin-events-viewer" target="_blank">Events Viewer</a></b> &nbsp;<code>Template</code><br>
      <sub>Streams live control-plane SSE events in an embedded panel; starter Python template.</sub>
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/liliBestCoder/ghost-plugin-showcase" target="_blank"><img src="icons/plugins/showcase.svg" width="44" height="44" alt="Plugin Showcase" /></a><br>
      <b><a href="https://github.com/liliBestCoder/ghost-plugin-showcase" target="_blank">Plugin Showcase</a></b> &nbsp;<code>Reference</code><br>
      <sub>Official reference plugin exercising every v1 capability and permission boundary.</sub>
    </td>
  </tr></tbody>
</table>

> Want to build your own plugin? Check the [Plugin Developer Docs](https://ghostproxifier.com/docs-plugin-sdk.html) and [Ghost Plugin SDK](https://github.com/liliBestCoder/ghost-plugin-sdk), then reach out in the [Official Developer QQ Group 945138408](https://qun.qq.com/universal-share/share?ac=1&authKey=jLD98s%2BuMM87y8zEcP6tBhrYEyCh2H9gnwigYoYoNLIjY4XqRWTFT0cmx0QDF4hT&busi_data=eyJncm91cENvZGUiOiI5NDUxMzg0MDgiLCJ0b2tlbiI6Ilc3Zm41TUQ1RkU1alFNOUVxMW5hckVNZmpqSFN6V25JcUtyK3duaFZWYisyblVsSEdFNzZ3RUQrTmt3enVIajgiLCJ1aW4iOiIxODcxODE0NzQ5In0%3D&data=u7S-lMspdK2PJy1DWRR7cda6y4mYYoKKmA_GaiXg1g_ArnccknlAlDz-zbdWg2H5s7nt_PrY47zqHFCZI8Ffaw&svctype=4&tempid=h5_group_info) to submit for review and store listing.

## Use Cases

- AI coding tools, such as Codex, Claude Desktop, Claude Code, Antigravity, Cursor, etc.
- Use multiple VPN or proxy clients together while routing only selected applications to reduce virtual-adapter and routing conflicts.
- Proxy command-line tools, developer tools, and game clients that ignore system proxy settings.
- Assign different proxy nodes to different applications or accounts for network-level IP isolation.

## Core Features

- **[Launchpad](#launchpad) (new in v1.3.1)** — Press `Alt+Shift+G` to find and launch a configured app or proxy terminal, or switch to a running window.
- **[AI Agent Routing Skills](#ai-agent-routing-skills)** — Start a prompt with `/upstream` or `/no-upstream` to choose how your AI Agent routes terminal commands for that turn.
- **System-Level Security Service & Zero-Plaintext Credentials (v1.3.0+)**: Watchdog runs as a Windows service that seals upstream proxy credentials at rest and sends `CONNECT` handshakes on apps' behalf; target secrets never touch disk or env vars and are injected directly into target memory.
- **Full TCP & UDP Protocol Support**: Completely captures network traffic for target processes. Transparently routes both TCP connections (HTTP, HTTPS, WebSocket, etc.) and UDP datagrams (games, voice, DNS, etc.) through HTTP / SOCKS5 proxies.
- **No Virtual Adapters, Zero Kernel Drivers**: Requires no TUN/TAP adapters, no WFP kernel drivers, and no routing table modifications. Extremely lightweight, strictly isolated to chosen processes, and completely eliminates bluescreens or global network disruptions.
- **Drag & Drop with Auto Child-Process Tracking**: Drop any shortcut or `.exe` into the window to enable proxying instantly. Automatically tracks and captures all child processes (such as multi-process browser architectures) without manual PID configuration.
- **Leak-Proof DNS, DoH & QUIC Protection**: DNS queries are resolved remotely via the proxy, with support for DNS Strict Mode. Built-in DoH blocking and automatic QUIC fallback to TCP ensure applications cannot bypass the proxy.
- **Native WinStore App Support**: Seamlessly proxies WinStore apps like ChatGPT and Claude; automatically adapts when WinStore apps auto-update to new version directories.
- **Proxy Protocols & Authentication**: Fully compatible with mainstream HTTP and SOCKS5 proxies, supporting username and password authentication for any environment.
- **Live Traffic Monitoring & Watchdog**: View real-time bandwidth and connection stats per process, with an underlying background watchdog ensuring connection stability.
- **Personalized Settings & Multi-Language**: Customize window close behavior (e.g. minimize to system tray) with native one-click switching between English and Simplified Chinese.
- **One-Click Diagnostic Pack Export**: Easily export a sanitized troubleshooting diagnostic zip from Settings for fast problem feedback and debugging.

## Supported Apps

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
    <td align="center"><img src="icons/mstsc.exe.png" width="40" alt="MSTSC (Remote Desktop)"><br><sub>MSTSC</sub></td>
    <td align="center"><img src="icons/rclone-manager.png" width="40" alt="RClone Manager"><br><sub>RClone Manager</sub></td>
    <td align="center"><img src="icons/multilogin.exe.png" width="40" alt="Multilogin"><br><sub>Multilogin</sub></td>
  </tr>
  <tr valign="top">
    <td align="center"><img src="icons/spotify.png" width="40" alt="Spotify"><br><sub>Spotify</sub></td>
    <td align="center"><img src="icons/ytdlp-interface.png" width="40" alt="ytdlp-interface"><br><sub>ytdlp-interface</sub></td>
    <td align="center"><img src="icons/hyperdown.png" width="40" alt="HyperDown"><br><sub>HyperDown</sub></td>
    <td align="center"><img src="icons/bluestacks_x.png" width="40" alt="BlueStacks X"><br><sub>BlueStacks X</sub></td>
    <td align="center"><img src="icons/cf.exe.png" width="40" alt="CF (CrossFire)"><br><sub>CF</sub></td>
    <td align="center"><img src="icons/cainxy.svg" width="40" alt="CainXY"><br><sub>CainXY</sub></td>
  </tr>
</table>

> Ghost can manage Windows apps that use Winsock. After adding an app, [verify its route](https://ghostproxifier.com/docs-quickstart-en.html#verify) by making a network request from the app itself.

## Quick Start

[Step-by-step setup and troubleshooting](https://ghostproxifier.com/docs-quickstart-en.html)

1. Download and launch Ghost Proxifier Pro from [Releases](https://github.com/liliBestCoder/ghost-proxifier-pro/releases).
2. Configure upstream HTTP / SOCKS5 proxy and DNS settings.
3. Drop the target shortcut or `.exe` file into the window and start the proxied process.

### Launchpad

Press `Alt+Shift+G` or right-click the Ghost icon in the system tray and select **Launchpad**. Type an app name and press `Enter` to launch the first match, or use the arrow keys to select another result. Press `Ctrl+K` or `/` to return to the search box.

<p align="center">
  <img src="launchpad-en.png" width="880" alt="Launchpad in Ink &amp; Gold Light with an app grid, proxy terminals and a search box" /><br>
  <sub>Launchpad in Ink &amp; Gold Light. Green dots mark running apps. Red badges show active connection counts.</sub>
</p>

Launchpad uses the upstream proxy and routing rules saved on each app card. Click a running app to bring its window to the front. In **Settings**, you can customize both shortcuts and enable **Auto-hide Launchpad after launch**.

### AI Agent Routing Skills

Launch your AI Agent through Ghost to fetch public packages through a proxy and reach internal services directly, without a permanent direct rule for `node.exe` or `python.exe`.

In the app configuration, expand **Routing List**, click **Open Skills Folder**, and follow the instructions in `INSTALL.md` for your AI Agent. After installing the skills, start your prompt with the appropriate command.

| Example prompt | Routing for this turn’s terminal commands |
| --- | --- |
| `/upstream Check the latest TypeScript version on npm` | Use the upstream proxy configured for your AI Agent |
| `/no-upstream Check access to our internal Git repository` | Connect directly over the local network. The alias `/direct` also works. |

These skills affect only the terminal commands your AI Agent runs during that turn. They leave the app’s saved routing rules unchanged.

## Architecture Overview

<p align="center">
  <img src="architecture-en.png" width="880" alt="Ghost Proxifier Pro 1.3 System Architecture" />
</p>

No TUN/TAP virtual adapter or WFP kernel driver is required. The system is organized into five isolated modules: the **Injection Engine** (Win32 / Packaged Win32 / WoW64 / Cygwin / UWP compatibility, WinStore &amp; Squirrel auto-update path tracking, process tree tracking, routing lists, and shared env/argument passing), the **Plugin Host** (lifecycle management, Low-IL permission isolation, and gated API relay/monitoring), **Plugin Apps** (sandboxed official &amp; community plugin processes), the **Watchdog Security Service** (encrypted KeyVault, delegated upstream proxy handshakes, secure secret-env injector, and logging/diagnostics), and **Target Applications** (`ghost_core.dll` user-mode MinHook transparent interception).

## Comparison

| Feature | Ghost Proxifier Pro | Proxifier | ProxyBridge | Antigravity-Proxy |
| :--- | :---: | :---: | :---: | :---: |
| TCP Proxying | ✅ Full support | ✅ Supported | ✅ Supported | ⚠️ Partial support |
| UDP Forwarding | ✅ Full support | ✅ Supported | ⚠️ Depends on system | ❌ Not supported |
| GUI and drag-and-drop | ✅ | ⚠️ Rules required | ⚠️ Rules required | ❌ |
| Automatic child-process tracking | ✅ | ⚠️ Rule matching | ⚠️ Rule matching | ❌ |
| Virtual adapter/driver required | ❌ | ⚠️ WFP driver | ⚠️ WinDivert driver | ❌ |
| Application scope | ✅ General multi-app | ✅ General multi-app | ✅ General multi-app | ⚠️ Mainly single-app |
| DNS / DoH / QUIC handling | ✅ Built in | ⚠️ Extra configuration | ⚠️ Extra configuration | ❌ |
| Encrypted credentials & zero-plaintext processes (KeyVault / Broker) | ✅ Security service + delegated auth | ❌ | ❌ | ❌ |
| Plugin ecosystem & workbench extensions | ✅ Sandboxed plugins + store | ❌ | ❌ | ❌ |

## Screenshots

### Process Management
<p align="center">
  <img src="process.png" width="880" alt="Process Management Workbench" /><br>
  <sub>Process Management Workbench (Asset card grid &amp; live status indicators)</sub>
</p>

<p align="center">
  <img src="process_menu.png" width="880" alt="Per-App Context Menu" /><br>
  <sub>Per-App Context Menu (Dedicated upstream / DNS / routing list / force stop)</sub>
</p>

<p align="center">
  <img src="card_group.png" width="880" alt="Card Group Controls" /><br>
  <sub>Card Group Batch Controls (Batch launch / stop / ungroup)</sub>
</p>

### App Configuration &amp; Routing Lists
<p align="center">
  <img src="target_config.png" width="880" alt="Configure Target App" /><br>
  <sub>Configure Target Application (Executable path &amp; launch arguments)</sub>
</p>

<p align="center">
  <img src="routing_rules.png" width="880" alt="Per-App Routing Rules" /><br>
  <sub>Per-App Routing Rules &amp; AI Agent Rule Presets</sub>
</p>

<p align="center">
  <img src="direct_routing_tester.png" width="880" alt="Routing Rule Simulator" /><br>
  <sub>Standalone Routing List Editor &amp; Live Rule Match Tester</sub>
</p>

### DNS &amp; Network Core
<p align="center">
  <img src="safe_dns.png" width="880" alt="Safe DNS" /><br>
  <sub>Leak-Proof DNS Tunnel Protection (Strict mode &amp; anti-leak policies)</sub>
</p>

<p align="center">
  <img src="upstream.png" width="880" alt="Upstream Proxy Settings" /><br>
  <sub>Upstream Node Management &amp; Automatic Health Probes</sub>
</p>

<p align="center">
  <img src="flow.png" width="880" alt="Traffic Monitoring" /><br>
  <sub>Real-Time Traffic Overview, Throughput Trends &amp; Active Connections</sub>
</p>

### Plugin Center
<p align="center">
  <img src="plugins.png" width="880" alt="Installed Plugins" /><br>
  <sub>Plugin Center (Local installed plugin management &amp; runtime status)</sub>
</p>

<p align="center">
  <img src="plugin_store.png" width="880" alt="Plugin Store" /><br>
  <sub>Official Plugin Store (Ecosystem extensions &amp; one-click install)</sub>
</p>

### Global Settings
<p align="center">
  <img src="settings.png" width="880" alt="Global Settings" /><br>
  <sub>Global Settings (Leak protection, health probes &amp; engine preferences)</sub>
</p>

## FAQ

**Is Ghost Proxifier Pro free?**

Ghost Proxifier Pro is now **completely free with all Pro features unlocked (FREE & UNLOCKED)**. $0.00 without registration or activation to enjoy unlimited drag-and-drop injection, infinite processes, SOCKS5 / UDP forwarding, and process tree tracking.

**What is the difference between Pro and the open-source version?**

The Pro version provides a GUI, process rules, traffic monitoring, automatic child-process tracking, HTTP/SOCKS5 authentication, the Watchdog Windows security service (encrypted KeyVault & delegated proxy handshakes), a sandboxed plugin ecosystem, and MSI / signed portable builds. The open-source version is CLI-only.

**What is the GhostProxifier Security Service (Watchdog) and how does it protect my credentials?**

Introduced in v1.3.0, the GhostProxifier Security Service (`NT SERVICE\GhostProxifier`) runs strictly locally over authenticated Named Pipes and loopback sockets — never uploading any data — and enforces two security guarantees:

1. **Zero-Leak Target Secret Injection**: Target secrets are never stored in plaintext or passed through OS environment variables. Instead, the injector delivers them directly into the designated target process memory — other programs **cannot read them from disk, cannot read them from environment variables, cannot capture them from stdout, and cannot inspect them in `cmdline` arguments** (and they are automatically stripped from spawned child processes).
2. **Centralized Upstream Credentials & Delegated Handshakes**: All upstream proxy passwords are sealed inside Watchdog's Service-SID-locked KeyVault at rest, so no other process on the machine can access the master key or decrypt them. Target processes never receive proxy credentials — Watchdog decrypts them internally, sends the `CONNECT` / proxy authentication handshake on the app's behalf, and hands off the established socket.

**Getting "Unsupported Win11/Win10" or unable to open/run the installer?**

This is **not an OS compatibility issue**, but occurs when browser or security tools block the unsigned `.msi` download, leaving an incomplete placeholder file on your disk (causing launch failures or corruption errors).

Please directly follow the steps in the **【⚠️ Usage Notes】** section above: unblock the download per the instructions, and click **"More info → Run anyway"** on the SmartScreen dialog. Ensure the downloaded `.msi` file size is around **3 MB – 5 MB**. Ghost Proxifier Pro natively supports **Windows 10 / Windows 11 (64-bit)** systems.

**After installation, launching an app reports `ghost_launcher_x86.exe` / `ghost_launcher_x64.exe` / `ghost_launcher_uwp.exe` not found, or `CreateProcessW` / `createprocess error 2`?**

This usually means your antivirus software or Windows Defender falsely quarantined part of Ghost Proxifier's files. To fix it, add **Ghost Proxifier's installation directory** to your antivirus whitelist/exclusions, then run the `.msi` installer again and click **Repair** to restore the missing files. Once repaired, the app will work normally.

**What if I cannot add or edit nodes on the Upstream Nodes page?**

This is usually caused by corrupted files in the software installation directory. Simply run the downloaded `.msi` installer again and select **Repair** to restore the installation.

**Getting `create process error 5` when launching ChatGPT / Claude WinStore apps?**

`create process error 5` is usually caused by Windows user permission constraints. Simply right-click the **Ghost Proxifier Pro shortcut** and select **"Run as Administrator"** to resolve it.

**How can I report an issue?**

You can click **[Export Diagnostic Pack]** in the Settings page to generate a redacted diagnostic zip file, then send it via [GitHub Issues](https://github.com/liliBestCoder/ghost-proxifier-pro/issues) or community channels.

## Community

If your enterprise requires centralized management features for overseas operations, cross-border e-commerce, game proxying, development, or compliance auditing—such as global configuration distribution, access auditing and monitoring, dynamic access blocking, or custom driver and protocol integration—feel free to contact us to discuss cooperation.

- [QQ Group 945138408](https://qun.qq.com/universal-share/share?ac=1&authKey=jLD98s%2BuMM87y8zEcP6tBhrYEyCh2H9gnwigYoYoNLIjY4XqRWTFT0cmx0QDF4hT&busi_data=eyJncm91cENvZGUiOiI5NDUxMzg0MDgiLCJ0b2tlbiI6Ilc3Zm41TUQ1RkU1alFNOUVxMW5hckVNZmpqSFN6V25JcUtyK3duaFZWYisyblVsSEdFNzZ3RUQrTmt3enVIajgiLCJ1aW4iOiIxODcxODE0NzQ5In0%3D&data=u7S-lMspdK2PJy1DWRR7cda6y4mYYoKKmA_GaiXg1g_ArnccknlAlDz-zbdWg2H5s7nt_PrY47zqHFCZI8Ffaw&svctype=4&tempid=h5_group_info)
- [Telegram Channel @ghostproxifier](https://t.me/ghostproxifier)
- [Telegram Group](https://t.me/+SCVIJJFocWAxN2Y9)

## Support the Project

If Ghost Proxifier is useful to you, you can support the project via WeChat or PayPal. Your support helps fund ongoing development, maintenance, and operation of the software:

<table><tr>
  <td align="center"><img src="weixin-pay.jpg" alt="WeChat donation QR code" width="240" height="240" style="object-fit: contain;"></td>
  <td align="center"><img src="palpay-pay.jpg" alt="PayPal donation QR code" width="240" height="240" style="object-fit: contain;"></td>
</tr></table>
