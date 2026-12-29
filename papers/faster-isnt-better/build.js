// Renders Faster-Isnt-Better.md to Faster-Isnt-Better.docx (then export to PDF with Word).
// Markdown subset: "# " title block lines handled specially (see TITLE), "## " section, "### " subsection,
// "- " bullets, "1. " numbered items, "![caption](figures/x.png)" figures, "> " note, blank-line paragraphs,
// **bold** and *italic* inline, "---" page break.
// usage: node build.js [in.md] [out.docx]   (requires the docx package; see DOCX_PATH)
const fs = require('fs'); const path = require('path');
const DOCX_PATH = process.env.DOCX_PATH || 'C:/Users/jruss/OneDrive/Documents/Resumes/_tools/node_modules/docx';
const { Document, Packer, Paragraph, TextRun, ImageRun, AlignmentType, Footer, PageNumber, PageBreak } = require(DOCX_PATH);
const inPath = process.argv[2] || path.join(__dirname, 'Faster-Isnt-Better.md');
const outPath = process.argv[3] || path.join(__dirname, 'Faster-Isnt-Better.docx');
const FONT = 'Georgia', BODY = 22; // 11pt
const inline = (text, size = BODY, extra = {}) => text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).filter(Boolean).map(p => {
  const bold = p.startsWith('**'); const italics = !bold && p.startsWith('*');
  return new TextRun({ text: p.replace(/^\*+|\*+$/g, ''), font: FONT, size, bold: bold || extra.bold, italics: italics || extra.italics, color: extra.color });
});
const md = fs.readFileSync(inPath, 'utf8').replace(/\r\n/g, '\n');
const lines = md.split('\n'); const children = [];
let para = [];
const flush = () => { if (para.length) { children.push(new Paragraph({ children: inline(para.join(' ')), spacing: { after: 120, line: 276 }, alignment: AlignmentType.JUSTIFIED })); para = []; } };
let i = 0;
// Title block: first lines until first blank-after-title handled via "% " directives
for (; i < lines.length; i++) {
  const l = lines[i];
  if (l.startsWith('%title ')) children.push(new Paragraph({ children: inline(l.slice(7), 44, { bold: true }), alignment: AlignmentType.CENTER, spacing: { before: 1800, after: 160 } }));
  else if (l.startsWith('%subtitle ')) children.push(new Paragraph({ children: inline(l.slice(10), 28), alignment: AlignmentType.CENTER, spacing: { after: 480 } }));
  else if (l.startsWith('%author ')) children.push(new Paragraph({ children: inline(l.slice(8), 24, { bold: true }), alignment: AlignmentType.CENTER, spacing: { after: 60 } }));
  else if (l.startsWith('%meta ')) children.push(new Paragraph({ children: inline(l.slice(6), 20), alignment: AlignmentType.CENTER, spacing: { after: 60 } }));
  else if (l.startsWith('%note ')) children.push(new Paragraph({ children: inline(l.slice(6), 17, { italics: true }), alignment: AlignmentType.CENTER, spacing: { before: 600, after: 80 } }));
  else if (l.trim() === '---') { flush(); children.push(new Paragraph({ children: [new PageBreak()] })); }
  else if (l.startsWith('## ')) { flush(); children.push(new Paragraph({ children: inline(l.slice(3), 30, { bold: true, color: '1F3A5F' }), spacing: { before: 360, after: 160 }, keepNext: true })); }
  else if (l.startsWith('### ')) { flush(); children.push(new Paragraph({ children: inline(l.slice(4), 24, { bold: true }), spacing: { before: 240, after: 100 }, keepNext: true })); }
  else if (l.startsWith('- ')) { flush(); children.push(new Paragraph({ children: inline(l.slice(2)), bullet: { level: 0 }, spacing: { after: 80, line: 276 } })); }
  else if (/^\d+\. /.test(l)) { flush(); const m = l.match(/^(\d+)\. (.*)$/); children.push(new Paragraph({ children: [new TextRun({ text: m[1] + '. ', font: FONT, size: BODY, bold: true }), ...inline(m[2])], indent: { left: 360, hanging: 360 }, spacing: { after: 80, line: 276 } })); }
  else if (l.startsWith('> ')) { flush(); children.push(new Paragraph({ children: inline(l.slice(2), 20, { italics: true }), indent: { left: 540, right: 540 }, spacing: { after: 160, line: 264 } })); }
  else if (l.startsWith('![')) { flush(); const m = l.match(/^!\[(.*)\]\((.*)\)$/); const img = fs.readFileSync(path.join(path.dirname(inPath), m[2]));
    const w = img.readUInt32BE(16), h = img.readUInt32BE(20); const W = 600; const H = Math.round(h * W / w);
    children.push(new Paragraph({ children: [new ImageRun({ type: 'png', data: img, transformation: { width: W, height: H } })], alignment: AlignmentType.CENTER, spacing: { before: 120, after: 60 }, keepNext: true }));
    children.push(new Paragraph({ children: inline(m[1], 18, { italics: true }), alignment: AlignmentType.CENTER, spacing: { after: 240 } })); }
  else if (l.startsWith('[') && /^\[\d+\] /.test(l)) { flush(); children.push(new Paragraph({ children: inline(l, 19), indent: { left: 400, hanging: 400 }, spacing: { after: 80 } })); }
  else if (l.trim() === '') flush();
  else para.push(l.trim());
}
flush();
const footer = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
  new TextRun({ text: 'Personal views only. Created independently using personal equipment and publicly available sources. No employer confidential information.   ', font: FONT, size: 14, color: '555555' }),
  new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 16 }) ] })] });
const doc = new Document({ title: "Faster Isn't Better", creator: 'Justin M Russas', styles: { default: { document: { run: { font: FONT, size: BODY } } } },
  sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1300, left: 1440, right: 1440, footer: 600 } } }, footers: { default: footer }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync(outPath, b); console.log('words', md.split(/\s+/).filter(Boolean).length, '->', outPath); });
