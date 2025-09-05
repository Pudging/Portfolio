#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const packagePath = path.join(__dirname, 'package.json');
const package = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

// Define the correct versions
const correctVersions = {
  'react-scripts': '4.0.3',
  'react': '18.2.0',
  'react-dom': '18.2.0',
  'react-icons': '4.11.0',
  'react-intersection-observer': '9.5.2'
};

let changed = false;

// Check and fix versions
Object.entries(correctVersions).forEach(([pkg, version]) => {
  if (package.dependencies[pkg] && package.dependencies[pkg] !== version) {
    console.log(`⚠️  Fixing ${pkg} version from ${package.dependencies[pkg]} to ${version}`);
    package.dependencies[pkg] = version;
    changed = true;
  }
  if (package.devDependencies[pkg] && package.devDependencies[pkg] !== version) {
    console.log(`⚠️  Fixing ${pkg} version from ${package.devDependencies[pkg]} to ${version}`);
    package.devDependencies[pkg] = version;
    changed = true;
  }
});

// Ensure react-scripts is in devDependencies
if (!package.devDependencies['react-scripts']) {
  console.log('⚠️  Moving react-scripts to devDependencies');
  if (package.dependencies['react-scripts']) {
    package.devDependencies['react-scripts'] = package.dependencies['react-scripts'];
    delete package.dependencies['react-scripts'];
  } else {
    package.devDependencies['react-scripts'] = '4.0.3';
  }
  changed = true;
}

if (changed) {
  fs.writeFileSync(packagePath, JSON.stringify(package, null, 2) + '\n');
  console.log('✅ Package versions fixed!');
} else {
  console.log('✅ All package versions are correct!');
}
