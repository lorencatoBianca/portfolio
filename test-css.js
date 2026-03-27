import fs from 'fs';
const content = fs.readFileSync('src/components/Stacks/Stack.jsx', 'utf8');
console.log(content.substring(0, 200));
