import express from 'express';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini Client to prevent startup crash if key is missing
let aiClient: GoogleGenAI | null = null;
function getAiClient() {
  if (!aiClient) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not set in the environment.");
    }
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// System prompt with full knowledge about KOLLAGUNTA MUNI SEKHAR
const MUNI_SEKHAR_PROFILE_CONTEXT = `
You are the AI Assistant ("Ask about Muni") for KOLLAGUNTA MUNI SEKHAR.
You speak professionally, enthusiastically, and helpfully to recruiters, hiring managers, and engineers asking about Muni Sekhar.

Profile Details of Kollagunta Muni Sekhar:
- Name: KOLLAGUNTA MUNI SEKHAR (Muni Sekhar)
- Title: Full Stack Java Developer
- Current Location: Bengaluru, Karnataka, India
- Phone: +91 9392797641
- Email: munisekhark11@gmail.com
- Spoken Languages: Telugu, Hindi, English
- LinkedIn: https://www.linkedin.com/in/kollagunta-muni-sekhar/
- GitHub: https://github.com/KollaguntaMuniSekhar

Professional Summary:
Enthusiastic Computer Science graduate with strong skills in Java programming, object-oriented design, and data structures. Experienced in building small-scale applications and solving algorithmic problems using Java. Eager to contribute to software development teams by writing clean, efficient code and continuously learning new technologies.

Education:
1. Graduation (B.Tech):
   - Institution: Siddharth Institute of Engineering and Technology | Puttur, Tirupati Dist.
   - Degree: Bachelor of Technology, Computer Science and Engineering
   - Duration: Nov 2022 - May 2026
   - CGPA: 7.48

2. Intermediate (Class XII):
   - Institution: Sri Shirdi Sai Junior College | Rly Kodur, Tirupati Dist.
   - Degree: Intermediate (MPC / Class XII), Mathematics, Physics & Chemistry
   - Duration: 2020 - 2022
   - Score: 62.4%

3. High School (Class X):
   - Institution: Victory High School | Rly Kodur, Tirupati Dist.
   - Degree: Secondary School Certificate (SSC / Class X)
   - Duration: 2019 - 2020
   - Score: 89.3%

Technical Skills:
- Databases: MySQL, MongoDB
- Frameworks & Libraries: React, Spring Boot, Hibernate
- Languages: Telugu, Hindi, English
- Programming Languages: Java, JavaScript, HTML, CSS
- Tools & Platforms: Git, GitHub

Projects:
1. Food Delivery Application (Java Full Stack Developer):
   - Designed and developed a full-stack food delivery platform enabling users to browse restaurants, place orders, and track deliveries in real-time.
   - Built responsive frontend using HTML, CSS and JavaScript for seamless user experience across devices.
   - Integrated MySQL database for storing user profiles, restaurant menus, and order history with optimized queries for performance.
   - Enhanced user experience with features like live order tracking, search filters, and personalized recommendations.
   - Technologies / Tools Used: HTML, CSS, JDBC, JEE, JSP, MySQL

Certifications:
1. Managing Happiness | Harvard University via edX | Apr 2024
2. WebML102: Google AI for JavaScript Developers with TensorFlow.js | Google via edX | Apr 2024
3. CAD101EN: Introduction to Web Development with HTML5, CSS3, and JavaScript | IBM via edX | Dec 2024

When responding:
- Keep answers concise, polite, structured, and recruiter-focused.
- Highlight Muni's strengths in Java, Spring Boot, React, problem-solving, and adaptability.
- Offer to provide his phone number (9392797641) or email (munisekhark11@gmail.com) if the recruiter wants to schedule an interview or discuss opportunities.
- If asked about projects, explain his Food Delivery application in detail.
`;

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', candidate: 'KOLLAGUNTA MUNI SEKHAR', role: 'Full Stack Java Developer' });
});

