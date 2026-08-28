import { contactLine } from "./Preview.jsx";

function EditorialSection({ title, theme, children, last }) {
  return (
    <div className={last ? "" : "mb-8"}>
      <p className="text-center text-xs uppercase mb-3" style={{ letterSpacing: "3px", color: theme.accent, fontFamily: theme.display }}>
        {title}
      </p>
      {children}
    </div>
  );
}

export default function EditorialPreview({ theme, data, skills }) {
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
    <div className={`a4-page bg-white shadow-lg mx-auto px-16 py-14 ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      <div className={`mb-8 ${alignClass}`}>
        {data.photo && (
          <div className={`flex mb-4 ${justifyClass}`}>
            <img
              src={data.photo}
              alt={data.name || "Profile"}
              className="w-20 h-20 rounded-full object-cover border-2 shadow-sm"
              style={{ borderColor: theme.accent }}
            />
          </div>
        )}
        <h1 className="text-4xl mb-1" style={{ fontFamily: theme.display, fontWeight: 600, letterSpacing: "0.5px" }}>
          {data.name || "Your Name"}
        </h1>
        <p className="text-base italic mb-3" style={{ color: theme.accent, fontFamily: theme.display }}>
          {data.title}
        </p>
        <div className={`w-16 h-px mb-3 ${isCenter ? "mx-auto" : isRight ? "ml-auto mr-0" : "mr-auto ml-0"}`} style={{ background: theme.accent }} />
        <p className="text-xs" style={{ color: theme.sub }}>
          {contactLine(data)}
        </p>
      </div>

      {data.summary && (
        <p className={`text-sm leading-relaxed mb-9 ${alignClass}`} style={{ color: theme.ink }}>
          {data.summary}
        </p>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <EditorialSection title="Selected Projects" theme={theme}>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold" style={{ fontFamily: theme.display }}>
                  {proj.title}
                </h3>
                {proj.link && (
                  <span className="text-xs italic" style={{ color: theme.sub }}>{proj.link}</span>
                )}
              </div>
              {proj.description && (
                <p className="text-sm leading-relaxed mt-1" style={{ color: theme.ink }}>
                  {proj.description}
                </p>
              )}
            </div>
          ))}
        </EditorialSection>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <EditorialSection title="Experience" theme={theme}>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-5">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold" style={{ fontFamily: theme.display }}>
                  {exp.role}
                  {exp.company ? `, ${exp.company}` : ""}
                </h3>
                <span className="text-xs" style={{ color: theme.sub }}>
                  {exp.start} — {exp.end}
                </span>
              </div>
              <p className="text-sm leading-relaxed mt-1" style={{ color: theme.ink }}>
                {exp.description}
              </p>
            </div>
          ))}
        </EditorialSection>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <EditorialSection title="Education" theme={theme}>
          {data.education.map((edu) => (
            <div key={edu.id} className="flex items-baseline justify-between mb-2">
              <div>
                <span className="text-sm font-semibold" style={{ fontFamily: theme.display }}>
                  {edu.school}
                </span>
                {edu.degree && <span className="text-sm" style={{ color: theme.sub }}> — {edu.degree}</span>}
              </div>
              <span className="text-xs" style={{ color: theme.sub }}>
                {edu.start} — {edu.end}
              </span>
            </div>
          ))}
        </EditorialSection>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <EditorialSection title="Certifications" theme={theme}>
          <div className="text-center text-xs space-y-1" style={{ color: theme.ink }}>
            {data.certifications.map((cert) => (
              <p key={cert.id}>
                <span className="font-semibold">{cert.name}</span>
                {(cert.issuer || cert.year) && (
                  <span style={{ color: theme.sub }}> — {[cert.issuer, cert.year].filter(Boolean).join(", ")}</span>
                )}
              </p>
            ))}
          </div>
        </EditorialSection>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <EditorialSection title="Skills" theme={theme}>
          <p className="text-sm text-center" style={{ color: theme.ink }}>
            {skills.join("   \u00B7   ")}
          </p>
        </EditorialSection>
      )}

      {/* Languages & Awards */}
      {(data.languages || data.awards) && (
        <EditorialSection title="Additional" theme={theme} last>
          <div className="text-xs text-center space-y-1" style={{ color: theme.ink }}>
            {data.languages && <p><span className="font-semibold">Languages:</span> {data.languages}</p>}
            {data.awards && <p><span className="font-semibold">Honors:</span> {data.awards}</p>}
          </div>
        </EditorialSection>
      )}
    </div>
  );
}
