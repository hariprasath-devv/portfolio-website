// Generates /public/resume-sample.pdf (a minimal, valid one-page PDF). Run once: node scripts/make-sample-pdf.mjs
import { writeFileSync } from "node:fs";

const lines = [
  ["F2", 26, "Alex Morgan"],
  ["F1", 13, "Full-Stack Developer  |  Bengaluru, India  |  alex@example.com"],
  ["F1", 11, " "],
  ["F2", 14, "Experience"],
  ["F1", 11, "Senior Full-Stack Engineer, Lumen Labs (2023 - Present)"],
  ["F1", 11, "Creative Developer, Pixelforge Studio (2021 - 2023)"],
  ["F1", 11, "Frontend Developer, Brightside Tech (2019 - 2020)"],
  ["F1", 11, " "],
  ["F2", 14, "Skills"],
  ["F1", 11, "React, Next.js, TypeScript, Node.js, Three.js, GSAP, PostgreSQL, AWS, Figma"],
  ["F1", 11, " "],
  ["F2", 14, "Education"],
  ["F1", 11, "B.Tech Computer Science, IIT Madras (2015 - 2019)"],
  ["F1", 11, " "],
  ["F1", 9, "Sample resume - replace it by uploading your own PDF in Sanity Studio > Profile."],
];
let y = 760;
const content = lines
  .map(([font, size, text]) => {
    const line = `BT /${font} ${size} Tf 64 ${y} Td (${text.replace(/[()\\]/g, "\\$&")}) Tj ET`;
    y -= size + 12;
    return line;
  })
  .join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
  `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
];
let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((obj, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
pdf += offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
writeFileSync(new URL("../public/resume-sample.pdf", import.meta.url), pdf);
console.log("Wrote public/resume-sample.pdf");
