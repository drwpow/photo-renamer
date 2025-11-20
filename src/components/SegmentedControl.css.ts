import { style } from "@vanilla-extract/css";

export const wrapper = style({
  alignItems: "center",
  display: "flex",
  gap: "1.5rem",
});

export const options = style({
  border: "1px solid var(--color-border)",
  borderRadius: "0.25rem",
  display: "flex",
  margin: "0 0 0 auto",
  overflow: "hidden",
  padding: 0,
});

export const option = style({
  display: "flex",
  height: "2rem",
  padding: 0,
  position: "relative",
});

export const optionRadio = style({
  opacity: 0,
  left: 0,
  top: 0,
  position: "absolute",
});

export const optionLabel = style({
  alignItems: "center",
  color: "var(--color-text)",
  display: "flex",
  paddingInline: "0.75em",
  selectors: {
    [`${optionRadio}:checked + &`]: {
      background: "var(--color-action)",
    },
  },
});
