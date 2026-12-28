import { readdir, readFile } from 'node:fs/promises';
const root = new URL('../skills/', import.meta.url);
const dirs = await readdir(root, { withFileTypes: true });
let count = 0;
for (const dir of dirs) {
  if (!dir.isDirectory()) continue;
  const content = await readFile(new URL(dir.name + '/SKILL.md', root), 'utf8');
  const match = content.match(/^---\r?\nname: ([a-z0-9-]+)\r?\ndescription: ([^\r\n]+)\r?\n---\r?\n([\s\S]+)$/);
  if (!match || match[1] !== dir.name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(dir.name) || dir.name.length > 64 || match[2].length > 1024 || !match[3].trim()) throw new Error('Invalid skill: ' + dir.name);
  count++;
}
if (!count) throw new Error('No skills found');
console.log('Validated ' + count + ' skills');
