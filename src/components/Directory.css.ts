import { style } from "@vanilla-extract/css";

export const wrapper = style({
  display: "flex",
  gap: "1.5rem",
});

export const directoryList = style({
  display: "flex",
  flex: "1 0 auto",
  flexDirection: "column",
  gap: "0.5rem",
});

export const directory = style({
  alignItems: "center",
  border: "1px solid var(--color-border)",
  borderRadius: "0.5rem",
  display: "flex",
  gap: "0.5rem",
  minWidth: "12rem",
  paddingInlineStart: "0.5rem",
  height: "2rem",
});

export const input = style({
  background: "none",
  border: "none",
  display: "block",
  color: "var(--color-text-subdued)",
  flex: "1 0 auto",
  fontFamily: "monospace",
  fontSize: "0.75rem",
  fontWeight: 400,
  margin: 0,
  padding: 0,
  userSelect: "none",
  outline: "none",
});

export const btn = style({
  marginInlineStart: "auto",
});
