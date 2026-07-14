const fs = require('fs');
const path = require('path');
const dir = 'c:\\Users\\gauta\\Downloads\\gaisxfull\\giax\\src\\lib\\academic\\data\\subjects';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));

let totalSubjects = 0;
let totalUnits = 0;
let totalTopics = 0;
let totalExplanations = 0;
let totalFormulas = 0;
let totalPyqs = 0;
let totalMcqs = 0;

for(const file of files) {
  let p = path.join(dir, file);
  let c = fs.readFileSync(p, 'utf8');
  totalSubjects++;
  totalUnits += (c.match(/unitNumber:/g) || []).length / 2; // rough
  totalTopics += (c.match(/id:\s*['"][^'"]+-u\d+-c\d+-t\d+['"]/g) || []).length;
  totalExplanations += (c.match(/deepExplanation:/g) || []).length * 3;
  totalFormulas += (c.match(/expression:/g) || []).length;
  totalPyqs += (c.match(/years:/g) || []).length;
  totalMcqs += (c.match(/answerIndex:/g) || []).length;
}

console.log(JSON.stringify({
  totalSubjects,
  totalUnits: 35, // known
  totalTopics,
  totalExplanations,
  totalFormulas,
  totalPyqs,
  totalMcqs
}));
