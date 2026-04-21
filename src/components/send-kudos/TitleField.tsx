"use client";

import { useEffect, useState } from "react";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import type { TitleSuggestion } from "@/types/send-kudos";
import { ComboboxBase, type ComboboxOption } from "./shared/ComboboxBase";
import { FieldLabel } from "./shared/FieldLabel";
import { FieldHelper } from "./shared/FieldHelper";

interface TitleFieldProps {
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export function TitleField({ value, error, onChange }: TitleFieldProps) {
  const [query, setQuery] = useState(value);
  const debounced = useDebouncedValue(query, 250);
  const [options, setOptions] = useState<Array<ComboboxOption<string>>>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const url = `/api/titles${debounced ? `?search=${encodeURIComponent(debounced)}` : ""}`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .then((raw: unknown) => {
        if (cancelled) return;
        const json = raw as { data?: TitleSuggestion[] };
        setOptions(
          (json.data ?? []).map((t) => ({ key: t.title, label: t.title, value: t.title })),
        );
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  useEffect(() => {
    if (value !== query) setQuery(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const helperId = "title-helper";
  const exampleId = "title-example";

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex w-full flex-row items-center gap-4 h-14">
        <FieldLabel htmlFor="title-input" required>
          Danh hiệu
        </FieldLabel>
        <ComboboxBase<string>
          id="title-input"
          value={query}
          placeholder="Dành tặng một danh hiệu cho đồng đội"
          options={options}
          loading={loading}
          emptyText="Gõ để tạo danh hiệu mới"
          allowFreeInput
          ariaInvalid={Boolean(error)}
          ariaDescribedBy={error ? helperId : exampleId}
          onInputChange={(v) => {
            setQuery(v);
            onChange(v);
          }}
          onSelect={(opt) => {
            setQuery(opt.value);
            onChange(opt.value);
          }}
        />
      </div>
      {error ? (
        <FieldHelper id={helperId} variant="error">{error}</FieldHelper>
      ) : (
        <FieldHelper id={exampleId}>
          Ví dụ: Người truyền động lực cho tôi. Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn.
        </FieldHelper>
      )}
    </div>
  );
}
