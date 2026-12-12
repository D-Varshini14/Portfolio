import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/resume';

export default function ResumeModal({ open, onClose }) {
  const { profile, education, experience, projects, certifications, coCurricular } =
    portfolioData;

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    const printEl = document.getElementById('resume-sheet-content');
    if (!printEl) return;

    const win = window.open('', '_blank', 'width=850,height=1100');
    if (!win) {
      window.open(profile.pdfPath, '_blank', 'noopener,noreferrer');
      return;
    }

    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${profile.name} - Resume</title>
          <style>
            @page { size: A4; margin: 16mm 18mm; }
            body { font-family: Georgia, 'Times New Roman', serif; color: #111; font-size: 10.5pt; line-height: 1.45; margin: 0; }
            h1 { font-size: 18pt; margin: 0 0 4px; text-align: center; }
            .sub { text-align: center; font-size: 9.5pt; color: #333; margin-bottom: 14px; }
            a { color: #111; text-decoration: none; }
            h2 { font-size: 10.5pt; text-transform: uppercase; border-bottom: 1px solid #222; padding-bottom: 2px; margin: 14px 0 6px; }
            .row { display: flex; justify-content: space-between; gap: 16px; }
            .bold { font-weight: bold; }
            .italic { font-style: italic; }
            ul { margin: 4px 0 8px; padding-left: 18px; }
            li { margin-bottom: 2px; }
            p { margin: 2px 0; }
          </style>
        </head>
        <body>
          ${printEl.innerHTML}
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => {
      win.print();
    }, 250);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/88 p-4 sm:p-6 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-obsidian-900 shadow-2xl"
          >
            {/* Toolbar */}
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-obsidian-900/95 px-5 sm:px-6 py-4 backdrop-blur-md">
              <h2
                id="resume-modal-title"
                className="font-mono text-xs uppercase tracking-widestMono text-ivory-300"
              >
                Resume · {profile.name}
              </h2>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={profile.pdfPath}
                  download="Varshini_D_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ivory-50 px-3.5 py-2 font-mono text-xs font-semibold text-obsidian-950 transition-colors hover:bg-signal"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={profile.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-2 font-mono text-xs text-ivory-200 transition-colors hover:border-cobalt-ice hover:text-ivory-50"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-2 font-mono text-xs text-ivory-200 transition-colors hover:border-signal hover:text-ivory-50"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-ivory-200 transition-colors hover:border-signal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Preview */}
            <div className="bg-white text-neutral-900 p-7 sm:p-10 text-sm leading-relaxed">
              <div id="resume-sheet-content">
                <div className="text-center border-b border-neutral-300 pb-4">
                  <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
                    {profile.name}
                  </h1>
                  <p className="sub mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-neutral-700">
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                      className="underline decoration-neutral-400 underline-offset-2 hover:text-neutral-950"
                    >
                      {profile.phone}
                    </a>
                    <span aria-hidden="true">|</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="underline decoration-neutral-400 underline-offset-2 hover:text-neutral-950"
                    >
                      {profile.email}
                    </a>
                    <span aria-hidden="true">|</span>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-neutral-400 underline-offset-2 hover:text-neutral-950"
                    >
                      LinkedIn
                    </a>
                    <span aria-hidden="true">|</span>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-neutral-400 underline-offset-2 hover:text-neutral-950"
                    >
                      GitHub
                    </a>
                  </p>
                </div>

                {/* Education */}
                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 mb-2.5">
                    Education
                  </h2>
                  <div className="space-y-2">
                    {education.map((edu) => (
                      <div
                        key={`${edu.institution}-${edu.degree}`}
                        className="row flex justify-between gap-4"
                      >
                        <div>
                          <div className="bold font-semibold">{edu.institution}</div>
                          <div className="text-xs text-neutral-700">
                            {edu.degree} – {edu.performance}
                          </div>
                        </div>
                        <div className="text-xs text-neutral-700 shrink-0">{edu.period}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internships */}
                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 mb-2.5">
                    Internships
                  </h2>
                  <div className="space-y-3">
                    {experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="row flex justify-between gap-4">
                          <div className="bold font-semibold">{exp.role}</div>
                          <div className="text-xs text-neutral-700">{exp.duration}</div>
                        </div>
                        <div className="italic text-xs text-neutral-700 mb-1">{exp.company}</div>
                        <ul className="list-disc pl-5 text-xs space-y-1 text-neutral-800">
                          {exp.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 mb-2.5">
                    Projects
                  </h2>
                  <div className="space-y-3">
                    {projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="bold font-semibold text-xs sm:text-sm">
                          {proj.title} – {proj.subtitle}
                        </div>
                        <ul className="list-disc pl-5 text-xs space-y-1 text-neutral-800 mt-1">
                          <li>
                            <span className="bold font-semibold">Objective:</span>{' '}
                            {proj.implementation}
                          </li>
                          <li>
                            <span className="bold font-semibold">Outcome:</span> {proj.outcome}
                          </li>
                          <li>
                            <span className="bold font-semibold">Tools:</span>{' '}
                            {proj.tools.join(', ')}
                          </li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Skills */}
                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 mb-2">
                    Technical Skills
                  </h2>
                  <div className="text-xs space-y-1 text-neutral-800">
                    <p>
                      <span className="bold font-semibold">Programming Languages:</span> Python
                    </p>
                    <p>
                      <span className="bold font-semibold">Frontend Development:</span> HTML, CSS,
                      JavaScript, React.js
                    </p>
                    <p>
                      <span className="bold font-semibold">Backend Development:</span> Node.js,
                      Express.js, PHP
                    </p>
                    <p>
                      <span className="bold font-semibold">Databases:</span> MongoDB, MySQL
                    </p>
                    <p>
                      <span className="bold font-semibold">Tools:</span> Git, VS Code
                    </p>
                    <p>
                      <span className="bold font-semibold">Soft Skills:</span>{' '}
                      {profile.softSkills.join(', ')}
                    </p>
                  </div>
                </div>

                {/* Certifications */}
                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 mb-2">
                    Certifications
                  </h2>
                  <ul className="list-disc pl-5 text-xs space-y-1 text-neutral-800">
                    {certifications.map((cert) => (
                      <li key={`${cert.name}-${cert.year}`}>
                        {cert.name} – {cert.issuer} | {cert.year}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Co-Curricular & Languages */}
                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 mb-2">
                    Co-Curricular Activities
                  </h2>
                  <ul className="list-disc pl-5 text-xs space-y-1 text-neutral-800">
                    {coCurricular.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 mb-2">
                    Languages
                  </h2>
                  <p className="text-xs text-neutral-800">{profile.languages.join(', ')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
