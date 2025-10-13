const fs = require('fs');
const path = require('path');

const files = [
  'pages/Login.jsx',
  'pages/Signup.jsx',
  'pages/Home.jsx',
  'pages/user/UserDashboard.jsx',
  'pages/owner/OwnerDashboard.jsx',
  'components/Navbar.jsx',
  'components/Modal.jsx',
  'components/RatingStars.jsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Remove framer-motion imports
    content = content.replace(/import\s+\{[^}]*\}\s+from\s+['"]framer-motion['"];?\r?\n/g, '');
    
    // Replace motion.* tags with regular HTML tags
    content = content.replace(/<motion\.(\w+)/g, '<$1');
    content = content.replace(/<\/motion\.(\w+)>/g, '</$1>');
    
    // Remove animation props - multiline support
    content = content.replace(/\s+initial=\{[^}]*\}/g, '');
    content = content.replace(/\s+animate=\{[^}]*\}/g, '');
    content = content.replace(/\s+transition=\{[^}]*\}/g, '');
    content = content.replace(/\s+whileHover=\{[^}]*\}/g, '');
    content = content.replace(/\s+whileTap=\{[^}]*\}/g, '');
    content = content.replace(/\s+exit=\{[^}]*\}/g, '');
    content = content.replace(/\s+variants=\{[^}]*\}/g, '');
    
    // Handle multiline animation props
    content = content.replace(/\s+initial=\{\{[^}]*\}\}/gs, '');
    content = content.replace(/\s+animate=\{\{[^}]*\}\}/gs, '');
    content = content.replace(/\s+transition=\{\{[^}]*\}\}/gs, '');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Cleaned: ${file}`);
  } catch (error) {
    console.error(`✗ Error processing ${file}:`, error.message);
  }
});

console.log('\n✅ All files processed!');
