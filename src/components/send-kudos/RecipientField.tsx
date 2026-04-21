"use client";

import { useEffect, useState } from "react";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import type { UserSummary } from "@/types/live-board";
import { ComboboxBase, type ComboboxOption } from "./shared/ComboboxBase";
import { FieldLabel } from "./shared/FieldLabel";
import { FieldHelper } from "./shared/FieldHelper";

interface RecipientFieldProps {
  value: UserSummary | null;
  error?: string;
  onChange: (user: UserSummary | null) => void;
}

export function RecipientField({ value, error, onChange }: RecipientFieldProps) {
  const [query, setQuery] = useState(value?.name ?? "");
  const debounced = useDebouncedValue(query, 250);
  const [options, setOptions] = useState<Array<ComboboxOption<UserSummary>>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!debounced.trim()) {
      setOptions([]);
      return;
    }
    setLoading(true);
    fetch(`/api/users/search?q=${encodeURIComponent(debounced)}`)
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((raw: unknown) => {
        if (cancelled) return;
        const json = raw as { data?: UserSummary[] };
        setOptions(
          (json.data ?? []).map((u) => ({ key: u.id, label: u.name, value: u })),
        );
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  const helperId = "recipient-helper";

  return (
    <div className="flex w-full flex-row items-center gap-4 h-14">
      <FieldLabel htmlFor="recipient-input" required>
        Người nhận
      </FieldLabel>
      <ComboboxBase<UserSummary>
        id="recipient-input"
        value={query}
        placeholder="Tìm kiếm"
        options={options}
        loading={loading}
        emptyText="Không tìm thấy người dùng"
        ariaInvalid={Boolean(error)}
        ariaDescribedBy={error ? helperId : undefined}
        onInputChange={(v) => {
          setQuery(v);
          if (value && v !== value.name) onChange(null);
        }}
        onSelect={(opt) => {
          setQuery(opt.value.name);
          onChange(opt.value);
        }}
      />
      {error && <FieldHelper id={helperId} variant="error">{error}</FieldHelper>}
    </div>
  );
}
