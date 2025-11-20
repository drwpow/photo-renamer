import { style } from "@vanilla-extract/css";

export const wrapper = style({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
});

export const label = style({
  color: "var(--color-text-subdued)",
});

export const dz = style({
  border: "8px dashed var(--color-border)",
  borderRadius: "1.5rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  minHeight: "8rem",
  padding: "2rem",
  textAlign: "center",
});
