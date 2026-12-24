# 打包应用 / App Execution Alias / uiAccess 目标被钩子拦截的问题（以 ChatGPT 的 Skydive 为例）

> 适用版本：Ghost Proxifier Pro 1.3.0（portable，`ghost_core_x64.dll` SHA-256 `751e82cb…dd42d`）
> 涉及组件：`packaged_win32_blacklist.json`、`ghost_core_x64.dll` 的 `ShellExecuteExW` / `CreateProcessW` 钩子、`ghost_launcher_uwp.exe`

## 症状

ChatGPT 多开器（`com.ghostproxifier.chatgpt-launcher`）创建的实例，`--user-data-dir` / `CODEX_HOME` 指向独立目录时，ChatGPT 自带的 **Skydive** 组件：

- 启动失败，或启动后提示 `Couldn't load saved tasks`，语音操控不可用；
- 多开器界面偶尔表现为「启动第 N 个实例时把别的实例带起来」——实际是 Skydive 启动链路被拦截后的 AppModel 兜底激活。

相关日志（`%LOCALAPPDATA%\GhostProxifier\logs\ghost.log`）：

```
[Launch] Packaged Win32 needing package activation detected ... Routing to ghost_launcher_uwp...
[uwp] ActivateApplication for AUMID: !App -> HRESULT: 0x80070490
[Child] CreateProcessW REFUSED err=740 image=C:\Users\<user>\AppData\Local\Microsoft\WindowsApps\OpenAI.Codex_2p2nqsd0c76g0\openai-skydive-taskbar.exe
```

AppModel-Runtime/Admin 事件 201 会出现 `OpenAI.Codex_<pkg>!Skydive` 创建进程（ImageName=Skydive.exe）。

## 背景：Skydive 是怎么被启动的

- `OpenAI.Codex` 是 MSIX 打包应用；`app/resources/skydive/Skydive.exe` 的清单是
  `<requestedExecutionLevel level="asInvoker" uiAccess="true"/>`。
- `uiAccess="true"` 的进程**只能由 Shell/AppModel 通过 App Execution Alias 激活**
  （`%LOCALAPPDATA%\Microsoft\WindowsApps\OpenAI.Codex_2p2nqsd0c76g0\openai-skydive-taskbar.exe`），
  普通进程直接 `CreateProcessW` 必然返回 **740 `ERROR_ELEVATION_REQUIRED`**。
- ChatGPT 的 native addon（`app/resources/native/windows-account.node` 的 `launchSkydive()`）调用
  `ShellExecuteExW(别名路径, "--desktop-pipe <pipeId>")`，并校验：
  1. 新进程镜像名 == `Skydive.exe`；
  2. 进程 token 带 UIAccess；
  3. 5 秒内 Skydive 通过命名管道 `\\.\pipe\codex-skydive-<id>` 回来握手。
  只有全部通过，Skydive 才能连上 ChatGPT 的设置管道，语音/任务才可用。

## 问题一：PLM 黑名单子串误伤别名路径

`packaged_win32_blacklist.json` 里使用过宽的 token（如 `openai.codex`），子串匹配命中
`...\Microsoft\WindowsApps\OpenAI.Codex_2p2nqsd0c76g0\openai-skydive-taskbar.exe`，
于是 Ghost 把一个 **App Execution Alias** 当作「打包 Win32 可执行文件」去做 UWP 激活，
AUMID 为空（`!App`）→ `0x80070490`。

