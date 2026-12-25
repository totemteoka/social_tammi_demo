// Ghép src/base.html (file mẫu gốc, giữ nguyên) + connect.css + connect.js thành một file: tammi-demo.html
// Chạy: node build.mjs
import {readFileSync as r, writeFileSync as w} from 'node:fs';
const here = f => new URL(f, import.meta.url);
let h = r(here('src/base.html'), 'utf8').replace(/\r\n/g, '\n');
const css = r(here('src/connect.css'), 'utf8'), js = r(here('src/connect.js'), 'utf8');
const names = {'Bảo Ngọc':'baongoc','Hà Anh':'haanh','Tuấn Kiệt':'tuankiet'};
const once = (a, b) => { if (h.split(a).length !== 2) throw Error('Không tìm thấy đúng 1 chỗ: ' + a); h = h.replace(a, () => b); };

once('<meta charset="UTF-8">', '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">');
once('<title>Tammi Social — Profile Feed (Wall)</title>', '<title>Tammi Social</title>');
once('</style>\n</head>', '\n' + css + '</style>\n</head>');
// tên bạn bè trong mẫu chỉ hiện toast -> mở trang cá nhân
for (const [n, k] of Object.entries(names)) h = h.replaceAll(`onclick="toast('Trang cá nhân ${n}')"`, `onclick="goProfile('${k}')"`);
once('</script>\n</body>', '</script>\n<script>\n' + js + '</script>\n</body>');
w(here('tammi-demo.html'), h);
console.log('tammi-demo.html', Math.round(h.length / 1024) + ' KB');
