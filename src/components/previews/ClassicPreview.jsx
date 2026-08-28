import { contactLine } from "./Preview.jsx";

function ClassicSection({ title, children, last }) {
  return (
    <div className={last ? "" : "mb-6"}>
      <h2 className="text-xs font-bold uppercase mb-2 pb-1" style={{ letterSpacing: "1.5px", borderBottom: "1px solid #999" }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function ClassicPreview({ theme, data, skills }) {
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
    <div className={`a4-page bg-white shadow-lg mx-auto px-14 py-14 ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      <div className={`mb-6 ${alignClass}`}>
        {data.photo && (
          <div className={`flex mb-3 ${justifyClass}`}>
            <img
              src={data.photo}
              alt={data.name || "Profile"}
              className="w-20 h-20 rounded-full object-cover border-2 shadow-sm"
              style={{ borderColor: theme.ink }}
            />
          </div>
        )}
        <h1 className="text-3xl font-bold uppercase mb-1" style={{ letterSpacing: "2px" }}>
          {data.name || "Your Name"}
        </h1>
        <p className="text-sm mb-2 font-medium">{data.title}</p>
        <p className="text-xs" style={{ color: theme.sub }}>
          {contactLine(data)}
        </p>
      </div>
      <hr className="border-t-2 border-neutral-800 mb-6" />

      {data.summary && <p className={`text-sm leading-relaxed mb-6 ${alignClass}`}>{data.summary}</p>}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <ClassicSection title="Key Projects">
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold">{proj.title}</h3>
                {proj.link && <span className="text-xs italic" style={{ color: theme.sub }}>{proj.link}</span>}
              </div>
              {proj.description && <p className="text-sm leading-relaxed">{proj.description}</p>}
            </div>
          ))}
        </ClassicSection>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <ClassicSection title="Professional Experience">
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold">{exp.role}</h3>
                <span className="text-xs">
                  {exp.start} – {exp.end}
                </span>
              </div>
              <p className="text-sm italic mb-1">{exp.company}</p>
              <p className="text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </ClassicSection>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <ClassicSection title="Education">
          {data.education.map((edu) => (
            <div key={edu.id} className="flex justify-between items-baseline mb-2">
              <div>
                <span className="text-sm font-bold">{edu.school}</span>
                {edu.degree && <span className="text-sm italic"> — {edu.degree}</span>}
              </div>
              <span className="text-xs">
                {edu.start} – {edu.end}
              </span>
            </div>
          ))}
        </ClassicSection>
      )}

      {/* Certifications */}
      {data.certifications && data.certifications.length > 0 && (
        <ClassicSection title="Certifications">
          <div className="text-xs space-y-1.5">
            {data.certifications.map((c) => (
              <div key={c.id} className="flex justify-between">
                <span className="font-semibold">{c.name}</span>
                <span className="italic" style={{ color: theme.sub }}>{[c.issuer, c.year].filter(Boolean).join(", ")}</span>
              </div>
            ))}
          </div>
        </ClassicSection>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <ClassicSection title="Skills">
          <p className="text-sm">{skills.join(", ")}</p>
        </ClassicSection>
      )}

      {/* Languages & Awards */}
      {(data.languages || data.awards) && (
        <ClassicSection title="Additional Information" last>
          <div className="text-xs space-y-1">
            {data.languages && <p><strong>Languages:</strong> {data.languages}</p>}
            {data.awards && <p><strong>Honors & Awards:</strong> {data.awards}</p>}
          </div>
        </ClassicSection>
      )}
    </div>
  );
}
