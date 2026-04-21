"use client";

import { useEditor, EditorContent, ReactRenderer } from "@tiptap/react";
import type { Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Mention from "@tiptap/extension-mention";
import type { SuggestionKeyDownProps, SuggestionProps } from "@tiptap/suggestion";
import { useEffect, useRef } from "react";
import type { UserSummary } from "@/types/live-board";
import { FieldHelper } from "./shared/FieldHelper";
import { FormatToolbar } from "./FormatToolbar";
import { MentionList, type MentionListHandle } from "./MentionList";

interface MessageEditorProps {
  value: string;
  error?: string;
  onChange: (html: string, mentions: string[]) => void;
  onCommunityStandards?: (msg: string) => void;
}

export function MessageEditor({
  value,
  error,
  onChange,
  onCommunityStandards,
}: MessageEditorProps) {
  const helperId = "message-helper";
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: false,
        horizontalRule: false,
        codeBlock: false,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" },
      }),
      Mention.configure({
        HTMLAttributes: {
          class: "kudo-mention",
          "data-type": "mention",
        },
        renderHTML({ options, node }) {
          return [
            "span",
            {
              ...options.HTMLAttributes,
              "data-mention-user-id": String(node.attrs.id ?? ""),
            },
            `@${node.attrs.label ?? node.attrs.id}`,
          ];
        },
        suggestion: {
          char: "@",
          items: async ({ query }: { query: string }) => {
            if (!query) return [];
            const res = await fetch(`/api/users/search?q=${encodeURIComponent(query)}&limit=6`);
            if (!res.ok) return [];
            const json = (await res.json()) as { data?: UserSummary[] };
            return json.data ?? [];
          },
          render: () => {
            let component: ReactRenderer<MentionListHandle, { items: UserSummary[]; command: (item: { id: string; label: string }) => void }> | null = null;

            return {
              onStart: (props: SuggestionProps<UserSummary>) => {
                component = new ReactRenderer(MentionList, {
                  props: {
                    items: props.items,
                    command: props.command as (item: { id: string; label: string }) => void,
                  },
                  editor: props.editor as Editor,
                });
              },
              onUpdate: (props: SuggestionProps<UserSummary>) => {
                component?.updateProps({
                  items: props.items,
                  command: props.command as (item: { id: string; label: string }) => void,
                });
              },
              onKeyDown: (props: SuggestionKeyDownProps) => {
                if (props.event.key === "Escape") {
                  component?.destroy();
                  component = null;
                  return true;
                }
                return component?.ref?.onKeyDown({ event: props.event }) ?? false;
              },
              onExit: () => {
                component?.destroy();
                component = null;
              },
            };
          },
        },
      }),
    ],
    content: value,
    onUpdate({ editor }) {
      const html = editor.getHTML();
      const mentions: string[] = [];
      editor.state.doc.descendants((node) => {
        if (node.type.name === "mention" && typeof node.attrs.id === "string") {
          mentions.push(node.attrs.id);
        }
      });
      onChangeRef.current(html, Array.from(new Set(mentions)));
    },
    editorProps: {
      attributes: {
        class:
          "w-full min-h-[120px] h-[200px] px-6 py-4 bg-white outline-none text-base leading-6 font-bold tracking-[0.15px] text-[var(--color-bg-primary)] font-[family-name:var(--font-montserrat)] overflow-y-auto",
        "aria-describedby": error ? helperId : "",
        "aria-invalid": error ? "true" : "false",
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML() && value === "") {
      editor.commands.setContent("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div className="flex w-full flex-col gap-1">
      <FormatToolbar editor={editor} onCommunityStandards={onCommunityStandards} />
      <div
        className={`w-full rounded-b-lg border ${
          error ? "border-[var(--color-kudo-error)]" : "border-[var(--color-border-gold)]"
        }`}
      >
        <EditorContent editor={editor} />
      </div>
      <FieldHelper>
        Bạn có thể &quot;@ + tên&quot; để nhắc tới đồng nghiệp khác
      </FieldHelper>
      {error && (
        <FieldHelper id={helperId} variant="error">
          {error}
        </FieldHelper>
      )}
    </div>
  );
}
