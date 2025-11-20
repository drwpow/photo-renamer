import { useState } from "preact/hooks";
import Button from "./Button.js";
import Directory from "./Directory.js";
import SegmentedControl from "./SegmentedControl.js";
import * as s from "./App.css.js";

export default function App() {
  const [outputDirs, setOutputDirs] = useState<string[]>();
  const [inputDirs, setInputDirs] = useState<string[]>([]);
  const [behavior, setBehavior] = useState<"copy" | "move">("move");

  return (
    <form
      className={s.form}
      onSubmit={(evt) => {
        evt.preventDefault();
      }}
    >
      <h2>📷 Photo renamer</h2>
      <div className={s.row}>
        <SegmentedControl<"copy" | "move">
          label={<>Behavior</>}
          helptext={
            <>
              Move is destructive and will rename files. Copy will duplicate
              files, and should only be chosen if there’s enough disk space.
            </>
          }
          options={[
            { label: "Move", value: "move" },
            { label: "Copy", value: "copy" },
          ]}
          value={behavior}
          onChange={setBehavior}
        />
      </div>
      <div className={s.row}>
        <Directory
          action="setOutput"
          label={<>Output folder</>}
          helptext={<>Photos will still be grouped in subfolders.</>}
          value={outputDirs}
          onChange={setOutputDirs}
        />
      </div>
      <div className={s.row}>
        <Directory
          action="setInput"
          multiple
          label={<> Input folder(s)</>}
          value={inputDirs}
          onChange={setInputDirs}
        />
      </div>
      <div className={s.actions}>
        <Button type="submit" variant="primary">
          Start
        </Button>
      </div>
    </form>
  );
}
