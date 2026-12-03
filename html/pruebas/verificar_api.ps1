# VocaSim - Pruebas O12 y O13 (Tabla 28): coherencia del contrato OpenAPI con el informe.
# Uso (Windows PowerShell 5.1 o PowerShell 7, sin instalar nada):
#   powershell -ExecutionPolicy Bypass -File html\pruebas\verificar_api.ps1
# Por defecto lee api\openapi.yaml desde la raiz del proyecto; se puede indicar otra ruta con -Contrato.
param(
    [string]$Contrato = (Join-Path $PSScriptRoot "..\..\api\openapi.yaml")
)

$ErrorActionPreference = "Stop"
$metodosHttp = @("get", "post", "put", "patch", "delete")

if (-not (Test-Path $Contrato)) {
    Write-Host "No se encontro el contrato: $Contrato" -ForegroundColor Red
    exit 1
}

# Lectura simple del YAML: rutas con 2 espacios de sangria bajo 'paths:' y metodos con 4 espacios.
$lineas = Get-Content -Path $Contrato -Encoding UTF8
$enPaths = $false
$rutaActual = $null
$operaciones = New-Object System.Collections.Generic.List[string]
$rutas = New-Object System.Collections.Generic.List[string]

foreach ($l in $lineas) {
    if ($l -match '^paths:\s*$') { $enPaths = $true; continue }
    if (-not $enPaths) { continue }
    if ($l -match '^\S') { break }                       # siguiente seccion de primer nivel (components, ...)
    if ($l -match '^  (/[^:]*):\s*$') {
        $rutaActual = $Matches[1].Trim()
        $rutas.Add($rutaActual)
        continue
    }
    if ($rutaActual -and $l -match '^    ([a-z]+):\s*$' -and $metodosHttp -contains $Matches[1]) {
        $operaciones.Add(($Matches[1].ToUpper() + " " + $rutaActual))
    }
}

# Endpoints principales de la Tabla 20 del informe: 18 filas; la de pausa incluye PUT y DELETE (19 operaciones).
$tabla20 = @(
    "POST /auth/sesiones",
    "DELETE /auth/sesiones",
    "POST /usuarios/estudiantes",
    "PATCH /usuarios/yo",
    "POST /colegios",
    "POST /cuentas-institucionales",
    "POST /consentimientos",
    "POST /asignaciones",
    "GET /carreras",
    "GET /carreras/{id}",
    "POST /carreras",
    "PUT /carreras/{id}/publicacion",
    "POST /simulaciones",
    "POST /simulaciones/{id}/decisiones",
    "PUT /simulaciones/{id}/pausa",
    "DELETE /simulaciones/{id}/pausa",
    "POST /simulaciones/{id}/finalizacion",
    "GET /resultados/{id}/reporte",
    "GET /colegios/{id}/resultados"
)

$aprobadas = 0
Write-Host ""
Write-Host "VocaSim - Verificacion del contrato OpenAPI ($Contrato)"
Write-Host "-------------------------------------------------------"

# O12: el contrato se puede leer y tiene rutas y operaciones
$o12 = ($rutas.Count -gt 0 -and $operaciones.Count -gt 0)
if ($o12) {
    $aprobadas++
    Write-Host ("O12  Aprobada  El contrato se puede leer: {0} rutas y {1} operaciones" -f $rutas.Count, $operaciones.Count) -ForegroundColor Green
} else {
    Write-Host "O12  Fallida   No se encontraron rutas ni operaciones en el contrato" -ForegroundColor Red
}

# O13: todos los endpoints de la Tabla 20 estan en el contrato
$faltan = @($tabla20 | Where-Object { $operaciones -notcontains $_ })
$presentes = $tabla20.Count - $faltan.Count
if ($faltan.Count -eq 0) {
    $aprobadas++
    Write-Host ("O13  Aprobada  Los endpoints de la Tabla 20 estan en el contrato: {0} de {1}" -f $presentes, $tabla20.Count) -ForegroundColor Green
} else {
    Write-Host ("O13  Fallida   Estan {0} de {1}. Faltan: {2}" -f $presentes, $tabla20.Count, ($faltan -join ", ")) -ForegroundColor Red
}

Write-Host "-------------------------------------------------------"
Write-Host ("Resultado: {0} de 2 pruebas aprobadas" -f $aprobadas)
if ($aprobadas -ne 2) { exit 1 }
