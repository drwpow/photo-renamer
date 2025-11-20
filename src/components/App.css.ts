import { style } from "@vanilla-extract/css";

export const form = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.5rme",
});

export const actions = style({
  borderTop: "1px solid var(--border)",
  alignItems: "center",
  display: "flex",
  justifyContent: "flex-end",
  paddingTop: "1rem",
});

export const row = style({
  borderBottom: "1px solid var(--color-border)",
  paddingBottom: "1rem",
  selectors: {
    "& + &": {
      marginTop: "1rem",
    },
  },
});
