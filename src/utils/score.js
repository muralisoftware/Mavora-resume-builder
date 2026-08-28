export function computeScore(data) {
  let points = 0;
  const total = 8;
  if (data.name && data.title) points++;
  if (data.email && data.phone) points++;
  if (data.summary && data.summary.length > 20) points++;
  if (data.experience && data.experience.some((e) => e.role && e.description)) points++;
  if (data.education && data.education.some((e) => e.school)) points++;
  if (data.skills && data.skills.split(",").filter(Boolean).length >= 3) points++;
  if (data.projects && data.projects.length > 0 && data.projects.some((p) => p.title)) points++;
  if ((data.certifications && data.certifications.length > 0) || data.languages || data.awards) points++;
  return Math.min(100, Math.round((points / total) * 100));
}
