"use client";

interface AnonymousToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function AnonymousToggle({ checked, onChange }: AnonymousToggleProps) {
  return (
    <label className="flex w-full items-center gap-4 h-7 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-6 h-6 rounded-[4px] border border-[var(--color-text-muted)] accent-[var(--color-accent-gold)] cursor-pointer"
      />
      <span className="text-[22px] leading-7 font-bold text-[var(--color-text-muted)] font-[family-name:var(--font-montserrat)]">
        Gửi lời cám ơn và ghi nhận ẩn danh
      </span>
    </label>
  );
}
