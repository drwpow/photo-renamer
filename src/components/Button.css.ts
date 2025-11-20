import { style } from "@vanilla-extract/css";

export const btn = style({
  background: "var(--color-bg)",
  border: "1px solid var(--color-border)",
  borderRadius: "0.25rem",
  color: "var(--color-text)",
  cursor: "pointer",
  fontSize: "1rem",
  height: "2rem",
  padding: "0 0.5em",
  userSelect: "none",
  selectors: {
    '&[data-variant="primary"]': {
      background: "var(--color-action)",
    },
  },
});
