import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./components/HomePage.jsx";
import BuilderPage from "./components/BuilderPage.jsx";
import AboutPage from "./components/AboutPage.jsx";
import Preview from "./components/previews/Preview.jsx";
import { THEMES } from "./data/themes.js";
import { DEFAULT_DATA, nextId } from "./data/defaultData.js";
import { computeScore } from "./utils/score.js";

export default function App() {
  const [view, setView] = useState("home");
  const [themeId, setThemeId] = useState("mavora");
  const [data, setData] = useState(DEFAULT_DATA);

  const theme = THEMES.find((t) => t.id === themeId);
  const score = computeScore(data);

  const set = (key) => (val) => setData((d) => ({ ...d, [key]: val }));

  const updateExp = (id, key, val) =>
    setData((d) => ({ ...d, experience: d.experience.map((e) => (e.id === id ? { ...e, [key]: val } : e)) }));
  const addExp = () =>
    setData((d) => ({
      ...d,
      experience: [...d.experience, { id: nextId(), role: "", company: "", start: "", end: "", description: "" }],
    }));
  const removeExp = (id) => setData((d) => ({ ...d, experience: d.experience.filter((e) => e.id !== id) }));

  const updateEdu = (id, key, val) =>
    setData((d) => ({ ...d, education: (d.education || []).map((e) => (e.id === id ? { ...e, [key]: val } : e)) }));
  const addEdu = () =>
    setData((d) => ({ ...d, education: [...(d.education || []), { id: nextId(), school: "", degree: "", start: "", end: "" }] }));
  const removeEdu = (id) => setData((d) => ({ ...d, education: (d.education || []).filter((e) => e.id !== id) }));

  const updateProj = (id, key, val) =>
    setData((d) => ({ ...d, projects: (d.projects || []).map((p) => (p.id === id ? { ...p, [key]: val } : p)) }));
  const addProj = () =>
    setData((d) => ({
      ...d,
      projects: [...(d.projects || []), { id: nextId(), title: "", link: "", description: "" }],
    }));
  const removeProj = (id) => setData((d) => ({ ...d, projects: (d.projects || []).filter((p) => p.id !== id) }));

  const updateCert = (id, key, val) =>
    setData((d) => ({ ...d, certifications: (d.certifications || []).map((c) => (c.id === id ? { ...c, [key]: val } : c)) }));
  const addCert = () =>
    setData((d) => ({
      ...d,
      certifications: [...(d.certifications || []), { id: nextId(), name: "", issuer: "", year: "" }],
    }));
  const removeCert = (id) => setData((d) => ({ ...d, certifications: (d.certifications || []).filter((c) => c.id !== id) }));

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header view={view} setView={setView} onPrint={handlePrint} score={score} />

      <div className="flex-1 no-print">
        {view === "home" && <HomePage setView={setView} setThemeId={setThemeId} />}
        {view === "about" && <AboutPage setView={setView} />}
        {view === "builder" && (
          <BuilderPage
            themeId={themeId}
            setThemeId={setThemeId}
            data={data}
            setData={setData}
            updateExp={updateExp}
            addExp={addExp}
            removeExp={removeExp}
            updateEdu={updateEdu}
            addEdu={addEdu}
            removeEdu={removeEdu}
            updateProj={updateProj}
            addProj={addProj}
            removeProj={removeProj}
            updateCert={updateCert}
            addCert={addCert}
            removeCert={removeCert}
            set={set}
          />
        )}
      </div>

      <Footer />

      {/* Print-only clean render, accurately sized for A4 */}
      <div className="hidden print-only-container">
        <Preview theme={theme} data={data} />
      </div>
    </div>
  );
}
