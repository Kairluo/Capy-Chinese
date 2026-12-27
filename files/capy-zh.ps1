param(
    [ValidateSet('install', 'uninstall')]
    [string]$Mode = 'install',
    [string]$CapyRoot = ''
)

$ErrorActionPreference = 'Stop'
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$JsName = 'capy-zh-cn.js'
$Tag = '<script src="/capy-zh-cn.js" data-capy-zh="1"></script>'
$TagPattern = '<script src="/capy-zh-cn\.js" data-capy-zh="1"></script>'
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false

function Write-Ok($msg)   { Write-Host "[完成] $msg" -ForegroundColor Green }
function Write-Info($msg) { Write-Host "[信息] $msg" -ForegroundColor Cyan }
function Write-Err($msg)  { Write-Host "[错误] $msg" -ForegroundColor Red }

# ---------- 1. 找到 Capy 安装目录 ----------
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

if ($CapyRoot) { $Root = $CapyRoot } else { $Root = Find-CapyRoot }
if (-not $Root -or -not (Test-Path (Join-Path $Root 'resources\renderer\_shell.html'))) {
    Write-Err '没有找到 Capy 的安装目录（应包含 resources\renderer\_shell.html）。'
    exit 1
}
$Exe      = Join-Path $Root 'Capy.exe'
$Renderer = Join-Path $Root 'resources\renderer'
$Shell    = Join-Path $Renderer '_shell.html'
$Backup   = Join-Path $Renderer '_shell.html.zh-bak'
$JsDst    = Join-Path $Renderer $JsName
Write-Info "Capy 安装目录：$Root"

# ---------- 2. 关闭正在运行的 Capy ----------
$wasRunning = $false
$rootFull = [System.IO.Path]::GetFullPath($Root).TrimEnd('\') + '\'
function Get-CapyProcs {
    Get-Process -Name 'Capy' -ErrorAction SilentlyContinue |
        Where-Object { $_.Path -and $_.Path.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase) }
}
$procs = Get-CapyProcs
if ($procs) {
    $wasRunning = $true
    Write-Host ''
    Write-Host 'Capy 正在运行，需要先关闭它才能继续（云端会话不受影响）。' -ForegroundColor Yellow
    $ans = Read-Host '是否现在关闭 Capy？(Y/N)'
    if ($ans -notmatch '^[Yy]') {
        Write-Info '已取消，未做任何修改。'
        exit 0
    }
    $procs | Stop-Process -Force -ErrorAction SilentlyContinue
    for ($i = 0; $i -lt 20 -and (Get-CapyProcs); $i++) {
        Start-Sleep -Milliseconds 500
    }
    Write-Ok '已关闭 Capy'
}

$html = [System.IO.File]::ReadAllText($Shell, $Utf8NoBom)

try {
    if ($Mode -eq 'install') {
        # ---------- 安装 ----------
        $JsSrc = Join-Path $Here $JsName
        if (-not (Test-Path $JsSrc)) { throw "缺少汉化文件：$JsSrc" }
        Copy-Item -LiteralPath $JsSrc -Destination $JsDst -Force
        Write-Ok "已复制 $JsName"

        if ($html -match $TagPattern) {
            Write-Info '界面入口已注入过，只更新了汉化文件。'
        } else {
            [System.IO.File]::WriteAllText($Backup, $html, $Utf8NoBom)
            $anchor = '<meta charSet="utf-8"/>'
            $idx = $html.IndexOf($anchor)
            if ($idx -ge 0) {
                $pos = $idx + $anchor.Length
            } else {
                $h = $html.IndexOf('<head>')
                if ($h -lt 0) { throw '_shell.html 结构与预期不符（找不到 <head>），Capy 可能已大幅更新。' }
                $pos = $h + '<head>'.Length
            }
            $html = $html.Insert($pos, $Tag)
            [System.IO.File]::WriteAllText($Shell, $html, $Utf8NoBom)
            Write-Ok '已在界面入口注入汉化脚本（原文件备份为 _shell.html.zh-bak）'
        }
        Write-Host ''
        Write-Ok '汉化完成！'
        Write-Info '提示：Capy 自动更新后汉化可能失效，重新运行“一键汉化”即可。'
    } else {
        # ---------- 卸载 ----------
        $changed = $false
        if ($html -match $TagPattern) {
            $html = [regex]::Replace($html, $TagPattern, '')
            [System.IO.File]::WriteAllText($Shell, $html, $Utf8NoBom)
            $changed = $true
            Write-Ok '已从界面入口移除汉化脚本'
        }
        if (Test-Path $JsDst)  { Remove-Item -LiteralPath $JsDst -Force;  $changed = $true; Write-Ok "已删除 $JsName" }
        if (Test-Path $Backup) { Remove-Item -LiteralPath $Backup -Force }
        Write-Host ''
        if ($changed) { Write-Ok '已取消汉化，Capy 恢复为英文原版。' }
        else { Write-Info '当前没有安装汉化，无需取消。' }
    }
} catch {
    Write-Err $_.Exception.Message
    if ($_.Exception -is [System.UnauthorizedAccessException]) {
        Write-Err '没有写入权限，请右键 bat 选择“以管理员身份运行”。'
    }
    exit 1
}

# ---------- 3. 重新启动 Capy ----------
if ($wasRunning -and (Test-Path $Exe)) {
    Write-Info '正在重新启动 Capy...'
    Start-Process -FilePath $Exe
}
exit 0