**建议**：黑名单只放精确 token，不要用会命中 `%LOCALAPPDATA%\Microsoft\WindowsApps\` 别名路径的子串：

```json
[
  "chatgpt.exe",
  "program files\\windowsapps\\openai.codex"
]
```

或直接排除 `%LOCALAPPDATA%\Microsoft\WindowsApps\` 下的路径（别名由 AppModel 解析，不需要 PLM 提升）。

## 问题二：`ShellExecuteExW` 钩子把别名激活转交宿主，必然 740

ghost_core 注入 ChatGPT.exe 后 inline hook 了 `ShellExecuteExW`（1.3.0：入口 RVA `0x5B2A0`，原字节 `48 89 5C 24 18`）。
Skydive 的 `ShellExecuteExW(别名, ...)` 被转发给 `ghost-proxifier.exe` 宿主用 `CreateProcessW` 执行 → 740；
宿主再尝试提权 `ghost_launcher_x64.exe` 重试 → 仍 740 → `winapps_launch_failed`。

## 问题三：`CreateProcessW` 内联钩子二次拦截（关键）

即使把 `ShellExecuteExW` 放行给真正的 Windows API，**`ShellExecuteExW` 内部还会调用 `CreateProcessW`**，
而 ghost_core 同时 inline hook 了 `KernelBase!CreateProcessW`：

```
KernelBase!CreateProcessW ──inline jmp──▶ detour thunk (RVA 0x57430) ──call──▶ 钩子处理函数 (RVA 0x55AC0)
```

钩子以 `CREATE_SUSPENDED` 创建子进程并注入 ghost_core —— 对 `uiAccess` 的别名目标直接 740，于是：

```
[Child] CreateProcessW REFUSED err=740 image=...\openai-skydive-taskbar.exe
```

Shell 兜底走 AppModel 激活 `!Skydive`，Skydive 虽然起来了，但**没有 `--desktop-pipe <id>` 参数**，
连不上 ChatGPT 的设置管道 → 语音/任务/设置全部不可用。

### 建议的正式修复（按优先级）

1. **对 App Execution Alias 放行**：在 `CreateProcessW` 钩子里，如果 `lpApplicationName` / `lpCommandLine`
   指向 `%LOCALAPPDATA%\Microsoft\WindowsApps\` 下的别名（或解析后是打包应用别名），不要做
   `CREATE_SUSPENDED` + 注入，直接调用原始 `CreateProcessW` 并返回其结果（让 AppModel 正常激活）。
2. **740 回退**：如果钩子里的 `CreateProcessW(CREATE_SUSPENDED)` 返回 `ERROR_ELEVATION_REQUIRED (740)`，
   回退为调用**不带 `CREATE_SUSPENDED` 的原始 `CreateProcessW`**，把结果返回给调用方，不要返回 `FALSE`。
3. **按目标放行名单**：给用户/插件一个「不注入」名单（按 exe 名或路径），命中时
   `ShellExecuteExW` / `CreateProcessW` 钩子都直接透传（比「直连进程」更彻底——后者只影响已注入进程的路由）。
4. **识别 uiAccess 目标**：读目标 PE 清单的 `requestedExecutionLevel` / `uiAccess`，命中即走透传。

### 为什么不能改磁盘上的 ghost_core_x64.dll

`ghost_binaries.json`（各二进制 SHA-256）由 `ghost_binaries.json.sig` 签名，宿主 / `ghost_watchdog.exe`
用 `BCryptVerifySignature` 校验。改 DLL → 哈希不符 → 宿主不再被信任：
`initial secret sync to service failed: caller_not_host` → 插件 `target.launch` 返回
`relay_target_not_synchronized` → 多开器显示「启动失败」。所以放行只能做**运行时内存补丁**。

### 参考：1.3.0 的运行时内存放行（我们验证过的临时方案）

一个常驻进程每 600 ms 枚举 `ChatGPT.exe`，找到已加载的 `ghost_core_x64.dll` 基址后打两处桩
（首字节 `E9` 视为已打；不改磁盘文件）：

| 入口 | RVA | 原字节 | 恢复点 |
|------|-----|--------|--------|
| ShellExecuteExW hook | `0x5B2A0` | `48 89 5C 24 18`（5 字节） | `0x5B2A5` |
| CreateProcessW hook handler | `0x55AC0` | `40 55 53 56 57 41 54`（7 字节） | `0x55AC7` |
| CreateProcessW detour thunk | `0x57430` | —（`call 0x55AC0`） | — |

- **ShellExecuteExW 桩**：读 `SHELLEXECUTEINFOW.lpFile`（`[rcx+0x18]`），不区分大小写含 `skydive` → `jmp rdx`
  （rdx = 原始 ShellExecuteExW 指针）；否则回放 5 字节序言再跳回 `0x5B2A5`。
- **CreateProcessW 桩**（入口约定来自 thunk `0x57430`）：
  `rcx=原始 CreateProcessW 指针, rdx=lpApplicationName, r8=lpCommandLine, r9=lpProcessAttributes,
  [rsp+0x28]=lpThreadAttributes, [rsp+0x30]=bInheritHandles, [rsp+0x38]=dwCreationFlags,
  [rsp+0x40]=lpEnvironment, [rsp+0x48]=lpCurrentDirectory, [rsp+0x50]=lpStartupInfo,
  [rsp+0x58]=lpProcessInformation, [rsp+0x70]=原始调用者返回地址`。
  命中（扫 `r8` / `rdx` 含 `skydive`）时还原原始调用布局并尾跳原始函数：

  ```asm
  mov rcx, rdx            ; lpApplicationName
  mov rdx, r8             ; lpCommandLine
  mov r8, r9              ; lpProcessAttributes
  mov r9, [rsp+0x28]      ; lpThreadAttributes
  add rsp, 0x70           ; 还原原始调用帧（thunk 先 sub rsp,0x68 再 call）
  jmp r10                 ; r10 = 入口 rcx = 原始 CreateProcessW
  ```

  未命中则回放 7 字节序言后 `jmp 0x55AC7`。

> 升级 Ghost 后 RVA 会变，需要按 `CreateProcessW` 字符串 xref → inline-hook 安装 → detour thunk → handler 的顺序重新定位；
> 打补丁前要校验原字节，不匹配时记录 `unexpected bytes` 并跳过。

## 问题四：TUN 模式与代理链的 UDP/DoH 冲突（语音场景）

v2rayN 开全局 TUN（sing-box TUN）后，Ghost 日志出现：

```
UDP relay 'v2rayN': unusable (associate_failed) -- retry in 300s
[DNS-DoH] DoH query failed for <domain>: failed to connect to doh upstream
[DNS-Proxy] GetAddrInfoW: proxy DNS failed for <domain>, REFUSED (strict mode)
```

TUN 把 xray 自己的 UDP/DoH 出站也截了 → SOCKS5 `UDP ASSOCIATE` 失败 → Ghost 的 UDP relay 不可用、DoH 失败。
Skydive 语音是 WebRTC（STUN/UDP）+ `wss://chatgpt.com/realtime/sd`，UDP 一断语音就不可用。

