export default function Field({ label, value, onChange, placeholder, type = "text", hint }) {
  return (
    <label className="block mb-3">
      <div className="flex items-baseline justify-between mb-1">
        <span className="block text-xs font-medium text-neutral-500">{label}</span>
        {hint && <span className="text-[10px] text-neutral-400">{hint}</span>}
      </div>
      {type === "textarea" ? (
        <textarea
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-neutral-800 resize-none"
          rows={3}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-800 focus:border-neutral-800"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
