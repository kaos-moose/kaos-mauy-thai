const labelClass = "block text-neutral-500 text-xs uppercase tracking-widest mb-2";

const interestOptions = [
  { value: "program-updates", label: "Program updates" },
  { value: "open-house", label: "Open house" },
  { value: "trial-class", label: "A trial class (when available)" },
];

interface InterestCheckboxGroupProps {
  selected: string[];
  onToggle: (value: string) => void;
}

export default function InterestCheckboxGroup({ selected, onToggle }: InterestCheckboxGroupProps) {
  return (
    <div>
      <label className={labelClass}>Interested In</label>
      <div className="space-y-2">
        {interestOptions.map((o) => (
          <label key={o.value} className="flex items-center gap-2 text-neutral-700 text-sm">
            <input
              type="checkbox"
              checked={selected.includes(o.value)}
              onChange={() => onToggle(o.value)}
              className="w-4 h-4 accent-red-600"
            />
            {o.label}
          </label>
        ))}
      </div>
    </div>
  );
}
