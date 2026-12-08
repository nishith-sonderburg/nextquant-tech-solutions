$ErrorActionPreference = 'Stop'
$python = (& py -3 -c "import sys; print(sys.executable)").Trim()
$script = Join-Path $PSScriptRoot 'desk.py'
$action = New-ScheduledTaskAction -Execute $python -Argument ('"{0}" --brief' -f $script)
$trigger = New-ScheduledTaskTrigger -Daily -At 9am
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Register-ScheduledTask -TaskName 'NexaQuant JARVIS Morning Brief' -Action $action -Trigger $trigger -Settings $settings -Description 'Build a private brief from the local NexaQuant opportunity tracker.' -Force
