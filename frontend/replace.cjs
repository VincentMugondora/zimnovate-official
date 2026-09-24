const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      if (!file.includes('node_modules') && !file.includes('.git') && !file.includes('dist')) {
        results = results.concat(walk(file));
      }
    } else { 
      if (file.endsWith('.astro') || file.endsWith('.tsx') || file.endsWith('.jsx')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('.');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let newContent = content.replace(/font-\['Inter'\]/g, "font-['Calibri']");
  newContent = newContent.replace(/font-\['Space_Grotesk'\]/g, "font-['Calibri']");
  if (content !== newContent) {
    fs.writeFileSync(file, newContent);
    console.log('Updated fonts in ' + file);
  }
});
