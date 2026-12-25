import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export const runtime = "nodejs";

export async function GET() {
  const candidateResumePaths = [
    path.join(process.cwd(), "public", "resume.pdf"),
    path.join(process.cwd(), "public", "resume.pdf.pdf"),
  ];

  for (const resumeFilePath of candidateResumePaths) {
    try {
      const fileBuffer = await fs.readFile(resumeFilePath);
      return new NextResponse(new Uint8Array(fileBuffer), {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="Nischay_Mehta_Resume.pdf"',
          "Cache-Control": "public, max-age=3600",
        },
      });
    } catch {
      // Try next path or fall back to generated PDF
    }
  }

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Nischay Mehta - Resume");
  pdfDoc.setAuthor("Nischay Mehta");

  const page = pdfDoc.addPage([612, 792]); // US Letter
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fontBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const marginX = 46;
  const maxWidth = width - marginX * 2;
  const black = rgb(0.08, 0.08, 0.1);
  const muted = rgb(0.28, 0.28, 0.32);
  const ruleColor = rgb(0.2, 0.2, 0.24);

  let y = height - 42;

  const drawCentered = (text: string, size: number, font: typeof fontBold, color = black) => {
    const textWidth = font.widthOfTextAtSize(text, size);
    page.drawText(text, {
      x: (width - textWidth) / 2,
      y,
      size,
      font,
      color,
    });
  };

  const wrapLines = (text: string, size: number, font: typeof fontRegular, widthLimit: number): string[] => {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= widthLimit) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const drawWrapped = (text: string, x: number, size: number, font: typeof fontRegular, lineGap = 11.5, color = black) => {
    const lines = wrapLines(text, size, font, width - marginX - x);
    for (const line of lines) {
      page.drawText(line, { x, y, size, font, color });
      y -= lineGap;
    }
  };

  const drawSectionHeader = (title: string) => {
    y -= 4;
    page.drawText(title, { x: marginX, y, size: 11, font: fontBold, color: black });
    y -= 4;
    page.drawLine({
      start: { x: marginX, y },
      end: { x: width - marginX, y },
      thickness: 0.75,
      color: ruleColor,
    });
    y -= 12;
  };

  const drawBullet = (text: string) => {
    page.drawText("-", { x: marginX + 6, y, size: 9.5, font: fontBold, color: black });
    drawWrapped(text, marginX + 16, 9.2, fontRegular, 11.2, black);
  };

  // Header
  drawCentered("Nischay Mehta", 20, fontBold);
  y -= 14;
  drawCentered(
    "+91-7990994522 | mehtanischay2006@gmail.com | linkedin.com/in/nischay-mehta-51a747333 | github.com/Nischay2006",
    8.8,
    fontRegular,
    muted
  );
  y -= 12;

  // Summary
  drawSectionHeader("Summary");
  drawWrapped(
    "Computer Science undergraduate with hands-on experience in Generative AI, deepfake pipelines and agentic AI (LangChain, LangGraph), plus full-stack web (React, Node.js, FastAPI) and Android development, backed by strong Data Structures & Algorithms fundamentals.",
    marginX,
    9.3,
    fontRegular,
    11.5
  );

  // Technical Skills
  drawSectionHeader("Technical Skills");
  const skillLines = [
    ["Languages: ", "Python, C, Java, JavaScript, SQL, HTML, CSS"],
    [
      "Frameworks & Libraries: ",
      "React, Node.js, Express, FastAPI, REST APIs, LangChain, LangGraph, EmailJS, NumPy, Pandas, TensorFlow, PyTorch, scikit-learn",
    ],
    ["Tools & Databases: ", "MySQL, PostgreSQL, MongoDB, Firebase, AWS, Git, VS Code, Android Studio"],
    [
      "Concepts: ",
      "OOP, Data Structures & Algorithms, Generative AI, Agentic AI, Machine Learning, Deep Learning, Deepfake & Synthetic Data Generation, Data Analytics, Web Development, App Development",
    ],
  ];
  for (const [label, val] of skillLines) {
    const labelW = fontBold.widthOfTextAtSize(label, 9.2);
    page.drawText(label, { x: marginX + 6, y, size: 9.2, font: fontBold, color: black });
    const firstWidth = maxWidth - 6 - labelW;
    const allWords = val.split(/\s+/);
    let firstLine = "";
    let idx = 0;
    while (idx < allWords.length) {
      const candidate = firstLine ? `${firstLine} ${allWords[idx]}` : allWords[idx];
      if (fontRegular.widthOfTextAtSize(candidate, 9.2) <= firstWidth) {
        firstLine = candidate;
        idx++;
      } else {
        break;
      }
    }
    page.drawText(firstLine, { x: marginX + 6 + labelW, y, size: 9.2, font: fontRegular, color: black });
    y -= 11.2;
    if (idx < allWords.length) {
      drawWrapped(allWords.slice(idx).join(" "), marginX + 6, 9.2, fontRegular, 11.2);
    }
  }

  // Education
  drawSectionHeader("Education");
  const drawLeftRight = (left: string, right: string, leftFont: typeof fontBold, rightFont: typeof fontRegular, size = 9.5) => {
    page.drawText(left, { x: marginX, y, size, font: leftFont, color: black });
    const rW = rightFont.widthOfTextAtSize(right, size);
    page.drawText(right, { x: width - marginX - rW, y, size, font: rightFont, color: black });
    y -= 11.5;
  };
  drawLeftRight("BML Munjal University", "Gurugram, Haryana, India", fontBold, fontRegular);
  drawLeftRight("B.Tech. in Computer Science & Engineering - CGPA: 8.48/10.0", "Aug. 2024 - May 2028", fontItalic, fontItalic, 9.2);

  // Experience
  drawSectionHeader("Experience");
  drawLeftRight("Software Development Engineer (SDE) Intern", "May 2026 - July 2026", fontBold, fontRegular);
  page.drawText("Indian Oil Corporation Limited (Gujarat Refinery)", { x: marginX, y, size: 9.2, font: fontItalic, color: muted });
  y -= 11.5;
  drawBullet("Developed Android app features in Java and Android Studio, and designed UI screens with XML.");
  drawBullet("Integrated MySQL for database connectivity and data management in the application.");
  drawBullet("Explored Machine Learning and AI agent tools alongside development work.");

  // Projects
  drawSectionHeader("Projects");
  drawLeftRight("Multi-Modal Hinglish DeepFake Generation | Python, PyTorch, IndicF5, MuseTalk", "Aug. 2026 - Oct. 2026", fontBold, fontRegular, 9.3);
  drawBullet("Built an end-to-end 12-component pipeline (Whisper, Gemini 2.5 Flash, IndicF5, MuseTalk, FFmpeg) turning a video and Hinglish sentence into cloned-voice speech with synchronized lip movements.");
  drawBullet("Designed LLM-based text refinement converting Romanized Hindi to Devanagari while preserving English words, evaluated across 10 video samples (6-10s clips).");
  drawBullet("Fixed an IndicF5 length-estimation bug (UTF-8 bytes vs. characters): on a 221-character input, removed the 2-chunk split and cut generated audio from ~22s to 8.46s for a 10.13s video.");

  y -= 2;
  drawLeftRight("ExamSphere: Exam Management System | React, Node.js, Express.js, EmailJS", "Sept. 2026 - Nov. 2026", fontBold, fontRegular, 9.3);
  drawBullet("Built a full-stack platform with 10 modules covering exam timetabling with clash detection, room and seat allocation, invigilator duties, camera-based attendance and UFM reporting.");
  drawBullet("Implemented faculty duty and workload management (double-booking prevention, max 4 duties per faculty), UFM incident records with unique case IDs, and EmailJS notifications.");
  drawBullet("Validated the system with 40 test cases across all 10 modules, achieving a 100% pass rate.");

  y -= 2;
  drawLeftRight("SmartSpot: Smart Parking Mobile Application | Java, XML, MySQL, Node.js", "Jan. 2026 - Mar. 2026", fontBold, fontRegular, 9.3);
  drawBullet("Developed a mobile app in Java for smart parking slot booking, letting users reserve slots before arrival.");
  drawBullet("Implemented real-time booking start/end, designed the UI in XML, and built a Node.js backend connecting the app to MySQL.");

  // Achievements & Certifications
  drawSectionHeader("Achievements & Certifications");
  drawBullet("Certification: Completed the course AI/ML for Geodata Analytics offered by the Indian Institute of Remote Sensing (IIRS), ISRO.");
  drawBullet("Hostel Representative: Served as the Hostel Representative at BML Munjal University.");
  drawBullet("Smart India Hackathon: Operations Team Executive; coordinated event logistics and managed team communication.");
  drawBullet("ROCS (ACM): Gained exposure to research methodologies, technical paper analysis and collaborative problem-solving.");
  drawBullet("Team Captain: Led the BPL Cricket League team to secure 1st position.");
  drawBullet("Problem Solving: Regular practice on LeetCode (leetcode.com/u/nischay_mehta2006), coding contests and Kaggle competitions.");

  const pdfBytes = await pdfDoc.save();

  return new NextResponse(new Uint8Array(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Nischay_Mehta_Resume.pdf"',
      "Cache-Control": "no-store",
    },
  });
}

