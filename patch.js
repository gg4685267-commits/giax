const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\gauta\\Downloads\\gaisxfull\\giax\\src\\lib\\academic\\data\\subjects';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));

for (const file of files) {
  const p = path.join(dir, file);
  let content = fs.readFileSync(p, 'utf8');
  let changed = false;

  // fix weakTopicDetection: number or array
  if (/weakTopicDetection:\s*[^,]+,/g.test(content)) {
    content = content.replace(/weakTopicDetection:\s*[^,]+,/g, "weakTopicDetection: false,");
    changed = true;
  }
  
  if (/conceptMaps:\s*"([^"]*)"/g.test(content)) {
    content = content.replace(/conceptMaps:\s*"([^"]*)"/g, 'conceptMaps: ["$1"]');
    changed = true;
  }
  
  if (/conceptMaps:\s*'([^']*)'/g.test(content)) {
    content = content.replace(/conceptMaps:\s*'([^']*)'/g, "conceptMaps: ['$1']");
    changed = true;
  }
  
  if (changed) {
    fs.writeFileSync(p, content);
  }
}
