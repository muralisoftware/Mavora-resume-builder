import { contactLine } from "./Preview.jsx";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

function MavoraSection({ title, theme, children, last }) {
  return (
    <div className={last ? "" : "mb-6"}>
      <div className="flex items-center gap-3 mb-3">
        <h2
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: theme.ink, fontFamily: theme.display }}
        >
          {title}
        </h2>
        <div className="flex-1 h-[1.5px]" style={{ background: `linear-gradient(to right, ${theme.accent}, transparent)` }} />
      </div>
      {children}
    </div>
  );
}

export default function MavoraPreview({ theme, data, skills }) {
  const isCenter = data.textAlign === "center";
  const isRight = data.textAlign === "right";
  
  // Font scale adjustments
  const sizeScale =
    data.fontSize === "compact"
      ? "text-[12px] leading-relaxed"
      : data.fontSize === "large"
      ? "text-[14.5px] leading-relaxed"
      : "text-[13.5px] leading-relaxed";

  const alignClass = isCenter ? "text-center" : isRight ? "text-right" : "text-left";
  const justifyClass = isCenter ? "justify-center" : isRight ? "justify-end" : "justify-start";

  return (
    <div
      className={`a4-page bg-white shadow-lg mx-auto ${sizeScale}`}
      style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}
    >
      {/* Top Banner with Brand Accent Bar */}
      <div className="h-2 w-full" style={{ background: `linear-gradient(90deg, #0A192F 0%, ${theme.accent} 50%, #0A192F 100%)` }} />

      <div className="px-12 py-10">
        {/* Header section with profile photo, brand insignia & name */}
        <div className={`flex items-center gap-6 border-b pb-6 mb-6 ${isCenter ? "flex-col text-center" : isRight ? "flex-row-reverse text-right" : "flex-row text-left"}`} style={{ borderColor: "#E2E8F0" }}>
          
          {/* User Profile Photo if uploaded */}
          {data.photo && (
            <img
              src={data.photo}
              alt={data.name || "Profile"}
              className="w-20 h-20 rounded-full object-cover border-2 shadow-sm shrink-0"
              style={{ borderColor: theme.accent }}
            />
          )}

          <div className="flex-1">
            <h1
              className="text-3xl font-bold tracking-tight mb-1"
              style={{ fontFamily: theme.display, color: "#0A192F" }}
            >
              {data.name || "Your Name"}
            </h1>
            <p className="text-base font-medium mb-2.5" style={{ color: theme.accent }}>
              {data.title}
            </p>
            <div className={`flex flex-wrap items-center gap-y-1 gap-x-4 text-xs ${justifyClass}`} style={{ color: theme.sub }}>
              {data.email && (
                <span className="flex items-center gap-1">
                  <Mail size={12} style={{ color: theme.accent }} /> {data.email}
                </span>
              )}
              {data.phone && (
                <span className="flex items-center gap-1">
                  <Phone size={12} style={{ color: theme.accent }} /> {data.phone}
                </span>
              )}
              {data.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={12} style={{ color: theme.accent }} /> {data.location}
                </span>
              )}
              {data.website && (
                <span className="flex items-center gap-1">
                  <Globe size={12} style={{ color: theme.accent }} /> {data.website}
                </span>
              )}
            </div>
          </div>

          {!isCenter && !data.photo && (
            <div className="flex flex-col items-end">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-12 h-12 object-contain rounded-lg border border-neutral-100 shadow-sm"
              />
            </div>
          )}
        </div>

        {/* Summary */}
        {data.summary && (
          <MavoraSection title="Professional Summary" theme={theme}>
            <p className="text-sm leading-relaxed" style={{ color: "#334155" }}>
              {data.summary}
            </p>
          </MavoraSection>
        )}

        {/* Experience */}
        <MavoraSection title="Work Experience" theme={theme}>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4 pl-3.5 relative" style={{ borderLeft: `2px solid ${theme.accent}` }}>
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-bold" style={{ fontFamily: theme.display, color: "#0A192F" }}>
                  {exp.role}
                </h3>
                <span className="text-xs font-medium" style={{ color: theme.sub }}>
                  {exp.start} — {exp.end}
                </span>
              </div>
              <p className="text-xs font-semibold mb-1" style={{ color: theme.accent }}>
                {exp.company}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "#334155" }}>
                {exp.description}
              </p>
            </div>
          ))}
        </MavoraSection>

        {/* Projects */}
        {data.projects && data.projects.length > 0 && (
          <MavoraSection title="Key Projects" theme={theme}>
            {data.projects.map((proj) => (
              <div key={proj.id} className="mb-3.5 pl-3.5" style={{ borderLeft: `2px solid ${theme.accent}` }}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-bold" style={{ fontFamily: theme.display, color: "#0A192F" }}>
                    {proj.title}
                  </h3>
                  {proj.link && (
                    <span className="text-xs font-medium text-neutral-500 hover:underline">
                      {proj.link}
                    </span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-sm leading-relaxed mt-0.5" style={{ color: "#334155" }}>
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </MavoraSection>
        )}

        {/* Education & Certifications */}
        <MavoraSection title="Education & Certifications" theme={theme}>
          {data.education && data.education.map((edu) => (
            <div key={edu.id} className="flex items-baseline justify-between mb-2">
              <div>
                <span className="text-sm font-semibold" style={{ fontFamily: theme.display, color: "#0A192F" }}>
                  {edu.school}
                </span>
                {edu.degree && <span className="text-sm" style={{ color: theme.sub }}> — {edu.degree}</span>}
              </div>
              <span className="text-xs font-medium" style={{ color: theme.sub }}>
                {edu.start} — {edu.end}
              </span>
            </div>
          ))}
          {data.certifications && data.certifications.length > 0 && (
            <div className="mt-3 pt-2 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="text-xs">
                  <span className="font-semibold text-[#0A192F]">{cert.name}</span>
                  {(cert.issuer || cert.year) && (
                    <span className="text-neutral-500"> ({[cert.issuer, cert.year].filter(Boolean).join(", ")})</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </MavoraSection>

        {/* Skills */}
        <MavoraSection title="Skills & Competencies" theme={theme}>
          <div className="flex flex-wrap gap-2 pt-1">
            {skills.map((s, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-md font-medium"
                style={{
                  backgroundColor: "rgba(10, 25, 47, 0.05)",
                  color: "#0A192F",
                  border: `1px solid rgba(197, 147, 64, 0.35)`,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </MavoraSection>

        {/* Languages & Awards */}
        {(data.languages || data.awards) && (
          <MavoraSection title="Additional Information" theme={theme} last>
            <div className="text-xs space-y-1.5" style={{ color: "#334155" }}>
              {data.languages && (
                <p>
                  <strong className="text-[#0A192F]">Languages:</strong> {data.languages}
                </p>
              )}
              {data.awards && (
                <p>
                  <strong className="text-[#0A192F]">Awards & Honors:</strong> {data.awards}
                </p>
              )}
            </div>
          </MavoraSection>
        )}
      </div>
    </div>
  );
}
