import clsx from "clsx";
import type { JSX } from "preact";
import * as s from "./Button.css.js";

export interface ButtonProps
  extends Omit<JSX.IntrinsicElements["button"], "type"> {
  /** @default "button" */
  type?: "button" | "submit" | "reset";
  variant?: "default" | "primary";
}

export default function Button({
  className,
  children,
  type = "button",
  variant = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(className, s.btn)}
      type={type}
      {...props}
      data-variant={variant}
    >
      {children}
    </button>
  );
}
