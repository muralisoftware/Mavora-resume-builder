import { useRef } from "react";
import { Plus, Trash2, Check, FileDown, FileUp, RotateCcw, Image, AlignLeft, AlignCenter, AlignRight, Type } from "lucide-react";
import Field from "./Field.jsx";
import Preview from "./previews/Preview.jsx";
import { THEMES } from "../data/themes.js";
import { DEFAULT_DATA, EMPTY_DATA } from "../data/defaultData.js";

const FONT_OPTIONS = [
  { id: "default", label: "Theme Default", font: "inherit" },
  { id: "inter", label: "Inter", font: "'Inter', sans-serif" },
  { id: "space", label: "Space Grotesk", font: "'Space Grotesk', sans-serif" },
  { id: "outfit", label: "Outfit Modern", font: "'Outfit', sans-serif" },
  { id: "jakarta", label: "Plus Jakarta", font: "'Plus Jakarta Sans', sans-serif" },
  { id: "playfair", label: "Playfair Serif", font: "'Playfair Display', serif" },
  { id: "lora", label: "Lora Elegant", font: "'Lora', serif" },
  { id: "mono", label: "JetBrains Mono", font: "'JetBrains Mono', monospace" },
];

export default function BuilderPage({
  themeId,
  setThemeId,
  data,
  setData,
  updateExp,
  addExp,
  removeExp,
  updateEdu,
  addEdu,
  removeEdu,
  updateProj,
  addProj,
  removeProj,
  updateCert,
  addCert,
  removeCert,
  set,
}) {
  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);
  const theme = THEMES.find((t) => t.id === themeId);

  const handlePhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      alert("Image size should be less than 3MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setData((d) => ({ ...d, photo: reader.result }));
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemovePhoto = () => setData((d) => ({ ...d, photo: "" }));

  const handleExport = () => {
    const payload = JSON.stringify({ themeId, data }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(data.name || "resume").replace(/\s+/g, "_").toLowerCase()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => fileInputRef.current && fileInputRef.current.click();

  const handleImportFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed.data) setData(parsed.data);
        if (parsed.themeId) setThemeId(parsed.themeId);
      } catch (err) {
        alert("That file couldn't be read as resume JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    if (confirm("Load the blank template? This clears your current entries.")) {
      setData(EMPTY_DATA);
    }
  };

  const handleSample = () => setData(DEFAULT_DATA);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-6 p-4 sm:p-6 max-w-[1400px] mx-auto w-full">
      {/* -------- FORM -------- */}
      <div className="no-print bg-white rounded-xl border border-neutral-200 p-4 sm:p-5 h-fit shadow-sm lg:sticky lg:top-20">
        
        {/* Style Selection */}
        <div className="mb-5">
          <span className="block text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">Resume Layout Style</span>
          <div className="grid grid-cols-2 gap-2">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setThemeId(t.id)}
                className={`relative text-left rounded-md border px-3 py-2 transition-colors ${
                  themeId === t.id ? "border-neutral-900 bg-neutral-50" : "border-neutral-200 hover:border-neutral-400"
                }`}
              >
                {themeId === t.id && <Check size={14} className="absolute top-2 right-2 text-neutral-900" />}
                <div className="text-sm font-semibold" style={{ fontFamily: t.display }}>
                  {t.label}
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 leading-snug pr-4">{t.blurb}</div>
              </button>
            ))}
          </div>
        </div>

        <hr className="border-neutral-200 my-4" />

        {/* Typography & Formatting Controls */}
        <div className="mb-5">
          <span className="block text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-3">Typography & Alignment</span>
          
          {/* Font Style */}
          <div className="mb-3">
            <label className="block text-xs font-medium text-neutral-700 mb-1 flex items-center gap-1">
              <Type size={13} /> Font Style
            </label>
            <select
              value={data.fontStyle || "default"}
              onChange={(e) => set("fontStyle")(e.target.value)}
              className="w-full text-xs bg-neutral-50 border border-neutral-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-neutral-900 focus:outline-none"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.id} value={f.id} style={{ fontFamily: f.font }}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {/* Font Size & Text Alignment Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Font Size */}
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Font Size</label>
              <div className="grid grid-cols-3 gap-1 bg-neutral-100 p-1 rounded-md border border-neutral-200">
                {[
                  { id: "compact", label: "Small" },
                  { id: "normal", label: "Med" },
                  { id: "large", label: "Large" },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => set("fontSize")(s.id)}
                    className={`text-[11px] py-1 font-medium rounded transition-all ${
                      (data.fontSize || "normal") === s.id
                        ? "bg-white text-neutral-900 shadow-sm font-semibold"
                        : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Text Alignment */}
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Header Alignment</label>
              <div className="grid grid-cols-3 gap-1 bg-neutral-100 p-1 rounded-md border border-neutral-200">
                {[
                  { id: "left", icon: AlignLeft, title: "Left" },
                  { id: "center", icon: AlignCenter, title: "Center" },
                  { id: "right", icon: AlignRight, title: "Right" },
                ].map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    title={a.title}
                    onClick={() => set("textAlign")(a.id)}
                    className={`flex items-center justify-center py-1 rounded transition-all ${
                      (data.textAlign || "left") === a.id
                        ? "bg-white text-neutral-900 shadow-sm"
                        : "text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    <a.icon size={14} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <hr className="border-neutral-200 my-4" />

        {/* Photo / Avatar Upload */}
        <div className="mb-5">
          <span className="block text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-3">Profile Photo / Avatar</span>
          <div className="flex items-center gap-3">
            {data.photo ? (
              <div className="relative group">
                <img
                  src={data.photo}
                  alt="Resume avatar"
                  className="w-14 h-14 rounded-full object-cover border-2 border-neutral-300 shadow-sm"
                />
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full p-1 shadow hover:bg-red-700 transition-colors"
                  title="Remove photo"
                >
                  <Trash2 size={10} />
                </button>
              </div>
            ) : (
              <div className="w-14 h-14 rounded-full bg-neutral-100 border-2 border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">
                <Image size={20} />
              </div>
            )}
            <div>
              <button
                type="button"
                onClick={() => photoInputRef.current && photoInputRef.current.click()}
                className="text-xs font-medium bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-3 py-1.5 rounded-md border border-neutral-300 transition-colors"
              >
                {data.photo ? "Change Photo" : "Upload Photo"}
              </button>
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <p className="text-[10px] text-neutral-400 mt-1">PNG or JPG up to 3MB</p>
            </div>
          </div>
        </div>

        <hr className="border-neutral-200 my-4" />

        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-3">Personal details</h2>
        <Field label="Full name" value={data.name} onChange={set("name")} />
        <Field label="Title / role" value={data.title} onChange={set("title")} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Email" value={data.email} onChange={set("email")} />
          <Field label="Phone" value={data.phone} onChange={set("phone")} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Location" value={data.location} onChange={set("location")} />
          <Field label="Website" value={data.website} onChange={set("website")} />
        </div>
        <Field
          label="Summary"
          type="textarea"
          value={data.summary}
          onChange={set("summary")}
          hint={`${data.summary.trim() ? data.summary.trim().split(/\s+/).length : 0} words`}
        />

        <hr className="border-neutral-200 my-4" />

        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Experience</h2>
          <button onClick={addExp} className="text-xs flex items-center gap-1 text-neutral-700 hover:text-neutral-900">
            <Plus size={14} /> Add
          </button>
        </div>
        {data.experience.map((exp) => (
          <div key={exp.id} className="mb-4 p-3 rounded-md bg-neutral-50 border border-neutral-200">
            <div className="flex justify-end">
              <button onClick={() => removeExp(exp.id)} className="text-neutral-400 hover:text-red-600">
                <Trash2 size={14} />
              </button>
            </div>
            <Field label="Role" value={exp.role} onChange={(v) => updateExp(exp.id, "role", v)} />
            <Field label="Company" value={exp.company} onChange={(v) => updateExp(exp.id, "company", v)} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Start" value={exp.start} onChange={(v) => updateExp(exp.id, "start", v)} />
              <Field label="End" value={exp.end} onChange={(v) => updateExp(exp.id, "end", v)} />
            </div>
            <Field label="Description" type="textarea" value={exp.description} onChange={(v) => updateExp(exp.id, "description", v)} />
          </div>
        ))}

        <hr className="border-neutral-200 my-4" />

        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Education</h2>
          <button onClick={addEdu} className="text-xs flex items-center gap-1 text-neutral-700 hover:text-neutral-900">
            <Plus size={14} /> Add
          </button>
        </div>
        {data.education.map((edu) => (
          <div key={edu.id} className="mb-4 p-3 rounded-md bg-neutral-50 border border-neutral-200">
            <div className="flex justify-end">
              <button onClick={() => removeEdu(edu.id)} className="text-neutral-400 hover:text-red-600">
                <Trash2 size={14} />
              </button>
            </div>
            <Field label="School" value={edu.school} onChange={(v) => updateEdu(edu.id, "school", v)} />
            <Field label="Degree" value={edu.degree} onChange={(v) => updateEdu(edu.id, "degree", v)} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Start" value={edu.start} onChange={(v) => updateEdu(edu.id, "start", v)} />
              <Field label="End" value={edu.end} onChange={(v) => updateEdu(edu.id, "end", v)} />
            </div>
          </div>
        ))}

        <hr className="border-neutral-200 my-4" />

        {/* PROJECTS */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Key Projects</h2>
          <button onClick={addProj} className="text-xs flex items-center gap-1 text-neutral-700 hover:text-neutral-900 font-medium">
            <Plus size={14} /> Add
          </button>
        </div>
        {(data.projects || []).map((proj) => (
          <div key={proj.id} className="mb-4 p-3 rounded-md bg-neutral-50 border border-neutral-200">
            <div className="flex justify-end">
              <button onClick={() => removeProj(proj.id)} className="text-neutral-400 hover:text-red-600">
                <Trash2 size={14} />
              </button>
            </div>
            <Field label="Project Title" value={proj.title} onChange={(v) => updateProj(proj.id, "title", v)} />
            <Field label="Project Link / Demo" value={proj.link} onChange={(v) => updateProj(proj.id, "link", v)} />
            <Field label="Description / Impact" type="textarea" value={proj.description} onChange={(v) => updateProj(proj.id, "description", v)} />
          </div>
        ))}

        <hr className="border-neutral-200 my-4" />

        {/* CERTIFICATIONS */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Certifications</h2>
          <button onClick={addCert} className="text-xs flex items-center gap-1 text-neutral-700 hover:text-neutral-900 font-medium">
            <Plus size={14} /> Add
          </button>
        </div>
        {(data.certifications || []).map((cert) => (
          <div key={cert.id} className="mb-4 p-3 rounded-md bg-neutral-50 border border-neutral-200">
            <div className="flex justify-end">
              <button onClick={() => removeCert(cert.id)} className="text-neutral-400 hover:text-red-600">
                <Trash2 size={14} />
              </button>
            </div>
            <Field label="Certification Name" value={cert.name} onChange={(v) => updateCert(cert.id, "name", v)} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Issuer / Organization" value={cert.issuer} onChange={(v) => updateCert(cert.id, "issuer", v)} />
              <Field label="Year" value={cert.year} onChange={(v) => updateCert(cert.id, "year", v)} />
            </div>
          </div>
        ))}

        <hr className="border-neutral-200 my-4" />
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-3">Skills</h2>
        <Field label="Comma-separated" type="textarea" value={data.skills} onChange={set("skills")} placeholder="Figma, Research, HTML/CSS" />

        <hr className="border-neutral-200 my-4" />
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-3">Languages & Awards</h2>
        <Field label="Languages" value={data.languages || ""} onChange={set("languages")} placeholder="English (Fluent), Spanish (Conversational)" />
        <Field label="Awards & Achievements" type="textarea" value={data.awards || ""} onChange={set("awards")} placeholder="Red Dot Design Winner, Hackathon 1st Place" />

        <hr className="border-neutral-200 my-4" />
        <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-3">Data</h2>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <button onClick={handleExport} className="flex items-center justify-center gap-1.5 text-xs font-medium border border-neutral-300 rounded-md py-2 hover:border-neutral-500">
            <FileDown size={13} /> Export JSON
          </button>
          <button onClick={handleImportClick} className="flex items-center justify-center gap-1.5 text-xs font-medium border border-neutral-300 rounded-md py-2 hover:border-neutral-500">
            <FileUp size={13} /> Import JSON
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={handleImportFile} className="hidden" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={handleSample} className="text-xs font-medium text-neutral-500 hover:text-neutral-900 py-1">
            Load sample
          </button>
          <button onClick={handleReset} className="flex items-center justify-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-red-600 py-1">
            <RotateCcw size={12} /> Clear all
          </button>
        </div>
      </div>

      {/* -------- PREVIEW -------- */}
      <div className="flex justify-center w-full overflow-hidden">
        <div className="preview-container">
          <div className="print-area preview-scaler">
            <Preview theme={theme} data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
