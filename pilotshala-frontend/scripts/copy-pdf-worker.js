const fs = require('fs');
const path = require('path');

const sourcePath = path.join(process.cwd(), 'node_modules', 'pdfjs-dist', 'build', 'pdf.worker.min.js');
const destPath = path.join(process.cwd(), 'public', 'pdf.worker.min.js');

try {
  // Check if source file exists
  if (!fs.existsSync(sourcePath)) {
    console.log('Warning: pdfjs-dist worker file not found at:', sourcePath);
    console.log('Skipping worker file copy. Using existing public/pdf.worker.min.js if available.');
    process.exit(0);
  }

  // Ensure public directory exists
  const publicDir = path.dirname(destPath);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Copy the file
  fs.copyFileSync(sourcePath, destPath);
  console.log('✓ Successfully copied PDF worker file to public folder');
} catch (error) {
  console.error('Error copying PDF worker file:', error.message);
  // Don't fail the build if copy fails - use existing file
  process.exit(0);
}

