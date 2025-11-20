import type { ComponentChildren } from "preact";
import type { Dispatch } from "preact/compat";
import { useId, type StateUpdater } from "preact/hooks";
import * as s from "./SegmentedControl.css.js";
import Label from "./Label.js";

export interface SegmentedControlProps<T extends string = string> {
  label: ComponentChildren;
  helptext: ComponentChildren;
  options: { label: string; value: T }[];
  value: T;
  onChange?: Dispatch<StateUpdater<T>>;
  id?: string;
}

export default function SegmentedControl<T extends string = string>({
  label,
  helptext,
  id: userID,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const randomID = useId();
  const id = userID ?? randomID;
  const name = useId();

  return (
    <div className={s.wrapper}>
      <Label htmlFor={id} helptext={helptext}>
        {label}
      </Label>
      <fieldset className={s.options}>
        {options.map((option) => (
          <div className={s.option}>
            <input
              className={s.optionRadio}
              id={`${id}-${option.value}`}
              name={name}
              required
              type="radio"
              value={option.value}
              checked={value === option.value}
              onChange={() => {
                if (value === option.value) {
                  onChange?.(option.value);
                }
              }}
            />
            <label className={s.optionLabel} htmlFor={`${id}-${option.value}`}>
              {option.label}
            </label>
          </div>
        ))}
      </fieldset>
    </div>
  );
}
