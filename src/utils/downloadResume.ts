import { PERSONAL_INFO, EDUCATION, PROJECTS, CERTIFICATIONS } from '../data/portfolioData';

export const downloadResumeFile = () => {
  const resumeContent = `================================================================================
                    KOLLAGUNTA MUNI SEKHAR (MUNI SEKHAR)
                Full Stack Java Developer & Software Engineer
================================================================================

CONTACT INFORMATION:
- Location: Bengaluru, Karnataka, India
- Phone: +91 ${PERSONAL_INFO.phone}
- Email: ${PERSONAL_INFO.email}
- LinkedIn: ${PERSONAL_INFO.linkedIn}
- GitHub: ${PERSONAL_INFO.gitHub}

--------------------------------------------------------------------------------
PROFESSIONAL SUMMARY
--------------------------------------------------------------------------------
Full Stack Java Developer and Computer Science & Engineering B.Tech Graduate 
specializing in Core Java, Object-Oriented Programming (OOP), Spring Boot REST 
APIs, React.js frontend development, and MySQL databases. Skilled in building 
robust full-stack web architectures, optimizing database queries, and applying 
Data Structures & Algorithms.

--------------------------------------------------------------------------------
TECHNICAL SKILLS
--------------------------------------------------------------------------------
- Programming Languages : Java (Core & OOP), JavaScript (ES6+), SQL, HTML5, CSS3
- Frameworks & Backend  : Spring Boot, Hibernate ORM, RESTful Web Services
- Frontend Development  : React.js, Tailwind CSS, Vite
- Database Systems      : MySQL, MongoDB
- Developer Tools       : Git, GitHub, Postman, Maven, VS Code, Eclipse
- Spoken Languages      : Telugu, Hindi, English

--------------------------------------------------------------------------------
EDUCATION
--------------------------------------------------------------------------------
${EDUCATION.map(
  (e) => `* ${e.institution}, ${e.location}
  Degree: ${e.degree} - ${e.major} (${e.period})
  Performance Score: ${e.cgpa}`
).join('\n\n')}

--------------------------------------------------------------------------------
FEATURED PROJECTS
--------------------------------------------------------------------------------
${PROJECTS.map(
  (p) => `* ${p.title} (${p.subtitle || 'Full Stack Application'})
  ${p.highlights.map((h) => `  - ${h}`).join('\n')}
  Technologies: ${p.techStack.join(', ')}`
).join('\n\n')}

--------------------------------------------------------------------------------
VERIFIED CERTIFICATIONS
--------------------------------------------------------------------------------
${CERTIFICATIONS.map((c) => `* ${c.title} - ${c.issuer} (${c.date})\n  Verification: ${c.verifyUrl}`).join('\n')}

================================================================================
          Downloaded from KOLLAGUNTA MUNI SEKHAR Portfolio Website
================================================================================
`.trim();

  const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'KOLLAGUNTA_MUNI_SEKHAR_Full_Stack_Java_Developer_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
