function SwissLabel({ theme, children }) {
  return (
    <p
      className="text-[11px] font-bold uppercase mb-3 pb-1"
      style={{ fontFamily: theme.display, letterSpacing: "1.5px", borderBottom: `2px solid ${theme.ink}` }}
    >
      {children}
    </p>
  );
}

export default function SwissPreview({ theme, data, skills }) {
  const sizeScale =
    data.fontSize === "compact"
      ? "text-[12px] leading-relaxed"
      : data.fontSize === "large"
      ? "text-[14.5px] leading-relaxed"
      : "text-[13.5px] leading-relaxed";

  return (
    <div
      className={`a4-page bg-white shadow-lg mx-auto grid grid-cols-[1fr_2.2fr] ${sizeScale}`}
      style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}
    >
      {/* Sidebar */}
      <div className="border-r border-neutral-200 px-7 py-12 bg-neutral-50/50">
        {data.photo && (
          <div className="mb-5">
            <img
              src={data.photo}
              alt={data.name || "Profile"}
              className="w-24 h-24 rounded-lg object-cover border-2 shadow-sm"
              style={{ borderColor: theme.ink }}
            />
          </div>
        )}

        <h1 className="text-2xl leading-tight mb-1 font-bold" style={{ fontFamily: theme.display }}>
          {data.name || "Your Name"}
        </h1>
        <p className="text-sm mb-7 font-medium" style={{ color: theme.accent }}>
          {data.title}
        </p>

        <SwissLabel theme={theme}>Contact</SwissLabel>
        <div className="text-xs leading-relaxed mb-6" style={{ color: theme.sub }}>
          {data.email && <div>{data.email}</div>}
          {data.phone && <div>{data.phone}</div>}
          {data.location && <div>{data.location}</div>}
          {data.website && <div>{data.website}</div>}
        </div>

        <SwissLabel theme={theme}>Education</SwissLabel>
        <div className="mb-6">
          {data.education && data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <p className="text-xs font-semibold">{edu.school}</p>
              <p className="text-xs" style={{ color: theme.sub }}>
                {edu.degree}
              </p>
              <p className="text-xs" style={{ color: theme.sub }}>
                {edu.start} — {edu.end}
              </p>
            </div>
          ))}
        </div>

        {data.certifications && data.certifications.length > 0 && (
          <>
            <SwissLabel theme={theme}>Certifications</SwissLabel>
            <div className="mb-6 text-xs space-y-2">
              {data.certifications.map((c) => (
                <div key={c.id}>
                  <p className="font-semibold">{c.name}</p>
                  <p style={{ color: theme.sub }}>{[c.issuer, c.year].filter(Boolean).join(" · ")}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {skills.length > 0 && (
          <>
            <SwissLabel theme={theme}>Skills</SwissLabel>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {skills.map((s, i) => (
                <span key={i} className="text-[10px] px-2 py-1 rounded-sm font-medium bg-neutral-200/60" style={{ color: theme.ink }}>
                  {s}
                </span>
              ))}
            </div>
          </>
        )}

        {(data.languages || data.awards) && (
          <>
            <SwissLabel theme={theme}>Additional</SwissLabel>
            <div className="text-xs space-y-1.5" style={{ color: theme.sub }}>
              {data.languages && <div><strong>Languages:</strong> {data.languages}</div>}
              {data.awards && <div><strong>Awards:</strong> {data.awards}</div>}
            </div>
          </>
        )}
      </div>

      {/* Main Column */}
      <div className="px-9 py-12">
        {data.summary && (
          <>
            <SwissLabel theme={theme}>Summary</SwissLabel>
            <p className="text-sm leading-relaxed mb-8" style={{ color: theme.ink }}>
              {data.summary}
            </p>
          </>
        )}

        {data.projects && data.projects.length > 0 && (
          <>
            <SwissLabel theme={theme}>Key Projects</SwissLabel>
            <div className="mb-8">
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-4 pl-3" style={{ borderLeft: `2px solid ${theme.accent}` }}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-sm font-bold" style={{ fontFamily: theme.display }}>
                      {proj.title}
                    </h3>
                    {proj.link && <span className="text-xs font-mono" style={{ color: theme.sub }}>{proj.link}</span>}
                  </div>
                  {proj.description && <p className="text-xs leading-relaxed mt-0.5" style={{ color: theme.ink }}>{proj.description}</p>}
                </div>
              ))}
            </div>
          </>
        )}

        {data.experience && data.experience.length > 0 && (
          <>
            <SwissLabel theme={theme}>Experience</SwissLabel>
            {data.experience.map((exp) => (
              <div key={exp.id} className="mb-5 pl-3.5" style={{ borderLeft: `2px solid ${theme.accent}` }}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-bold" style={{ fontFamily: theme.display }}>
                    {exp.role}
                  </h3>
                  <span className="text-xs" style={{ color: theme.sub }}>
                    {exp.start} — {exp.end}
                  </span>
                </div>
                <p className="text-xs font-medium mb-1" style={{ color: theme.accent }}>
                  {exp.company}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: theme.ink }}>
                  {exp.description}
                </p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
