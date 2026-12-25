// Run "node tools/sync-readme-apps.mjs" after changing the list or its icons.
// Each image wraps as one unit in GitHub Markdown, keeping its caption attached.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const icons = join(root, 'icons');
const output = join(icons, 'apps');
const sidePadding = 2.5;
const width = 92 + 2 * sidePadding;
const height = 96;
const apps = [
  ['chrome.exe.png', 'Chrome'],
  ['msedge.exe.png', 'MS Edge'],
  ['firefox.exe.png', 'Firefox'],
  ['chatgpt.png', 'ChatGPT'],
  ['gemini.png', 'Gemini'],
  ['claude_desktop.png', 'Claude Desktop'],
  ['claude.exe.png', 'Claude Code'],
  ['Codex.png', 'Codex'],
  ['antigravity.exe.png', 'Antigravity'],
  ['deepseek-harness.png', 'DeepSeek Harness'],
  ['artcraft-launcher.png', 'ArtCraft Launcher'],
  ['fork.png', 'Fork'],
  ['git.svg', 'Git'],
  ['node.png', 'Node.js'],
  ['python.exe.png', 'Python'],
  ['ssh.png', 'SSH'],
  ['cmd.exe.png', 'CMD'],
  ['powershell.exe.png', 'PowerShell'],
  ['unigetui.png', 'UniGetUI'],
  ['finalshell.exe.png', 'FinalShell'],
  ['xshell.exe.png', 'Xshell'],
  ['mysqlworkbench.exe.png', 'MySQL Workbench'],
  ['mstsc.exe.png', 'MSTSC', 'MSTSC (远程桌面)', 'MSTSC (Remote Desktop)'],
  ['rclone-manager.png', 'RClone Manager'],
  ['multilogin.exe.png', 'Multilogin'],
  ['spotify.png', 'Spotify'],
  ['ytdlp-interface.png', 'ytdlp-interface'],
  ['hyperdown.png', 'HyperDown'],
  ['bluestacks_x.png', 'BlueStacks X'],
  ['cf.exe.png', 'CF', 'CF (穿越火线)', 'CF (CrossFire)'],
  ['cainxy.svg', 'CainXY'],
];

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const filename = source => source.replace(/(?:\.exe)?\.(png|svg)$/, '.svg').toLowerCase();

function card(source, label) {
  // SVG images embedded in a README cannot load sibling files. Include the
  // original bytes and detect JPEG by signature (cf.exe.png is a JPEG).
  const bytes = readFileSync(join(icons, source));
  const type = source.endsWith('.svg') ? 'svg+xml' : bytes[0] === 0xff ? 'jpeg' : 'png';
  const lines = label.length > 13 && label.includes(' ') ? label.split(' ') : [label];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="-${sidePadding} 0 ${width} ${height}">
  <title>${escape(label)}</title>
  <style>
    rect { fill: #f6f8fa; stroke: #d1d9e0 }
    text { fill: #1f2328; font: 12px "Segoe UI", Arial, sans-serif; text-anchor: middle }
    @media (prefers-color-scheme: dark) {
      rect { fill: #151b23; stroke: #30363d }
      text { fill: #f0f6fc }
    }
  </style>
  <rect x="1.5" y="1.5" width="89" height="93" rx="10"/>
  <image x="26" y="12" width="40" height="40" href="data:image/${type};base64,${bytes.toString('base64')}"/>
${lines.map((line, i) => `  <text x="46" y="${lines.length === 1 ? 76 : 69 + i * 14}">${escape(line)}</text>`).join('\n')}
</svg>
`;
}

mkdirSync(output, { recursive: true });
for (const [source, label] of apps) {
  writeFileSync(join(output, filename(source)), card(source, label));
}

for (const file of ['README.md', 'README-EN.md']) {
  const path = join(root, file);
  const original = readFileSync(path, 'utf8');
  // Reserve the same space even when some cached SVGs have an older width.
  const tags = apps.map(([source, label, zh = label, en = label]) =>
    `  <img src="icons/apps/${filename(source)}" width="${width}" height="${height}" alt="${escape(file === 'README.md' ? zh : en)}">`);
  const block = /<!-- apps:start -->[\s\S]*?<!-- apps:end -->/;
  if (!block.test(original)) throw new Error(`Missing app list markers in ${file}`);
  const updated = original.replace(block, () =>
    ['<!-- apps:start -->', '<p align="left">', ...tags, '</p>', '<!-- apps:end -->'].join('\n'));
  if (updated !== original) writeFileSync(path, updated);
}
