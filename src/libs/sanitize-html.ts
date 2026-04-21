import xss, { type IFilterXSSOptions } from "xss";

const XSS_OPTIONS: IFilterXSSOptions = {
  whiteList: {
    p: [],
    br: [],
    b: [],
    strong: [],
    i: [],
    em: [],
    s: [],
    strike: [],
    u: [],
    blockquote: [],
    ol: [],
    ul: [],
    li: [],
    a: ["href", "target", "rel"],
    span: ["data-mention-user-id", "data-type", "class"],
  },
  stripIgnoreTag: true,
  stripIgnoreTagBody: ["script", "style"],
  allowCommentTag: false,
  safeAttrValue: (_tag, name, value) => {
    if (name === "href") {
      if (/^(https?:|mailto:|tel:|\/|#)/i.test(value)) return value;
      return "";
    }
    return value;
  },
};

export function sanitizeKudoHtml(dirty: string): string {
  return xss(dirty, XSS_OPTIONS);
}

export function extractMentionIds(sanitized: string): string[] {
  const ids = new Set<string>();
  const regex = /data-mention-user-id="([0-9a-fA-F-]{36})"/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(sanitized)) !== null) {
    ids.add(match[1]);
  }
  return Array.from(ids);
}
