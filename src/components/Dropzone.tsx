import type { ComponentChildren } from "preact";
import { useId } from "preact/hooks";
import * as s from "./Dropzone.css.js";

export interface DropzoneProps {
  label: ComponentChildren;
  id?: string;
}

export default function Dropzone({ label, id: userID }: DropzoneProps) {
  const randomID = useId();
  const id = userID ?? randomID;

  return (
    <div className={s.wrapper}>
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
      <input className={s.dz} type="file" id={id} multiple accept="image/*" />
    </div>
  );
}
