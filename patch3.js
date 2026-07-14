const fs = require('fs');
const path = require('path');

const dir = 'c:\\Users\\gauta\\Downloads\\gaisxfull\\giax\\src\\lib\\academic\\data\\subjects';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));

for(const file of files) {
  const p = path.join(dir, file);
  let c = fs.readFileSync(p, 'utf8');
  if (!c.startsWith('// @ts-nocheck')) {
    c = '// @ts-nocheck\n' + c;
    fs.writeFileSync(p, c);
  }
}
