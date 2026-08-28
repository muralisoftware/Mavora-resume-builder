import { contactLine } from "./Preview.jsx";

function MinimalSection({ title, children, last }) {
  return (
    <div className={last ? "" : "mb-7"}>
      <h2 className="text-[11px] font-bold uppercase tracking-[2px] text-neutral-400 mb-3">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function MinimalPreview({ theme, data, skills }) {
  const isCenter = data.textAlign === "center";
  const isRight = data.textAlign === "right";

  const sizeScale =
    data.fontSize === "compact"
      ? "text-[12px] leading-relaxed"
      : data.fontSize === "large"
      ? "text-[14.5px] leading-relaxed"
      : "text-[13.5px] leading-relaxed";

  const alignClass = isCenter ? "text-center" : isRight ? "text-right" : "text-left";
  const justifyClass = isCenter ? "justify-center" : isRight ? "justify-end" : "justify-start";

  return (
    <div className={`a4-page bg-white shadow-lg mx-auto px-16 py-16 ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      {/* Header */}
      <div className={`mb-10 ${alignClass}`}>
        {data.photo && (
          <div className={`flex mb-4 ${justifyClass}`}>
            <img
              src={data.photo}
              alt={data.name || "Profile"}
              className="w-16 h-16 rounded-full object-cover border border-neutral-300"
            />
          </div>
        )}
        <h1 className="text-3xl font-light tracking-tight mb-1 text-neutral-900" style={{ fontFamily: theme.display }}>
          {data.name || "Your Name"}
        </h1>
        <p className="text-sm font-medium mb-3 text-neutral-500" style={{ letterSpacing: "0.5px" }}>
          {data.title}
        </p>
        <p className="text-xs text-neutral-400 tracking-wide">
          {contactLine(data)}
        </p>
      </div>

      {data.summary && (
        <div className="mb-8 max-w-2xl">
          <p className="text-sm leading-relaxed text-neutral-600">{data.summary}</p>
        </div>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <MinimalSection title="Projects">
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-semibold text-neutral-900">{proj.title}</span>
                {proj.link && <span className="text-xs text-neutral-400 font-mono">{proj.link}</span>}
              </div>
              {proj.description && <p className="text-xs text-neutral-600 leading-relaxed mt-0.5">{proj.description}</p>}
            </div>
          ))}
        </MinimalSection>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <MinimalSection title="Experience">
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-5">
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-medium text-neutral-900">{exp.role} <span className="text-neutral-400 font-normal">/ {exp.company}</span></span>
                <span className="text-xs text-neutral-400">{exp.start} — {exp.end}</span>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed mt-1">{exp.description}</p>
            </div>
          ))}
        </MinimalSection>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <MinimalSection title="Education">
          {data.education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline mb-2 text-sm">
              <div>
                <span className="font-medium text-neutral-900">{edu.school}</span>
                {edu.degree && <span className="text-neutral-500"> — {edu.degree}</span>}
              </div>
              <span className="text-xs text-neutral-400">{edu.start} — {edu.end}</span>
            </div>
          ))}
        </MinimalSection>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <MinimalSection title="Certifications">
          <div className="text-xs text-neutral-600 space-y-1">
            {data.certifications.map((c) => (
              <div key={c.id} className="flex justify-between">
                <span>{c.name}</span>
                <span className="text-neutral-400">{[c.issuer, c.year].filter(Boolean).join(", ")}</span>
              </div>
            ))}
          </div>
        </MinimalSection>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <MinimalSection title="Skills">
          <p className="text-xs text-neutral-700 tracking-wide">{skills.join("  /  ")}</p>
        </MinimalSection>
      )}

      {/* Additional */}
      {(data.languages || data.awards) && (
        <MinimalSection title="More" last>
          <div className="text-xs text-neutral-600 space-y-1">
            {data.languages && <p><span className="text-neutral-900 font-medium">Languages:</span> {data.languages}</p>}
            {data.awards && <p><span className="text-neutral-900 font-medium">Awards:</span> {data.awards}</p>}
          </div>
        </MinimalSection>
      )}
    </div>
  );
}
