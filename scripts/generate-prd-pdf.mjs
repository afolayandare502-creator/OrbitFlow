import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const inputPath = path.join(root, "docs", "OrbitFlow_PRD.md");
const outputPath = path.join(root, "docs", "OrbitFlow_PRD.pdf");

const source = fs.readFileSync(inputPath, "utf8");

const page = {
  width: 612,
  height: 792,
  marginX: 54,
  marginTop: 56,
  marginBottom: 54,
};

const fonts = {
  regular: "F1",
  bold: "F2",
};

function sanitize(text) {
  return text
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function escapePdf(text) {
  return sanitize(text)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function textWidth(text, size) {
  return sanitize(text).length * size * 0.48;
}

function wrapText(text, size, maxWidth) {
  const words = sanitize(text).split(" ").filter(Boolean);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (textWidth(next, size) <= maxWidth) {
      line = next;
      return;
    }

    if (line) {
      lines.push(line);
    }
    line = word;
  });

  if (line) {
    lines.push(line);
  }

  return lines.length ? lines : [""];
}

function parseMarkdown(markdown) {
  return markdown.split(/\r?\n/).map((raw) => {
    const line = raw.trimEnd();
    if (!line.trim()) {
      return { type: "blank" };
    }
    if (line.startsWith("# ")) {
      return { type: "h1", text: line.slice(2) };
    }
    if (line.startsWith("## ")) {
      return { type: "h2", text: line.slice(3) };
    }
    if (line.startsWith("### ")) {
      return { type: "h3", text: line.slice(4) };
    }
    if (line.startsWith("- ")) {
      return { type: "bullet", text: line.slice(2) };
    }
    if (/^\d+\. /.test(line)) {
      const [, number, text] = line.match(/^(\d+)\. (.*)$/);
      return { type: "number", number, text };
    }
    return { type: "p", text: line };
  });
}

function buildPages(blocks) {
  const pages = [];
  let commands = [];
  let y = page.height - page.marginTop;
  let pageNumber = 1;

  function addCommand(command) {
    commands.push(command);
  }

  function drawText(text, x, currentY, size, font = fonts.regular, color = "0.18 0.22 0.29") {
    addCommand(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${currentY} Tm (${escapePdf(text)}) Tj ET`);
  }

  function drawRule(currentY) {
    addCommand(`q 0.19 0.34 0.91 rg ${page.marginX} ${currentY} 504 1.2 re f Q`);
  }

  function footer() {
    drawText("OrbitFlow PRD", page.marginX, 30, 8, fonts.regular, "0.45 0.50 0.58");
    drawText(String(pageNumber), page.width - page.marginX - 12, 30, 8, fonts.regular, "0.45 0.50 0.58");
  }

  function newPage() {
    footer();
    pages.push(commands.join("\n"));
    commands = [];
    pageNumber += 1;
    y = page.height - page.marginTop;
  }

  function ensure(space) {
    if (y - space < page.marginBottom) {
      newPage();
    }
  }

  blocks.forEach((block, index) => {
    if (block.type === "blank") {
      y -= 7;
      return;
    }

    if (block.type === "h1") {
      if (index !== 0) {
        ensure(80);
      }
      drawText(block.text, page.marginX, y, 28, fonts.bold, "0.07 0.09 0.15");
      y -= 18;
      drawRule(y);
      y -= 26;
      return;
    }

    if (block.type === "h2") {
      ensure(46);
      y -= 10;
      drawText(block.text, page.marginX, y, 16, fonts.bold, "0.07 0.09 0.15");
      y -= 19;
      return;
    }

    if (block.type === "h3") {
      ensure(34);
      y -= 4;
      drawText(block.text, page.marginX, y, 12.5, fonts.bold, "0.10 0.13 0.18");
      y -= 17;
      return;
    }

    if (block.type === "bullet") {
      const size = 9.8;
      const lines = wrapText(block.text, size, 468);
      ensure(lines.length * 13 + 5);
      drawText("-", page.marginX + 6, y, size, fonts.bold, "0.19 0.34 0.91");
      lines.forEach((line, lineIndex) => {
        drawText(line, page.marginX + 20, y - lineIndex * 13, size);
      });
      y -= lines.length * 13 + 4;
      return;
    }

    if (block.type === "number") {
      const size = 9.8;
      const lines = wrapText(block.text, size, 456);
      ensure(lines.length * 13 + 5);
      drawText(`${block.number}.`, page.marginX + 2, y, size, fonts.bold, "0.19 0.34 0.91");
      lines.forEach((line, lineIndex) => {
        drawText(line, page.marginX + 24, y - lineIndex * 13, size);
      });
      y -= lines.length * 13 + 4;
      return;
    }

    const size = 10;
    const lines = wrapText(block.text, size, 504);
    ensure(lines.length * 13.5 + 6);
    lines.forEach((line, lineIndex) => {
      drawText(line, page.marginX, y - lineIndex * 13.5, size);
    });
    y -= lines.length * 13.5 + 6;
  });

  footer();
  pages.push(commands.join("\n"));
  return pages;
}

function makePdf(pageStreams) {
  const objects = [];

  function addObject(body) {
    objects.push(body);
    return objects.length;
  }

  const catalogId = addObject("<< /Type /Catalog /Pages 2 0 R >>");
  const pagesId = addObject("");
  const regularFontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const boldFontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  const pageIds = [];
  pageStreams.forEach((stream) => {
    const contentId = addObject(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${page.width} ${page.height}] /Resources << /Font << /F1 ${regularFontId} 0 R /F2 ${boldFontId} 0 R >> >> /Contents ${contentId} 0 R >>`);
    pageIds.push(pageId);
  });

  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  const chunks = ["%PDF-1.4\n"];
  const offsets = [0];

  objects.forEach((body, index) => {
    offsets.push(Buffer.byteLength(chunks.join("")));
    chunks.push(`${index + 1} 0 obj\n${body}\nendobj\n`);
  });

  const xrefOffset = Buffer.byteLength(chunks.join(""));
  chunks.push(`xref\n0 ${objects.length + 1}\n`);
  chunks.push("0000000000 65535 f \n");
  offsets.slice(1).forEach((offset) => {
    chunks.push(`${String(offset).padStart(10, "0")} 00000 n \n`);
  });
  chunks.push(`trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  return chunks.join("");
}

const blocks = parseMarkdown(source);
const pages = buildPages(blocks);
const pdf = makePdf(pages);

fs.writeFileSync(outputPath, pdf);
console.log(`Generated ${path.relative(root, outputPath)} with ${pages.length} pages.`);
