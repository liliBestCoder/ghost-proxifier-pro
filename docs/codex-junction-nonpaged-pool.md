# ChatGPT / Codex 启动后 Windows 非分页池持续增长：检查旧数据目录

适用于 Windows 上的打包版 ChatGPT / Codex，尤其是曾经迁移过数据的多开实例。如果任务管理器 → 性能 → 内存中的「非分页池」持续快速增长，先保存工作，正常退出受影响的实例，再观察增长是否停止。**不必反复启动故障实例来验证。**

## 为什么两处路径一致仍需检查？

例如，数据已迁至 `%USERPROFILE%\Codex-Account3`，旧的 `%APPDATA%\Codex-Account3` 通过 NTFS 目录联接指向它。即使卡片的 `--user-data-dir` 和 `CODEX_HOME` 都填了相同的旧路径，应用仍可能通过联接访问数据。打包应用还可能访问 `LocalCache\Roaming` 下的对应目录，这个目录和普通 Roaming 目录的状态不一定相同。

新建实例的默认目录改变后，已保存的卡片不会因此自动迁移。请检查**实际启动的卡片**，不要只看另一个启动脚本或当前进程的参数。

## 只读检查

下面的 PowerShell 示例适用于旧的 `Codex-Account3` 布局。请将 `$name` 改为对应的实例目录名。如果是自定义路径，请把实际路径也加到 `$paths` 中。脚本只检查路径本身及上级目录，不读取账号文件，也不改动配置。

```powershell
$name = 'Codex-Account3'
$paths = @(
    (Join-Path $env:APPDATA $name)
    (Join-Path $env:LOCALAPPDATA "Packages\OpenAI.Codex_2p2nqsd0c76g0\LocalCache\Roaming\$name")
    (Join-Path $env:USERPROFILE $name)
)
foreach ($path in $paths) {
    $part = $path
    while ($part) {
        try {
            $item = Get-Item -LiteralPath $part -Force -ErrorAction Stop
            if ($part -eq $path -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
                $item | Select-Object FullName, Attributes, LinkType, Target
            }
        } catch {
            Write-Warning "无法检查（路径不存在或无权限）：$part"
        }
        $part = Split-Path -LiteralPath $part
    }
}
```

- `Junction` 或 `SymbolicLink` 表示路径发生了重定向。仅有 `ReparsePoint` 属性不能证明它是目录联接。某个路径不存在也不等于数据丢失。
- 只有旧目录是联接，而启动时两个字段都已直接指向真实目录时，不必为此移除旧联接。
- 如果两处目录指向不同账号，或者无法确定哪一份是当前数据，先停止操作。不要合并、覆盖或删除任一目录。

## 如何处理

1. 退出使用该目录的实例并备份数据。核实实际使用的目录，确保不会和其他实例共用。
2. 对可编辑的目标，将 `--user-data-dir` 与 `CODEX_HOME` **一起**改为同一真实目录，不要只改一处。修改前确认目标目录及其父目录都不是联接或符号链接。
3. 对插件管理且不能改启动参数的卡片，保留旧卡片和原数据。可新建独立实例重新登录，或联系维护者协助迁移。**新建实例不会自动导入原有会话。**
4. 再次启动时观察非分页池的变化趋势。停止增长不等于之前的分配立即归还。如内存压力仍高，保存工作后重启 Windows，再检查基线。

## 反馈给维护者

请提供 Windows、Ghost、插件和 ChatGPT / Codex 版本，启动入口（插件面板、宿主卡片或其他方式）、两处路径是否一致、哪些路径经过联接，以及退出前后的观察时长和非分页池增量。若已有 PoolMon 记录，可补充区分大小写的 `NtFC` **非分页**字节增量。请隐去用户名、完整路径、账号信息和节点凭据，不要上传原始配置文件。

`NtFC` 是系统范围的池标签，不是某个进程独占的计数。类似现象见 [openai/codex#65876](https://github.com/openai/codex/issues/65876)。仅凭该标签增长、某次启动经过 Ghost 或发现联接，不能断定具体泄漏组件。
