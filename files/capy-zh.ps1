param(
    [ValidateSet('install', 'uninstall', 'guard')]
    [string]$Mode = 'install',
    [string]$CapyRoot = ''
)

# 模式说明：
#   install    一键汉化：注入汉化脚本，并安装「自动守护」（开机自启，Capy 更新后自动重新汉化）
#   uninstall  取消汉化：停止并删除守护，移除注入，恢复英文原版
#   guard      守护进程本身（由开机自启项在后台隐藏运行，不需要手动调用）

$ErrorActionPreference = 'Stop'
$Here       = Split-Path -Parent $MyInvocation.MyCommand.Path
$JsName     = 'capy-zh-cn.js'
$Tag        = '<script src="/capy-zh-cn.js" data-capy-zh="1"></script>'
$TagPattern = '<script src="/capy-zh-cn\.js" data-capy-zh="1"></script>'
$Utf8NoBom  = New-Object System.Text.UTF8Encoding $false

# 补丁的常驻目录：不在 Capy 安装目录里，Capy 更新不会删掉它
$HomeDir   = Join-Path $env:LOCALAPPDATA 'capy-zh-cn'
$LnkPath   = Join-Path ([Environment]::GetFolderPath('Startup')) 'capy-zh-guard.lnk'
$PsExe     = Join-Path $env:WINDIR 'System32\WindowsPowerShell\v1.0\powershell.exe'
$GuardLog  = Join-Path $HomeDir 'guard.log'

function Write-Ok($msg)   { Write-Host "[完成] $msg" -ForegroundColor Green }
function Write-Info($msg) { Write-Host "[信息] $msg" -ForegroundColor Cyan }
function Write-Err($msg)  { Write-Host "[错误] $msg" -ForegroundColor Red }

# ================= 公共函数 =================

function Find-CapyRoot {
    $list = @()
    $p = Get-Process -Name 'Capy' -ErrorAction SilentlyContinue | Where-Object { $_.Path } | Select-Object -First 1
    if ($p) { $list += (Split-Path -Parent $p.Path) }
    $list += Join-Path $env:LOCALAPPDATA 'Programs\Capy'
    if ($env:ProgramFiles) { $list += Join-Path $env:ProgramFiles 'Capy' }
    if (${env:ProgramFiles(x86)}) { $list += Join-Path ${env:ProgramFiles(x86)} 'Capy' }
    foreach ($d in $list) {
        if (Test-Path (Join-Path $d 'resources\renderer\_shell.html')) { return $d }
    }
    return $null
}

function Get-CapyProcs($root) {
    $full = [System.IO.Path]::GetFullPath($root).TrimEnd('\') + '\'
    Get-Process -Name 'Capy' -ErrorAction SilentlyContinue |
        Where-Object { $_.Path -and $_.Path.StartsWith($full, [System.StringComparison]::OrdinalIgnoreCase) }
}

function Stop-Capy($root) {
    Get-CapyProcs $root | Stop-Process -Force -ErrorAction SilentlyContinue
    for ($i = 0; $i -lt 20 -and (Get-CapyProcs $root); $i++) { Start-Sleep -Milliseconds 500 }
}

function Test-SameFile($a, $b) {
    if (-not (Test-Path -LiteralPath $a) -or -not (Test-Path -LiteralPath $b)) { return $false }
    if ((Get-Item -LiteralPath $a).Length -ne (Get-Item -LiteralPath $b).Length) { return $false }
    return (Get-FileHash -LiteralPath $a).Hash -eq (Get-FileHash -LiteralPath $b).Hash
}

# 注入汉化：复制脚本 + 在 _shell.html 里插入引用。返回值：'patched' 有改动 / 'ok' 本来就是好的
function Invoke-Patch($root, $jsSrc) {
    $renderer = Join-Path $root 'resources\renderer'
    $shell    = Join-Path $renderer '_shell.html'
    $jsDst    = Join-Path $renderer $JsName
    $changed  = $false

    if (-not (Test-SameFile $jsSrc $jsDst)) {
        Copy-Item -LiteralPath $jsSrc -Destination $jsDst -Force
        $changed = $true
    }

    $html = [System.IO.File]::ReadAllText($shell, $Utf8NoBom)
    if ($html -notmatch $TagPattern) {
        [System.IO.File]::WriteAllText((Join-Path $renderer '_shell.html.zh-bak'), $html, $Utf8NoBom)
        $anchor = '<meta charSet="utf-8"/>'
        $idx = $html.IndexOf($anchor)
        if ($idx -ge 0) {
            $pos = $idx + $anchor.Length
        } else {
            $h = $html.IndexOf('<head>')
            if ($h -lt 0) { throw '_shell.html 结构与预期不符（找不到 <head>），Capy 可能已大幅更新。' }
            $pos = $h + '<head>'.Length
        }
        [System.IO.File]::WriteAllText($shell, $html.Insert($pos, $Tag), $Utf8NoBom)
        $changed = $true
    }
    if ($changed) { return 'patched' } else { return 'ok' }
}

# 移除注入。返回是否有改动
function Invoke-Unpatch($root) {
    $renderer = Join-Path $root 'resources\renderer'
    $shell    = Join-Path $renderer '_shell.html'
    $changed  = $false
    if (Test-Path -LiteralPath $shell) {
        $html = [System.IO.File]::ReadAllText($shell, $Utf8NoBom)
        if ($html -match $TagPattern) {
            [System.IO.File]::WriteAllText($shell, [regex]::Replace($html, $TagPattern, ''), $Utf8NoBom)
            $changed = $true
        }
    }
    foreach ($f in @((Join-Path $renderer $JsName), (Join-Path $renderer '_shell.html.zh-bak'))) {
        if (Test-Path -LiteralPath $f) { Remove-Item -LiteralPath $f -Force; $changed = $true }
    }
    return $changed
}

function Get-GuardProcs {
    Get-CimInstance Win32_Process -Filter "Name='powershell.exe' OR Name='pwsh.exe'" -ErrorAction SilentlyContinue |
        Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -and $_.CommandLine -like '*capy-zh.ps1*' -and $_.CommandLine -like '*-Mode guard*' }
}

