const fs = require('fs');
const path = require('path');

// Create public directory if it doesn't exist
if (!fs.existsSync('public')) {
  fs.mkdirSync('public', { recursive: true });
}

// Files and directories to copy
const itemsToCopy = [
  // HTML files
  'index.html',
  'problem.html',
  'solution.html',
  'architecture.html',
  'screenshots.html',
  'charter.html',
  'dashboard.html',
  'ethics.html',
  'lessons.html',
  'research.html',
  // CSS and JS files
  'styles.css',
  'script.js'
];

// Copy individual files
itemsToCopy.forEach(item => {
  if (fs.existsSync(item)) {
    fs.copyFileSync(item, path.join('public', item));
    console.log(`Copied ${item} to public/`);
  }
});

// Copy assets directory recursively
function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  entries.forEach(entry => {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

if (fs.existsSync('assets')) {
  copyDir('assets', path.join('public', 'assets'));
  console.log('Copied assets/ to public/assets/');
}

console.log('Build complete! All files copied to public/ directory.');

