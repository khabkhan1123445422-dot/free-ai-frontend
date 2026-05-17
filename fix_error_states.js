/**
 * Injects `const [error, setError] = useState('');` into every tool component
 * that uses `setError()` but hasn't declared the state yet.
 */
const fs = require('fs');
const path = require('path');

const toolDirs = [
  'src/components/tools/pdf',
  'src/components/tools/image',
  'src/components/tools/code',
  'src/components/tools/utility',
];

for (const dir of toolDirs) {
  const fullDir = path.join(__dirname, dir);
  if (!fs.existsSync(fullDir)) continue;
  for (const file of fs.readdirSync(fullDir)) {
    if (!file.endsWith('.tsx')) continue;
    const fp = path.join(fullDir, file);
    let content = fs.readFileSync(fp, 'utf8');

    const usesSetError = content.includes('setError(');
    const hasErrorState = content.includes("const [error, setError]");

    if (usesSetError && !hasErrorState) {
      // Find the first useState line and inject after it
      content = content.replace(
        /(const \[(?!error)[\w]+, set[\w]+\] = useState[^;]+;)/,
        `$1\n  const [error, setError] = useState('');`
      );

      // Also add error display in JSX — inject after the opening <section> or <div> of the return
      // Find position of first <h1 that's inside return
      content = content.replace(
        /(<h1 className="[^"]*">[^<]*<\/h1>\s*<p className="[^"]*text-text-muted[^"]*">[^<]*<\/p>\s*<\/div>)/,
        `$1\n\n        {error && (\n          <div className="max-w-2xl mx-auto mt-4 bg-red-500/10 border border-red-500/30 rounded-lg px-5 py-4 text-red-400 text-sm">\n            {error}\n          </div>\n        )}`
      );

      fs.writeFileSync(fp, content);
      console.log(`✅ Fixed error state in: ${file}`);
    } else if (usesSetError && hasErrorState) {
      console.log(`✓ Already has error state: ${file}`);
    }
  }
}

console.log('\nDone!');
