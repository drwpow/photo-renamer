import type { ComponentChildren, JSX } from "preact";
import type { SetStateAction } from "preact/compat";
import { useId } from "preact/hooks";
import * as s from "./Checkbox.css.js";

export interface CheckboxProps
  extends Omit<
    JSX.IntrinsicElements["input"],
    "children" | "label" | "onChange" | "type" | "value"
  > {
  label: ComponentChildren;
  value: boolean;
  onChange: SetStateAction<boolean>;
}

export default function Checkbox({
  className,
  label,
  id: userID,
  onChange,
  value,
  ...props
}: CheckboxProps) {
  const randomID = useId();
  const id = userID ?? randomID;

  return (
    <div className={s.wrapper}>
      <input
        className={s.input}
        id={id}
        {...props}
        checked={value}
        onChange={() => !value}
        type="checkbox"
      />
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
    </div>
  );
}
