#!/usr/bin/env node

/**
 * Validates all JSON files in the content-api directory
 * Run this before committing to ensure valid JSON
 */

const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, '..');
const jsonFiles = [
  'navigation.json',
  'about.json',
  'projects.json',
  'blogs.json'
];

let hasErrors = false;

console.log('🔍 Validating JSON files...\n');

jsonFiles.forEach(file => {
  const filePath = path.join(contentDir, file);
  
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    JSON.parse(content);
    console.log(`✅ ${file} - Valid`);
  } catch (error) {
    console.error(`❌ ${file} - Invalid JSON`);
    console.error(`   Error: ${error.message}\n`);
    hasErrors = true;
  }
});

console.log('\n' + '='.repeat(50));

if (hasErrors) {
  console.log('❌ Validation failed! Please fix the errors above.');
  process.exit(1);
} else {
  console.log('✅ All JSON files are valid!');
  process.exit(0);
}

