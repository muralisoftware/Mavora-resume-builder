import { contactLine } from "./Preview.jsx";

function ProfessionalSection({ title, theme, children, last }) {
  return (
    <div className={last ? "" : "mb-5"}>
      <h2
        className="text-xs font-bold uppercase mb-2 pb-1"
        style={{ letterSpacing: "1px", color: theme.accent, borderBottom: `2px solid ${theme.accent}` }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function ProfessionalPreview({ theme, data, skills }) {
  const isCenter = data.textAlign === "center";
  const isRight = data.textAlign === "right";
  
  const sizeScale =
    data.fontSize === "compact"
      ? "text-[12px] leading-relaxed"
      : data.fontSize === "large"
      ? "text-[14.5px] leading-relaxed"
      : "text-[13.5px] leading-relaxed";

  const alignClass = isCenter ? "text-center" : isRight ? "text-right" : "text-left";

  return (
    <div className={`a4-page bg-white shadow-lg mx-auto px-14 py-14 ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      <div className={`mb-6 flex items-center gap-5 ${isCenter ? "flex-col text-center" : isRight ? "flex-row-reverse text-right" : "flex-row text-left"}`}>
        {data.photo && (
          <img
            src={data.photo}
            alt={data.name || "Profile"}
            className="w-20 h-20 rounded-full object-cover border-2 shadow-sm shrink-0"
            style={{ borderColor: theme.accent }}
          />
        )}
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-1">{data.name || "Your Name"}</h1>
          <p className="text-sm font-medium mb-2" style={{ color: theme.accent }}>
            {data.title}
          </p>
          <p className="text-xs" style={{ color: theme.sub }}>
            {contactLine(data)}
          </p>
        </div>
      </div>

      {data.summary && (
        <ProfessionalSection title="Summary" theme={theme}>
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </ProfessionalSection>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <ProfessionalSection title="Key Projects" theme={theme}>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-3.5">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold">{proj.title}</h3>
                {proj.link && (
                  <span className="text-xs text-neutral-500 font-medium">{proj.link}</span>
                )}
              </div>
              {proj.description && <p className="text-sm leading-relaxed mt-0.5">{proj.description}</p>}
            </div>
          ))}
        </ProfessionalSection>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <ProfessionalSection title="Work Experience" theme={theme}>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold">{exp.role}</h3>
                <span className="text-xs" style={{ color: theme.sub }}>
                  {exp.start} – {exp.end}
                </span>
              </div>
              <p className="text-xs font-semibold mb-1" style={{ color: theme.sub }}>
                {exp.company}
              </p>
              <p className="text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </ProfessionalSection>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <ProfessionalSection title="Education" theme={theme}>
          {data.education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline mb-1.5">
              <div>
                <span className="text-sm font-bold">{edu.school}</span>
                {edu.degree && <span className="text-sm"> — {edu.degree}</span>}
              </div>
              <span className="text-xs" style={{ color: theme.sub }}>
                {edu.start} – {edu.end}
              </span>
            </div>
          ))}
        </ProfessionalSection>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <ProfessionalSection title="Certifications" theme={theme}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {data.certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between">
                <span className="font-semibold">{cert.name}</span>
                <span style={{ color: theme.sub }}>{[cert.issuer, cert.year].filter(Boolean).join(", ")}</span>
              </div>
            ))}
          </div>
        </ProfessionalSection>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <ProfessionalSection title="Skills & Competencies" theme={theme}>
          <p className="text-sm leading-relaxed">{skills.join(" • ")}</p>
        </ProfessionalSection>
      )}

      {/* Languages & Awards */}
      {(data.languages || data.awards) && (
        <ProfessionalSection title="Additional Information" theme={theme} last>
          <div className="text-xs space-y-1">
            {data.languages && (
              <p>
                <strong className="font-semibold">Languages:</strong> {data.languages}
              </p>
            )}
            {data.awards && (
              <p>
                <strong className="font-semibold">Awards & Honors:</strong> {data.awards}
              </p>
            )}
          </div>
        </ProfessionalSection>
      )}
    </div>
  );
}