function Stop-Guard {
    Get-GuardProcs | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
}

function Get-GuardArgs {
    $a = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$(Join-Path $HomeDir 'capy-zh.ps1')`" -Mode guard"
    if ($CapyRoot) { $a += " -CapyRoot `"$CapyRoot`"" }
    return $a
}

# ================= 守护模式 =================

function Write-GuardLog($msg) {
    try {
        if ((Test-Path -LiteralPath $GuardLog) -and (Get-Item -LiteralPath $GuardLog).Length -gt 200KB) {
            Remove-Item -LiteralPath $GuardLog -Force
        }
        Add-Content -LiteralPath $GuardLog -Value ("{0:yyyy-MM-dd HH:mm:ss}  {1}" -f (Get-Date), $msg) -Encoding UTF8
    } catch { }
}

function Start-GuardLoop {
    # 同一时间只允许一个守护进程
    $created = $false
    $mutex = New-Object System.Threading.Mutex($true, 'Local\capy-zh-cn-guard', [ref]$created)
    if (-not $created) { exit 0 }

    $jsSrc = Join-Path $Here $JsName
    Write-GuardLog "守护已启动（PID $PID）"
    $root = $null
    $missingSince = $null
    $lastSig = ''

    while ($true) {
        try {
            # 已经找到的安装目录一直盯着它：更新过程中入口文件会短暂消失，不能因此丢掉目标；
            # 连续消失 60 秒以上（卸载或换了位置）才重新查找
            if ($root -and -not $CapyRoot) {
                if (Test-Path -LiteralPath (Join-Path $root 'resources\renderer\_shell.html')) { $missingSince = $null }
                elseif (-not $missingSince) { $missingSince = Get-Date }
                elseif (((Get-Date) - $missingSince).TotalSeconds -gt 60) { $root = $null; $missingSince = $null }
            }
            if (-not $root) {
                if ($CapyRoot) { $root = $CapyRoot } else { $root = Find-CapyRoot }
                if (-not $root) { Start-Sleep -Seconds 5; continue }
            }
            if ($root -and (Test-Path -LiteralPath $jsSrc)) {
                $shell = Join-Path $root 'resources\renderer\_shell.html'
                $jsDst = Join-Path $root "resources\renderer\$JsName"
                $sig = 'missing'
                if (Test-Path -LiteralPath $shell) {
                    $fi = Get-Item -LiteralPath $shell
                    $sig = '{0}|{1}|{2}' -f $fi.LastWriteTimeUtc.Ticks, $fi.Length, (Test-Path -LiteralPath $jsDst)
                }
                if ($sig -ne 'missing' -and $sig -ne $lastSig) {
                    # 文件有变化（通常是 Capy 刚更新）：稍等安装程序写完，再检查/补丁
                    Start-Sleep -Milliseconds 300
                    $result = Invoke-Patch $root $jsSrc
                    if ($result -eq 'patched') {
                        $patchedAt = Get-Date
                        Write-GuardLog "检测到 Capy 文件变化，已重新汉化：$root"
                        # 如果 Capy 在补丁之前就已经启动（启动时才读取界面入口），而且是刚启动的（更新后自动重启），
                        # 就帮它重启一次让汉化生效；运行很久的 Capy 不去打扰
                        $procs = @(Get-CapyProcs $root)
                        if ($procs.Count -gt 0) {
                            $started = ($procs | Sort-Object StartTime | Select-Object -First 1).StartTime
                            if ($started -lt $patchedAt -and ($patchedAt - $started).TotalSeconds -lt 120) {
                                Write-GuardLog 'Capy 在补丁前刚刚启动，自动重启一次使汉化生效'
                                Stop-Capy $root
                                Start-Process -FilePath (Join-Path $root 'Capy.exe')
                            }
                        }
                    }
                    $fi = Get-Item -LiteralPath $shell
                    $lastSig = '{0}|{1}|{2}' -f $fi.LastWriteTimeUtc.Ticks, $fi.Length, (Test-Path -LiteralPath $jsDst)
                }
            }
        } catch {
            Write-GuardLog ("出错：" + $_.Exception.Message)
            $lastSig = ''
            Start-Sleep -Seconds 2
        }
        Start-Sleep -Milliseconds 500
    }
}