**建议**：在 UI/文档里提示「TUN 与进程级代理链同时开启时，UDP/DoH/WebRTC 可能不可用」；
或对代理进程 / 节点服务器地址做 TUN 排除。

## 附：多开实例的路径长度问题（插件侧，已在 ghost-chatgpt-launcher 修复）

Skydive 的任务库：`<CODEX_HOME>\skydive\tasks\com.openai.skydive.<64 位 hash>\<64 位 store id>\primary.sqlite3`。
实例目录若放在 `%APPDATA%\Codex-AccountN`，打包版 ChatGPT 会把 `%APPDATA%` 重定向到
`%LOCALAPPDATA%\Packages\OpenAI.Codex_2p2nqsd0c76g0\LocalCache\Roaming\Codex-AccountN`，整条路径 **275 字符 > MAX_PATH 260**，
而 `Skydive.exe` 清单没有 `longPathAware`、`LongPathsEnabled` 默认 0 → `primary.sqlite3` 建不出来 →
`Couldn't load saved tasks`。插件侧已改为把新实例放在 `%USERPROFILE%\Codex-AccountN`（205 字符）。

## 日志关键字速查

| 位置 | 关键字 |
|------|--------|
| `%LOCALAPPDATA%\GhostProxifier\logs\ghost.log` | `CreateProcessW REFUSED err=740`, `ActivateApplication for AUMID: !App`, `0x80070490`, `caller_not_host`, `relay_target_not_synchronized`, `UDP relay ... associate_failed`, `DoH query failed`, `REFUSED (strict mode)` |
| `Microsoft-Windows-AppModel-Runtime/Admin` 事件 201 | `OpenAI.Codex_<pkg>!App` / `!Skydive` 创建进程（PID、ImageName） |
