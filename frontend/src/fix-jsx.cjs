const fs = require('fs');
const path = require('path');

const files = [
  'components/Navbar.jsx',
  'components/Modal.jsx',
  'pages/Home.jsx',
  'pages/Login.jsx',
  'pages/Signup.jsx',
  'pages/owner/OwnerDashboard.jsx',
  'pages/admin/AdminDashboard.jsx',
  'pages/user/UserDashboard.jsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Remove motion-specific props (initial, animate, whileInView, viewport, whileHover, whileTap, variants, transition)
    content = content.replace(/\s+initial="[^"]*"/g, '');
    content = content.replace(/\s+initial=\{[^}]+\}/g, '');
    content = content.replace(/\s+animate="[^"]*"/g, '');
    content = content.replace(/\s+animate=\{[^}]+\}/g, '');
    content = content.replace(/\s+whileInView=\{\{[^}]+\}\}/g, '');
    content = content.replace(/\s+whileInView=\{\{[^}]+\}/g, '');
    content = content.replace(/\s+viewport=\{\{[^}]+\}\}/g, '');
    content = content.replace(/\s+viewport=\{\{[^}]+\}/g, '');
    content = content.replace(/\s+whileHover=\{[^}]+\}/g, '');
    content = content.replace(/\s+whileTap=\{[^}]+\}/g, '');
    content = content.replace(/\s+variants=\{[^}]+\}/g, '');
    content = content.replace(/\s+transition=\{\{[^}]+\}\}/g, '');
    content = content.replace(/\s+transition=\{\{[^}]+\}/g, '');
    
    // Fix unclosed style attributes with backticks
    content = content.replace(/style=\{\{\s*textShadow:\s*`([^`]+)`\s*$/gm, 'style={{ textShadow: `$1` }}');
    content = content.replace(/style=\{\{\s*backgroundSize:\s*'([^']+)'\s*$/gm, "style={{ backgroundSize: '$1' }}");
    content = content.replace(/style=\{\{\s*textShadow:\s*'([^']+)'\s*$/gm, "style={{ textShadow: '$1' }}");
    
    // Remove trailing } from attributes
    content = content.replace(/className="([^"]+)"\}/g, 'className="$1"');
    content = content.replace(/style=\{\{([^}]+)\}\}\}/g, 'style={{$1}}');
    content = content.replace(/key=\{([^}]+)\}`/g, 'key={$1}');
    content = content.replace(/<div\}/g, '<div');
    content = content.replace(/<footer\}/g, '<footer');
    content = content.replace(/<span\}/g, '<span');
    content = content.replace(/<p\}/g, '<p');
    content = content.replace(/<h1\}/g, '<h1');
    content = content.replace(/<h2\}/g, '<h2');
    content = content.replace(/<h3\}/g, '<h3');
    content = content.replace(/<Link\}/g, '<Link');
    content = content.replace(/<button\}/g, '<button');
    content = content.replace(/<form\}/g, '<form');
    content = content.replace(/<input\}/g, '<input');
    content = content.replace(/<textarea\}/g, '<textarea');
    content = content.replace(/<select\}/g, '<select');
    content = content.replace(/<label\}/g, '<label');
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Fixed: ${file}`);
  } catch (error) {
    console.error(`✗ Error processing ${file}:`, error.message);
  }
});

console.log('\n✅ All files fixed!');
