# Fruit Store SOA - Start All Services from OUTER library_soa
Write-Host "Starting Fruit Store SOA Services..." -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Green
Write-Host ""

function Start-Service {
    param(
        [string]$ServiceName,
        [int]$Port,
        [string]$Path
    )
    
    Write-Host "[Starting] $ServiceName on port $Port..." -ForegroundColor Yellow
    
    $scriptBlock = {
        param($path, $port, $svcName)
        Set-Location $path
        Write-Host "[$svcName] Starting Django server on port $port..." -ForegroundColor Cyan
        python manage.py runserver "127.0.0.1:$port"
    }
    
    Start-Process -FilePath "powershell.exe" `
        -ArgumentList "-NoExit", "-Command", "& {$($scriptBlock.ToString())} '$Path' '$Port' '$ServiceName'" `
        -WindowStyle Normal

    Start-Sleep -Seconds 2
}

# Thư mục chứa script = D:\...\fruit_store_system - Copy\library_soa
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Write-Host "library_soa directory: $scriptDir" -ForegroundColor Cyan
Write-Host ""

# CHỈ như thế này, KHÔNG có 'library_soa\' lồng vào nữa
Start-Service "User Service"      8001 "$scriptDir\user_service"
Start-Service "Product Service"   8002 "$scriptDir\product_service"
Start-Service "Inventory Service" 8003 "$scriptDir\inventory_service"
Start-Service "Order API (Monolith)" 8004 "$scriptDir"
Start-Service "API Gateway"       8000 "$scriptDir\api_gateway"

Write-Host ""
Write-Host "===================================" -ForegroundColor Green
Write-Host "All services started (separate windows)." -ForegroundColor Green
Write-Host ""
Write-Host "Direct services:" -ForegroundColor Cyan
Write-Host "- User Service:      http://127.0.0.1:8001" -ForegroundColor White
Write-Host "- Product Service:   http://127.0.0.1:8002" -ForegroundColor White
Write-Host "- Inventory Service: http://127.0.0.1:8003" -ForegroundColor White
Write-Host "- Order Service:     http://127.0.0.1:8004" -ForegroundColor White
Write-Host ""
Write-Host "Through API Gateway (port 8000):" -ForegroundColor Cyan
Write-Host "- Users API:      http://127.0.0.1:8000/api/users/..." -ForegroundColor White
Write-Host "- Products API:   http://127.0.0.1:8000/api/products/..." -ForegroundColor White
Write-Host "- Inventory API:  http://127.0.0.1:8000/api/inventory/..." -ForegroundColor White
Write-Host "- Orders API:     http://127.0.0.1:8000/api/orders/..." -ForegroundColor White
Write-Host ""
Write-Host "Fruit Store SOA is starting up. You can now test via Postman." -ForegroundColor Magenta
Write-Host ""
