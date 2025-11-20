import clsx from "clsx";
import type { ComponentChildren, JSX } from "preact";
import * as s from "./Label.css.js";

export interface LabelProps
  extends Omit<JSX.IntrinsicElements["label"], "label"> {
  children?: ComponentChildren;
  helptext?: ComponentChildren;
}

export default function Label({
  className,
  children,
  helptext,
  ...props
}: LabelProps) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: N/A
    <label className={clsx(className, s.wrapper)} {...props}>
      <div>{children}</div>
      {helptext && <small className={s.helptext}>{helptext}</small>}
    </label>
  );
}
