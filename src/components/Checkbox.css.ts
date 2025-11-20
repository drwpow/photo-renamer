import { style } from "@vanilla-extract/css";

export const wrapper = style({
  display: "flex",
  position: "relative",
});

export const input = style({
  opacity: 0,
  width: "1rem",
  height: "1rem",
  position: "absolute",
  top: 0,
  left: 0,
  margin: 0,
});

export const label = style({
  color: "var(--color-text-subdued)",
  paddingInlineStart: "1.5rem",
  position: "relative",
  userSelect: "none",
  "::before": {
    background: "none",
    border: "1px solid var(--color-border)",
    borderRadius: "0.25rem",
    content: "",
    height: "1rem",
    position: "absolute",
    left: 0,
    top: 0,
    width: "1rem",
  },
  "::after": {
    background: "var(--color-action)",
    border: "1px solid var(--color-border)",
    borderRadius: "0.25rem",
    content: "",
    display: "none",
    height: "1rem",
    position: "absolute",
    left: 0,
    top: 0,
    width: "1rem",
  },
  selectors: {
    [`${input}:checked + &::after`]: {
      display: "block",
    },
  },
});
