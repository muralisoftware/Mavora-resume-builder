import { contactLine } from "./Preview.jsx";
import { Sparkles, Star } from "lucide-react";

function CreativeSection({ title, theme, children, last }) {
  return (
    <div className={last ? "" : "mb-6"}>
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.accent }} />
        <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-800" style={{ fontFamily: theme.display }}>
          {title}
        </h2>
        <div className="flex-1 h-px bg-neutral-200" />
      </div>
      {children}
    </div>
  );
}

export default function CreativePreview({ theme, data, skills }) {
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
    <div className={`a4-page bg-white shadow-lg mx-auto px-14 py-12 ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      {/* Top Banner Box */}
      <div className={`mb-8 p-6 rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-white border border-purple-100 flex items-center gap-6 ${isCenter ? "flex-col text-center" : isRight ? "flex-row-reverse text-right" : "flex-row text-left"}`}>
        {data.photo && (
          <img
            src={data.photo}
            alt={data.name || "Profile"}
            className="w-20 h-20 rounded-2xl object-cover border-2 shadow-md shrink-0 ring-4 ring-purple-100"
            style={{ borderColor: theme.accent }}
          />
        )}
        <div className="flex-1">
          <div className={`flex items-center gap-2 mb-1 ${justifyClass}`}>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900" style={{ fontFamily: theme.display }}>
              {data.name || "Your Name"}
            </h1>
            <Sparkles size={16} className="text-purple-600" />
          </div>
          <p className="text-sm font-semibold tracking-wide text-purple-700 mb-2">
            {data.title}
          </p>
          <p className="text-xs text-neutral-500">
            {contactLine(data)}
          </p>
        </div>
      </div>

      {data.summary && (
        <div className="mb-6">
          <p className={`text-sm leading-relaxed text-neutral-700 ${alignClass}`}>{data.summary}</p>
        </div>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <CreativeSection title="Selected Works & Projects" theme={theme}>
          <div className="grid grid-cols-1 gap-3">
            {data.projects.map((proj) => (
              <div key={proj.id} className="p-3.5 rounded-xl bg-purple-50/40 border border-purple-100/80">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-bold text-neutral-900" style={{ fontFamily: theme.display }}>{proj.title}</h3>
                  {proj.link && <span className="text-xs text-purple-600 font-medium">{proj.link}</span>}
                </div>
                {proj.description && <p className="text-xs text-neutral-600 mt-1">{proj.description}</p>}
              </div>
            ))}
          </div>
        </CreativeSection>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <CreativeSection title="Experience History" theme={theme}>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4 pl-3 relative border-l-2" style={{ borderColor: theme.accent }}>
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-bold text-neutral-900" style={{ fontFamily: theme.display }}>{exp.role}</h3>
                <span className="text-xs text-neutral-500 font-medium">{exp.start} — {exp.end}</span>
              </div>
              <p className="text-xs font-semibold text-purple-700 mb-1">{exp.company}</p>
              <p className="text-sm leading-relaxed text-neutral-700">{exp.description}</p>
            </div>
          ))}
        </CreativeSection>
      )}

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        {data.education && data.education.length > 0 && (
          <CreativeSection title="Education" theme={theme}>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-2 text-xs">
                <p className="font-bold text-neutral-900">{edu.school}</p>
                <p className="text-neutral-600">{edu.degree}</p>
                <p className="text-neutral-400">{edu.start} — {edu.end}</p>
              </div>
            ))}
          </CreativeSection>
        )}

        {data.certifications && data.certifications.length > 0 && (
          <CreativeSection title="Certifications" theme={theme}>
            <div className="text-xs space-y-1.5">
              {data.certifications.map((c) => (
                <div key={c.id}>
                  <p className="font-semibold text-neutral-800">{c.name}</p>
                  <p className="text-neutral-500">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>
                </div>
              ))}
            </div>
          </CreativeSection>
        )}
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <CreativeSection title="Skills & Superpowers" theme={theme}>
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <span key={i} className="text-xs font-medium px-3 py-1 rounded-lg bg-purple-100/70 text-purple-900 border border-purple-200">
                {s}
              </span>
            ))}
          </div>
        </CreativeSection>
      )}

      {/* Additional */}
      {(data.languages || data.awards) && (
        <CreativeSection title="Recognition & Languages" theme={theme} last>
          <div className="text-xs space-y-1 text-neutral-700">
            {data.languages && <p><strong className="text-neutral-900">Languages:</strong> {data.languages}</p>}
            {data.awards && <p><strong className="text-neutral-900">Awards:</strong> {data.awards}</p>}
          </div>
        </CreativeSection>
      )}
    </div>
  );
}
