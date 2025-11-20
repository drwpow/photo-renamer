import type { ComponentChildren, JSX } from "preact";
import { useEffect, useId, useState } from "preact/hooks";
import Button from "./Button.js";
import Icon from "./Icon.js";
import * as s from "./Directory.css.js";
import Label from "./Label.js";

export interface DirectoryProps
  extends Omit<
    JSX.IntrinsicElements["input"],
    "label" | "onChange" | "type" | "value"
  > {
  action: string;
  label: ComponentChildren;
  helptext?: ComponentChildren;
  multiple?: boolean;
  value?: string[];
  onChange?: (value: string[]) => void;
}

export default function Directory({
  action,
  helptext,
  label,
  id: userID,
  value = [],
  multiple = false,
  onChange,
  ...props
}: DirectoryProps) {
  const randomID = useId();
  const id = userID ?? randomID;
  const [state, setState] = useState<"ADDING" | "READY">("READY");

  useEffect(() => {
    if (state === "READY") {
      return;
    }
    globalThis.electronAPI[action]().then((dirs: string[]) => {
      onChange?.(dirs);
      setState("READY");
    });
  }, [state]);

  return (
    <div className={s.wrapper}>
      <Label htmlFor={id} helptext={helptext}>
        {label}
      </Label>
      <div className={s.directoryList}>
        {value.map((dir) => (
          <div className={s.directory}>
            <Icon icon="folder" aria-label="Select" />
            <input
              className={s.input}
              readonly
              value={dir}
              placeholder="Select…"
            />
          </div>
        ))}
        {(multiple || value.length === 0) && (
          <Button className={s.btn} onClick={() => setState("ADDING")}>
            <Icon icon="plus" aria-label="Add" />
          </Button>
        )}
      </div>
    </div>
  );
}
