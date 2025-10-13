# PowerShell script to remove framer-motion from all files

$files = @(
    "pages\Login.jsx",
    "pages\Signup.jsx",
    "pages\Home.jsx",
    "pages\user\UserDashboard.jsx",
    "pages\owner\OwnerDashboard.jsx",
    "components\Navbar.jsx",
    "components\Modal.jsx",
    "components\RatingStars.jsx"
)

foreach ($file in $files) {
    $content = Get-Content $file -Raw
    
    # Remove framer-motion import
    $content = $content -replace "import \{ motion[^\}]*\} from 'framer-motion';\r?\n", ""
    
    # Replace motion.div/button/etc with regular HTML elements
    $content = $content -replace '<motion\.(\w+)', '<$1'
    $content = $content -replace '</motion\.(\w+)>', '</$1>'
    
    # Remove all animation props
    $content = $content -replace '\s+whileHover=\{[^\}]+\}', ''
    $content = $content -replace '\s+whileTap=\{[^\}]+\}', ''
    $content = $content -replace '\s+initial=\{[^\}]+\}', ''
    $content = $content -replace '\s+animate=\{[^\}]+\}', ''
    $content = $content -replace '\s+transition=\{[^\}]+\}', ''
    $content = $content -replace '\s+exit=\{[^\}]+\}', ''
    $content = $content -replace '\s+variants=\{[^\}]+\}', ''
    
    # Save cleaned content
    $content | Out-File -Encoding UTF8 -NoNewline "$file.tmp"
    Move-Item -Force "$file.tmp" $file
}

Write-Host "Cleaned framer-motion from all files!"
