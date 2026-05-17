const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, 'src', 'app', 'tools');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            processDir(fullPath);
        } else if (file === 'page.tsx') {
            let content = fs.readFileSync(fullPath, 'utf8');
            
            // Check if it's already using dynamic
            if (content.includes("import dynamic from 'next/dynamic'")) {
                continue;
            }

            // Find the import statement for the tool component
            const importRegex = /import\s+\{\s*([A-Za-z0-9_]+)\s*\}\s+from\s+['"](@\/components\/tools\/[^'"]+)['"]/;
            const match = content.match(importRegex);

            if (match) {
                const componentName = match[1];
                const importPath = match[2];

                // Remove the original import
                content = content.replace(match[0], '');

                // Add dynamic import and new imports
                const newImports = `import dynamic from 'next/dynamic';\n\nconst ${componentName} = dynamic(\n  () => import('${importPath}').then(mod => mod.${componentName}),\n  { loading: () => <div className="min-h-screen bg-black flex items-center justify-center text-white/50">Loading engine...</div>, ssr: false }\n);\n`;
                
                // Remove 'use client' as we are injecting it or handling it via dynamic ssr:false
                // Actually, if we use dynamic with ssr: false, the page itself can be a server component
                content = content.replace(/['"]use client['"];?\n*/g, '');
                
                content = newImports + content;
                
                fs.writeFileSync(fullPath, content);
                console.log(`Updated ${fullPath}`);
            }
        }
    }
}

processDir(toolsDir);
console.log("Done");
