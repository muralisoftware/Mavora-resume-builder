import { contactLine } from "./Preview.jsx";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

function NordicHeading({ title, theme }) {
  return (
    <h2
      className="text-xs font-bold uppercase tracking-wider mb-3 pb-1 border-b"
      style={{ color: theme.accent, borderColor: "rgba(13, 148, 136, 0.2)", fontFamily: theme.display }}
    >
      {title}
    </h2>
  );
}

export default function NordicPreview({ theme, data, skills }) {
  const sizeScale =
    data.fontSize === "compact"
      ? "text-[12px] leading-relaxed"
      : data.fontSize === "large"
      ? "text-[14.5px] leading-relaxed"
      : "text-[13.5px] leading-relaxed";

  return (
    <div className={`a4-page bg-white shadow-lg mx-auto ${sizeScale}`} style={{ background: theme.paper, color: theme.ink, fontFamily: theme.body }}>
      {/* Top Split Header */}
      <div className="bg-[#F0FDFA] border-b border-[#CCFBF1] px-12 py-8 flex items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          {data.photo && (
            <img
              src={data.photo}
              alt={data.name || "Profile"}
              className="w-20 h-20 rounded-xl object-cover border-2 shadow-sm shrink-0"
              style={{ borderColor: theme.accent }}
            />
          )}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#134E4A]" style={{ fontFamily: theme.display }}>
              {data.name || "Your Name"}
            </h1>
            <p className="text-sm font-semibold tracking-wide" style={{ color: theme.accent }}>
              {data.title}
            </p>
          </div>
        </div>

        <div className="text-xs space-y-1 text-right text-[#115E59]">
          {data.email && <div className="flex items-center justify-end gap-1.5"><Mail size={12} />{data.email}</div>}
          {data.phone && <div className="flex items-center justify-end gap-1.5"><Phone size={12} />{data.phone}</div>}
          {data.location && <div className="flex items-center justify-end gap-1.5"><MapPin size={12} />{data.location}</div>}
          {data.website && <div className="flex items-center justify-end gap-1.5"><Globe size={12} />{data.website}</div>}
        </div>
      </div>

      <div className="px-12 py-8 grid grid-cols-[1.9fr_1.1fr] gap-8">
        {/* Left / Main */}
        <div>
          {data.summary && (
            <div className="mb-6">
              <NordicHeading title="Summary" theme={theme} />
              <p className="text-sm leading-relaxed text-neutral-700">{data.summary}</p>
            </div>
          )}

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <div className="mb-6">
              <NordicHeading title="Featured Projects" theme={theme} />
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-4">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-bold text-[#134E4A]">{proj.title}</h3>
                    {proj.link && <span className="text-xs font-mono text-[#0D9488]">{proj.link}</span>}
                  </div>
                  {proj.description && <p className="text-xs text-neutral-600 mt-0.5">{proj.description}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Experience */}
          {data.experience && data.experience.length > 0 && (
            <div className="mb-6">
              <NordicHeading title="Professional Experience" theme={theme} />
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-5">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-bold text-[#134E4A]">{exp.role}</h3>
                    <span className="text-xs text-neutral-500 font-medium">{exp.start} — {exp.end}</span>
                  </div>
                  <p className="text-xs font-semibold mb-1" style={{ color: theme.accent }}>{exp.company}</p>
                  <p className="text-sm leading-relaxed text-neutral-700">{exp.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="border-l border-neutral-200 pl-8">
          {/* Education */}
          {data.education && data.education.length > 0 && (
            <div className="mb-6">
              <NordicHeading title="Education" theme={theme} />
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-3 text-xs">
                  <p className="font-bold text-neutral-900">{edu.school}</p>
                  <p className="text-neutral-600">{edu.degree}</p>
                  <p className="text-neutral-400">{edu.start} — {edu.end}</p>
                </div>
              ))}
            </div>
          )}

          {/* Certifications */}
          {data.certifications && data.certifications.length > 0 && (
            <div className="mb-6">
              <NordicHeading title="Certifications" theme={theme} />
              <div className="text-xs space-y-2">
                {data.certifications.map((c) => (
                  <div key={c.id}>
                    <p className="font-semibold text-neutral-900">{c.name}</p>
                    <p className="text-neutral-500">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div className="mb-6">
              <NordicHeading title="Skills" theme={theme} />
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s, i) => (
                  <span key={i} className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#CCFBF1] text-[#115E59]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Additional */}
          {(data.languages || data.awards) && (
            <div>
              <NordicHeading title="Additional" theme={theme} />
              <div className="text-xs space-y-2 text-neutral-600">
                {data.languages && <div><strong className="text-neutral-800">Languages:</strong><br />{data.languages}</div>}
                {data.awards && <div><strong className="text-neutral-800">Awards:</strong><br />{data.awards}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
