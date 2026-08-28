import { contactLine } from "./Preview.jsx";
import { Mail, Phone, MapPin, Globe, Briefcase, GraduationCap, Award, FolderGit2 } from "lucide-react";

function ExecutiveSection({ title, icon: Icon, theme, children, last }) {
  return (
    <div className={last ? "" : "mb-6"}>
      <div className="flex items-center gap-2.5 mb-3 border-b-2 pb-1" style={{ borderColor: theme.accent }}>
        {Icon && <Icon size={14} style={{ color: theme.accent }} />}
        <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: theme.ink, fontFamily: theme.display }}>
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

export default function ExecutivePreview({ theme, data, skills }) {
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
    <div className={`a4-page bg-white shadow-lg mx-auto ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      {/* Header Slate Banner */}
      <div className="bg-[#0F172A] text-white px-12 py-9">
        <div className={`flex items-center gap-6 ${isCenter ? "flex-col text-center" : isRight ? "flex-row-reverse text-right" : "flex-row text-left"}`}>
          {data.photo && (
            <img
              src={data.photo}
              alt={data.name || "Profile"}
              className="w-20 h-20 rounded-full object-cover border-2 shadow-md shrink-0"
              style={{ borderColor: theme.accent }}
            />
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-wide mb-1 text-white" style={{ fontFamily: theme.display }}>
              {data.name || "Your Name"}
            </h1>
            <p className="text-sm font-medium tracking-wider uppercase mb-3" style={{ color: theme.accent }}>
              {data.title}
            </p>
            <div className={`flex flex-wrap items-center gap-y-1.5 gap-x-5 text-xs text-neutral-300 ${justifyClass}`}>
              {data.email && <span className="flex items-center gap-1.5"><Mail size={12} style={{ color: theme.accent }} />{data.email}</span>}
              {data.phone && <span className="flex items-center gap-1.5"><Phone size={12} style={{ color: theme.accent }} />{data.phone}</span>}
              {data.location && <span className="flex items-center gap-1.5"><MapPin size={12} style={{ color: theme.accent }} />{data.location}</span>}
              {data.website && <span className="flex items-center gap-1.5"><Globe size={12} style={{ color: theme.accent }} />{data.website}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="px-12 py-8">
        {data.summary && (
          <div className="mb-6 bg-neutral-50 p-4 rounded-md border-l-4" style={{ borderColor: theme.accent }}>
            <p className="text-sm leading-relaxed text-neutral-700 italic">{data.summary}</p>
          </div>
        )}

        {/* Experience */}
        {data.experience && data.experience.length > 0 && (
          <ExecutiveSection title="Executive Experience" icon={Briefcase} theme={theme}>
            {data.experience.map((exp) => (
              <div key={exp.id} className="mb-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-bold" style={{ color: theme.ink }}>{exp.role}</h3>
                  <span className="text-xs font-medium" style={{ color: theme.sub }}>{exp.start} — {exp.end}</span>
                </div>
                <p className="text-xs font-semibold mb-1" style={{ color: theme.accent }}>{exp.company}</p>
                <p className="text-sm leading-relaxed text-neutral-700">{exp.description}</p>
              </div>
            ))}
          </ExecutiveSection>
        )}

        {/* Projects */}
        {data.projects && data.projects.length > 0 && (
          <ExecutiveSection title="Key Initiatives & Projects" icon={FolderGit2} theme={theme}>
            {data.projects.map((proj) => (
              <div key={proj.id} className="mb-3.5">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-bold" style={{ color: theme.ink }}>{proj.title}</h3>
                  {proj.link && <span className="text-xs font-mono" style={{ color: theme.accent }}>{proj.link}</span>}
                </div>
                {proj.description && <p className="text-sm leading-relaxed text-neutral-700 mt-0.5">{proj.description}</p>}
              </div>
            ))}
          </ExecutiveSection>
        )}

        {/* Education & Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          {data.education && data.education.length > 0 && (
            <ExecutiveSection title="Education" icon={GraduationCap} theme={theme}>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <p className="text-sm font-bold">{edu.school}</p>
                  <p className="text-xs text-neutral-600">{edu.degree}</p>
                  <p className="text-xs" style={{ color: theme.sub }}>{edu.start} — {edu.end}</p>
                </div>
              ))}
            </ExecutiveSection>
          )}

          {data.certifications && data.certifications.length > 0 && (
            <ExecutiveSection title="Certifications" icon={Award} theme={theme}>
              {data.certifications.map((c) => (
                <div key={c.id} className="mb-2 text-xs">
                  <p className="font-bold text-neutral-800">{c.name}</p>
                  <p style={{ color: theme.sub }}>{[c.issuer, c.year].filter(Boolean).join(" · ")}</p>
                </div>
              ))}
            </ExecutiveSection>
          )}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <ExecutiveSection title="Core Competencies" theme={theme}>
            <div className="flex flex-wrap gap-2">
              {skills.map((s, i) => (
                <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded bg-[#0F172A]/5 border border-[#0F172A]/15 text-[#0F172A]">
                  {s}
                </span>
              ))}
            </div>
          </ExecutiveSection>
        )}

        {/* Additional */}
        {(data.languages || data.awards) && (
          <ExecutiveSection title="Languages & Honors" theme={theme} last>
            <div className="text-xs space-y-1 text-neutral-700">
              {data.languages && <p><strong className="text-neutral-900">Languages:</strong> {data.languages}</p>}
              {data.awards && <p><strong className="text-neutral-900">Honors:</strong> {data.awards}</p>}
            </div>
          </ExecutiveSection>
        )}
      </div>
    </div>
  );
}
