"use client";

import type { Editor } from "@tiptap/react";
import { BoldIcon } from "@/components/icons/BoldIcon";
import { ItalicIcon } from "@/components/icons/ItalicIcon";
import { StrikeIcon } from "@/components/icons/StrikeIcon";
import { ListIcon } from "@/components/icons/ListIcon";
import { LinkIcon } from "@/components/icons/LinkIcon";
import { QuoteIcon } from "@/components/icons/QuoteIcon";
import { CommunityStandardsLink } from "./CommunityStandardsLink";

interface ToolButtonProps {
  label: string;
  active: boolean;
  first?: boolean;
  last?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function ToolButton({ label, active, first, last, onClick, children }: ToolButtonProps) {
  const corners = first ? "rounded-tl-lg" : last ? "rounded-tr-lg" : "";
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`h-10 px-4 py-2.5 flex items-center justify-center border border-[var(--color-border-gold)] text-[var(--color-bg-primary)] ${corners} ${
        active ? "bg-[var(--color-accent-gold)]" : "bg-transparent hover:bg-black/5"
      }`}
    >
      {children}
    </button>
  );
}

interface FormatToolbarProps {
  editor: Editor | null;
  onCommunityStandards?: (msg: string) => void;
}

export function FormatToolbar({ editor, onCommunityStandards }: FormatToolbarProps) {
  if (!editor) return null;

  function promptLink() {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Liên kết", previous ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }

  return (
    <div className="flex h-10 flex-row items-center justify-between">
      <div className="flex flex-row items-center">
        <ToolButton
          label="In đậm"
          first
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <BoldIcon />
        </ToolButton>
        <ToolButton
          label="In nghiêng"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <ItalicIcon />
        </ToolButton>
        <ToolButton
          label="Gạch ngang"
          active={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <StrikeIcon />
        </ToolButton>
        <ToolButton
          label="Đánh số"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListIcon />
        </ToolButton>
        <ToolButton
          label="Chèn liên kết"
          active={editor.isActive("link")}
          onClick={promptLink}
        >
          <LinkIcon />
        </ToolButton>
        <ToolButton
          label="Trích dẫn"
          last
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <QuoteIcon />
        </ToolButton>
      </div>
      <CommunityStandardsLink onNotify={onCommunityStandards} />
    </div>
  );
}
