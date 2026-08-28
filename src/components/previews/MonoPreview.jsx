function MonoBlock({ theme, tag, children, last }) {
  return (
    <div className={last ? "" : "mb-6"} style={{ borderLeft: "2px solid #E5E5E5", paddingLeft: "16px" }}>
      <p className="text-xs mb-2" style={{ fontFamily: theme.display, color: theme.sub }}>
        // {tag}
      </p>
      {children}
    </div>
  );
}

export default function MonoPreview({ theme, data, skills }) {
  const sizeScale =
    data.fontSize === "compact"
      ? "text-[12px] leading-relaxed"
      : data.fontSize === "large"
      ? "text-[14.5px] leading-relaxed"
      : "text-[13.5px] leading-relaxed";

  return (
    <div className={`a4-page bg-white shadow-lg mx-auto px-12 py-12 ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      <div className="mb-8 flex items-start gap-5">
        {data.photo && (
          <img
            src={data.photo}
            alt={data.name || "Profile"}
            className="w-20 h-20 rounded-md object-cover border-2 shadow-sm shrink-0"
            style={{ borderColor: theme.accent }}
          />
        )}
        <div className="flex-1">
          <p className="text-xs mb-1" style={{ fontFamily: theme.display, color: theme.sub }}>
            $ whoami
          </p>
          <h1 className="text-2xl mb-1 font-bold" style={{ fontFamily: theme.display }}>
            {data.name || "your_name"}
          </h1>
          <p className="text-sm mb-2 font-medium" style={{ color: theme.accent, fontFamily: theme.display }}>
            {data.title}
          </p>
          <p className="text-xs" style={{ color: theme.sub, fontFamily: theme.display }}>
            {[data.email, data.phone, data.location, data.website].filter(Boolean).join("  |  ")}
          </p>
        </div>
      </div>

      {data.summary && (
        <MonoBlock theme={theme} tag="summary">
          <p className="text-sm leading-relaxed">{data.summary}</p>
        </MonoBlock>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <MonoBlock theme={theme} tag="projects">
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-3.5">
              <p className="text-sm font-semibold" style={{ fontFamily: theme.display }}>
                {proj.title} {proj.link && <span style={{ color: theme.accent, fontWeight: 400 }}>[{proj.link}]</span>}
              </p>
              {proj.description && <p className="text-xs leading-relaxed mt-0.5">{proj.description}</p>}
            </div>
          ))}
        </MonoBlock>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <MonoBlock theme={theme} tag="experience">
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <p className="text-sm font-semibold" style={{ fontFamily: theme.display }}>
                {exp.role} <span style={{ color: theme.sub, fontWeight: 400 }}>@ {exp.company}</span>
              </p>
              <p className="text-xs mb-1" style={{ color: theme.accent, fontFamily: theme.display }}>
                {exp.start} → {exp.end}
              </p>
              <p className="text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </MonoBlock>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <MonoBlock theme={theme} tag="education">
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <p className="text-sm font-semibold">{edu.school}</p>
              <p className="text-xs" style={{ color: theme.sub }}>
                {edu.degree} · {edu.start}–{edu.end}
              </p>
            </div>
          ))}
        </MonoBlock>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <MonoBlock theme={theme} tag="certifications">
          <div className="text-xs space-y-1" style={{ fontFamily: theme.display }}>
            {data.certifications.map((c) => (
              <p key={c.id}>
                * {c.name} {c.issuer && `[${c.issuer}]`} {c.year && `(${c.year})`}
              </p>
            ))}
          </div>
        </MonoBlock>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <MonoBlock theme={theme} tag="skills">
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <span key={i} className="text-xs px-2 py-0.5 rounded-sm" style={{ fontFamily: theme.display, border: `1px solid ${theme.accent}`, color: theme.accent }}>
                {s}
              </span>
            ))}
          </div>
        </MonoBlock>
      )}

      {/* Languages & Awards */}
      {(data.languages || data.awards) && (
        <MonoBlock theme={theme} tag="additional" last>
          <div className="text-xs space-y-1" style={{ fontFamily: theme.display, color: theme.sub }}>
            {data.languages && <p>// lang: {data.languages}</p>}
            {data.awards && <p>// awards: {data.awards}</p>}
          </div>
        </MonoBlock>
      )}
    </div>
  );
}
