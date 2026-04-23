import { certifications, education, experience, featuredProject, profile, skills } from "@/data/portfolio";

function normalizeText(value: string) {
  return value
    .replace(/â€“|–/g, "-")
    .replace(/â€”|—/g, "-")
    .replace(/â€™|’/g, "'")
    .replace(/â€œ|â€|“|”/g, '"')
    .replace(/Â/g, "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapePdfText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapLine(text: string, maxLength: number) {
  const words = normalizeText(text).split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxLength) {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        lines.push(word);
      }
    } else {
      current = next;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

function buildResumeLines() {
  const lines: Array<{ text: string; size: number; gap?: number; font?: "regular" | "bold"; divider?: boolean }> = [
    { text: profile.name, size: 22, gap: 10, font: "bold" },
    { text: profile.title, size: 12, font: "bold" },
    { text: profile.location, size: 11, gap: 12 },
    { text: `Email: ${profile.email}   |   Phone: ${profile.phone}`, size: 10 },
    { text: `GitHub: ${profile.github}`, size: 10 },
    { text: `LinkedIn: ${profile.linkedin}`, size: 10, gap: 14 },
    { text: "PROFESSIONAL SUMMARY", size: 13, gap: 10, font: "bold", divider: true },
    ...wrapLine(profile.about, 92).map((text) => ({ text, size: 10 })),
    ...profile.summaryPoints.flatMap((item) =>
      wrapLine(`- ${item}`, 92).map((text) => ({ text, size: 10 }))
    ),
    { text: "FEATURED PROJECT", size: 13, gap: 16, font: "bold", divider: true },
    { text: `${featuredProject.title} | ${featuredProject.stack.join(", ")}`, size: 10, font: "bold" },
    ...wrapLine(featuredProject.description, 92).map((text) => ({ text, size: 10 })),
    ...featuredProject.story.outcomes.flatMap((item) =>
      wrapLine(`- ${item}`, 92).map((text) => ({ text, size: 10 }))
    ),
    { text: "EXPERIENCE", size: 13, gap: 16, font: "bold", divider: true },
    { text: `${experience.role} - ${experience.company}`, size: 11, font: "bold" },
    { text: `${experience.location} | ${normalizeText(experience.period)}`, size: 10, gap: 8 },
    ...experience.bullets.flatMap((item) =>
      wrapLine(`- ${item}`, 92).map((text) => ({ text, size: 10 }))
    ),
    { text: "EDUCATION", size: 13, gap: 16, font: "bold", divider: true },
    ...education.flatMap((item) =>
      wrapLine(`- ${normalizeText(item.title)}, ${item.org} (${normalizeText(item.period)})`, 92).map((text) => ({
        text,
        size: 10
      }))
    ),
    { text: "CERTIFICATIONS", size: 13, gap: 16, font: "bold", divider: true },
    ...certifications.flatMap((item) =>
      wrapLine(`- ${normalizeText(item)}`, 92).map((text) => ({ text, size: 10 }))
    ),
    { text: "SKILLS", size: 13, gap: 16, font: "bold", divider: true },
    ...wrapLine(skills.join(", "), 92).map((text) => ({ text, size: 10 }))
  ];

  return lines;
}

function createPdfBuffer() {
  const pageWidth = 612;
  const pageHeight = 792;
  const left = 54;
  const top = 742;
  const bottom = 54;

  const pages: string[] = [];
  let currentLines: Array<{
    text: string;
    size: number;
    y: number;
    font: "regular" | "bold";
    divider?: boolean;
  }> = [];
  let cursorY = top;

  const renderPage = (
    entries: Array<{
      text: string;
      size: number;
      y: number;
      font: "regular" | "bold";
      divider?: boolean;
    }>
  ) =>
    entries
      .map((entry) => {
        const font = entry.font === "bold" ? "F2" : "F1";
        const textBlock = `BT /${font} ${entry.size} Tf 1 0 0 1 ${left} ${entry.y} Tm (${escapePdfText(entry.text)}) Tj ET`;
        const divider = entry.divider
          ? `0.18 0.8 0.76 RG 1.2 w ${left} ${entry.y - 4} m ${pageWidth - left} ${entry.y - 4} l S`
          : "";
        return [textBlock, divider].filter(Boolean).join("\n");
      })
      .join("\n");

  for (const line of buildResumeLines()) {
    const gap = line.gap ?? 0;
    cursorY -= gap;

    if (cursorY < bottom) {
      pages.push(renderPage(currentLines));
      currentLines = [];
      cursorY = top - gap;
    }

    currentLines.push({
      text: normalizeText(line.text),
      size: line.size,
      y: cursorY,
      font: line.font ?? "regular",
      divider: line.divider
    });

    cursorY -= line.size + 6;
  }

  if (currentLines.length > 0) {
    pages.push(renderPage(currentLines));
  }

  const objects: string[] = [];
  objects.push("<< /Type /Catalog /Pages 2 0 R >>");

  const pageObjectIds: number[] = [];
  const contentObjectIds: number[] = [];
  let nextId = 3;

  for (let index = 0; index < pages.length; index += 1) {
    pageObjectIds.push(nextId);
    contentObjectIds.push(nextId + 1);
    nextId += 2;
  }

  objects.push(
    `<< /Type /Pages /Count ${pages.length} /Kids [${pageObjectIds
      .map((id) => `${id} 0 R`)
      .join(" ")}] >>`
  );

  for (let index = 0; index < pages.length; index += 1) {
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${nextId} 0 R /F2 ${
        nextId + 1
      } 0 R >> >> /Contents ${contentObjectIds[index]} 0 R >>`
    );
    objects.push(`<< /Length ${pages[index].length} >>\nstream\n${pages[index]}\nendstream`);
  }

  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  for (let index = 0; index < objects.length; index += 1) {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";

  for (let index = 1; index < offsets.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export function GET() {
  return new Response(createPdfBuffer(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Jay-Panchal-Resume.pdf"'
    }
  });
}