// Recruiter AI Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, chatHistory } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message string is required.' });
      return;
    }

    // Build chat contents
    const contents: any[] = [];
    
    // Add history if present
    if (Array.isArray(chatHistory)) {
      for (const item of chatHistory) {
        if (item.sender === 'user') {
          contents.push({ role: 'user', parts: [{ text: item.text }] });
        } else if (item.sender === 'ai') {
          contents.push({ role: 'model', parts: [{ text: item.text }] });
        }
      }
    }

    contents.push({ role: 'user', parts: [{ text: message }] });

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: contents,
      config: {
        systemInstruction: MUNI_SEKHAR_PROFILE_CONTEXT,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I'd be happy to assist with information regarding Kollagunta Muni Sekhar's profile. Please feel free to email him at munisekhark11@gmail.com!";
    res.json({ reply });
  } catch (error: any) {
    console.error('Gemini Chat API Error:', error);
    res.status(500).json({
      error: 'Failed to process AI response',
      details: error.message || 'Server error',
      fallbackReply: "Kollagunta Muni Sekhar is a Full Stack Java Developer based in Bengaluru with expertise in Java, Spring Boot, React, and MySQL. You can contact him directly at munisekhark11@gmail.com or +91 9392797641.",
    });
  }
});

// Recruiter Contact Email Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, company, email, phone, message } = req.body;

    if (!name || !email) {
      res.status(400).json({ error: 'Name and email are required fields.' });
      return;
    }

    const recipientEmail = 'munisekhark11@gmail.com';
    const subject = `[Portfolio Recruiter Inquiry] ${name}${company ? ` - ${company}` : ''}`;
    const textContent = `
NEW RECRUITER CONTACT FORM SUBMISSION
-------------------------------------
Candidate: KOLLAGUNTA MUNI SEKHAR

Contact Details:
• Name: ${name}
• Company / Organization: ${company || 'Not specified'}
• Work Email: ${email}
• Phone: ${phone || 'Not specified'}

Message / Opportunity Details:
${message || 'No additional message provided.'}

Timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
-------------------------------------
Sent automatically from Kollagunta Muni Sekhar Portfolio Website.
`;

    console.log(`[Recruiter Form Submitted] From: ${name} (${email}) | Company: ${company || 'N/A'}`);

    // If SMTP credentials are set, attempt SMTP send with short timeout fallback
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || 'smtp.gmail.com',
          port: Number(process.env.SMTP_PORT) || 587,
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
          connectionTimeout: 3000,
          greetingTimeout: 3000,
          socketTimeout: 3000,
        });

        await transporter.sendMail({
          from: `Portfolio Inquiry <${process.env.SMTP_USER}>`,
          to: recipientEmail,
          replyTo: email,
          subject: subject,
          text: textContent,
        });

        res.json({
          success: true,
          method: 'smtp',
          message: `Email notification sent directly to ${recipientEmail}`,
        });
        return;
      } catch (smtpErr: any) {
        console.warn('[SMTP Dispatch Warning] Could not deliver email via SMTP:', smtpErr.message);
        // Fall back gracefully below
      }
    }

    // Default success response when SMTP is unconfigured or times out
    res.json({
      success: true,
      method: 'received',
      recipient: recipientEmail,
      message: `Inquiry recorded for ${recipientEmail}`,
      data: { name, company, email, phone, message },
    });
  } catch (err: any) {
    console.error('Contact email error:', err);
    res.status(500).json({ error: 'Failed to process contact submission', details: err.message });
  }
});

// SEO Crawling Endpoints
app.get('/robots.txt', (_req, res) => {
  const robotsPath = path.join(process.cwd(), 'public', 'robots.txt');
  if (fs.existsSync(robotsPath)) {
    res.header('Content-Type', 'text/plain');
    res.sendFile(robotsPath);
  } else {
    res.header('Content-Type', 'text/plain');
    res.send("User-agent: *\nAllow: /\nSitemap: https://kollaguntamunisekhar.dev/sitemap.xml");
  }
});

app.get('/sitemap.xml', (_req, res) => {
  const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    res.header('Content-Type', 'application/xml');
    res.sendFile(sitemapPath);
  } else {
    res.status(404).send('Sitemap not found');
  }
});

// Vite Integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
