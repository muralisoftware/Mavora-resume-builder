import MavoraPreview from "./MavoraPreview.jsx";
import ExecutivePreview from "./ExecutivePreview.jsx";
import MinimalPreview from "./MinimalPreview.jsx";
import NordicPreview from "./NordicPreview.jsx";
import CreativePreview from "./CreativePreview.jsx";
import EditorialPreview from "./EditorialPreview.jsx";
import SwissPreview from "./SwissPreview.jsx";
import MonoPreview from "./MonoPreview.jsx";
import ClassicPreview from "./ClassicPreview.jsx";
import ProfessionalPreview from "./ProfessionalPreview.jsx";

const FONT_MAP = {
  inter: "'Inter', sans-serif",
  space: "'Space Grotesk', sans-serif",
  outfit: "'Outfit', sans-serif",
  jakarta: "'Plus Jakarta Sans', sans-serif",
  playfair: "'Playfair Display', serif",
  lora: "'Lora', serif",
  mono: "'JetBrains Mono', monospace",
};

export default function Preview({ theme, data }) {
  const skills = (data?.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
  
  // Custom typography overrides
  const customFont = FONT_MAP[data?.fontStyle];
  const activeTheme = {
    ...theme,
    display: customFont || theme?.display || "'Space Grotesk', sans-serif",
    body: customFont || theme?.body || "'Inter', sans-serif",
  };

  const safeData = {
    ...data,
    experience: data?.experience || [],
    education: data?.education || [],
    projects: data?.projects || [],
    certifications: data?.certifications || [],
    textAlign: data?.textAlign || "left",
    fontSize: data?.fontSize || "normal",
  };

  const props = { theme: activeTheme, data: safeData, skills };

  switch (theme?.id) {
    case "mavora":
      return <MavoraPreview {...props} />;
    case "executive":
      return <ExecutivePreview {...props} />;
    case "minimal":
      return <MinimalPreview {...props} />;
    case "nordic":
      return <NordicPreview {...props} />;
    case "creative":
      return <CreativePreview {...props} />;
    case "editorial":
      return <EditorialPreview {...props} />;
    case "swiss":
      return <SwissPreview {...props} />;
    case "mono":
      return <MonoPreview {...props} />;
    case "classic":
      return <ClassicPreview {...props} />;
    case "professional":
      return <ProfessionalPreview {...props} />;
    default:
      return <MavoraPreview {...props} />;
  }
}

export const contactLine = (data) =>
  [data?.email, data?.phone, data?.location, data?.website].filter(Boolean).join("   \u00B7   ");