if ($Mode -eq 'guard') {
    Start-GuardLoop
    exit 0
}

# ================= 安装 / 卸载 =================

if ($CapyRoot) { $Root = $CapyRoot } else { $Root = Find-CapyRoot }
if (-not $Root -or -not (Test-Path (Join-Path $Root 'resources\renderer\_shell.html'))) {
    Write-Err '没有找到 Capy 的安装目录（应包含 resources\renderer\_shell.html）。'
    exit 1
}
$Exe = Join-Path $Root 'Capy.exe'
Write-Info "Capy 安装目录：$Root"

# 先停掉守护，避免卸载时它又把汉化补回去、或安装时用旧脚本运行
Stop-Guard

$wasRunning = $false
if (Get-CapyProcs $Root) {
    $wasRunning = $true
    Write-Host ''
    Write-Host 'Capy 正在运行，需要先关闭它才能继续（云端会话不受影响）。' -ForegroundColor Yellow
    $ans = Read-Host '是否现在关闭 Capy？(Y/N)'
    if ($ans -notmatch '^[Yy]') {
        # 什么都不改：如果之前装过守护，把刚才停掉的守护重新启动
        if (Test-Path (Join-Path $HomeDir 'capy-zh.ps1')) {
            Start-Process -FilePath $PsExe -ArgumentList (Get-GuardArgs) -WindowStyle Hidden
        }
        Write-Info '已取消，未做任何修改。'
        exit 0
    }
    Stop-Capy $Root
    Write-Ok '已关闭 Capy'
}

try {
    if ($Mode -eq 'install') {
        # 1. 把补丁复制到常驻目录
        $JsSrc = Join-Path $Here $JsName
        if (-not (Test-Path $JsSrc)) { throw "缺少汉化文件：$JsSrc" }
        New-Item -ItemType Directory -Path $HomeDir -Force | Out-Null
        if ([System.IO.Path]::GetFullPath($Here).TrimEnd('\') -ne [System.IO.Path]::GetFullPath($HomeDir).TrimEnd('\')) {
            Copy-Item -LiteralPath $JsSrc -Destination (Join-Path $HomeDir $JsName) -Force
            Copy-Item -LiteralPath $MyInvocation.MyCommand.Path -Destination (Join-Path $HomeDir 'capy-zh.ps1') -Force
        }

        # 2. 注入汉化
        $r = Invoke-Patch $Root (Join-Path $HomeDir $JsName)
        if ($r -eq 'patched') { Write-Ok '已注入汉化脚本（原入口文件备份为 _shell.html.zh-bak）' }
        else { Write-Info '汉化脚本已是最新，无需改动。' }

        # 3. 安装自动守护：开机自启 + 立即启动
        $ws = New-Object -ComObject WScript.Shell
        $lnk = $ws.CreateShortcut($LnkPath)
        $lnk.TargetPath = $PsExe
        $lnk.Arguments = Get-GuardArgs
        $lnk.WorkingDirectory = $HomeDir
        $lnk.WindowStyle = 7
        $lnk.Description = 'Capy 汉化自动守护：Capy 更新后自动重新汉化'
        $lnk.Save()
        Start-Process -FilePath $PsExe -ArgumentList (Get-GuardArgs) -WindowStyle Hidden
        Write-Ok '已开启自动守护：Capy 更新后会自动重新汉化，无需再手动运行'

        Write-Host ''
        Write-Ok '汉化完成！'
    } else {
        $changed = Invoke-Unpatch $Root
        if (Test-Path -LiteralPath $LnkPath) { Remove-Item -LiteralPath $LnkPath -Force; $changed = $true }
        if (Test-Path -LiteralPath $HomeDir) { Remove-Item -LiteralPath $HomeDir -Recurse -Force; $changed = $true }
        Write-Host ''
        if ($changed) {
            Write-Ok '已停止自动守护并移除汉化'
            Write-Ok '已取消汉化，Capy 恢复为英文原版。'
        } else {
            Write-Info '当前没有安装汉化，无需取消。'
        }
    }
} catch {
    Write-Err $_.Exception.Message
    if ($_.Exception -is [System.UnauthorizedAccessException]) {
        Write-Err '没有写入权限，请右键 bat 选择“以管理员身份运行”。'
    }
    exit 1
}

if ($wasRunning -and (Test-Path $Exe)) {
    Write-Info '正在重新启动 Capy...'
    Start-Process -FilePath $Exe
}
exit 0
