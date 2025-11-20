import { style } from "@vanilla-extract/css";

export const wrapper = style({
  color: "var(--color-text)",
  display: "flex",
  lineHeight: 1.2,
  flexDirection: "column",
  gap: "0.5rem",
});

export const helptext = style({
  color: "var(--color-text-subdued)",
  fontSize: "0.75rem",
});
