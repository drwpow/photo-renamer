import type { JSX } from "preact";

export interface IconProps extends Omit<JSX.IntrinsicElements["svg"], "label"> {
  icon: "folder" | "plus";
}

export default function Icon({
  icon,
  // @ts-expect-error this is wrong
  role = "graphics-symbol img",
  ...props
}: IconProps) {
  const defaults = {
    role,
    "aria-hidden":
      (!props["aria-label"] && !props["aria-labelledby"] && !props["title"]) ||
      undefined,
    stroke: "currentColor",
    fill: "currentColor",
  };
  switch (icon) {
    case "folder": {
      return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: N/A
        <svg
          {...defaults}
          stroke-width="0"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          {...props}
        >
          <path d="M19.435,19.94H4.565a2.5,2.5,0,0,1-2.5-2.5V6.56a2.5,2.5,0,0,1,2.5-2.5h5.27A2.5,2.5,0,0,1,12.292,6.1l.042.222a.5.5,0,0,0,.491.408h6.61a2.5,2.5,0,0,1,2.5,2.5v8.21A2.5,2.5,0,0,1,19.435,19.94ZM4.565,5.06a1.5,1.5,0,0,0-1.5,1.5V17.44a1.5,1.5,0,0,0,1.5,1.5h14.87a1.5,1.5,0,0,0,1.5-1.5V9.23a1.5,1.5,0,0,0-1.5-1.5h-6.61a1.5,1.5,0,0,1-1.474-1.225l-.042-.221A1.5,1.5,0,0,0,9.835,5.06Z"></path>
        </svg>
      );
    }
    case "plus": {
      return (
        // biome-ignore lint/a11y/noSvgWithoutTitle: N/A
        <svg
          {...defaults}
          stroke-width="0"
          viewBox="0 0 24 24"
          height="18"
          width="18"
          {...props}
        >
          <path d="M15,12.5H12.5V15a.5.5,0,0,1-1,0V12.5H9a.5.5,0,0,1,0-1h2.5V9a.5.5,0,0,1,1,0v2.5H15A.5.5,0,0,1,15,12.5Z"></path>
          <path d="M12,21.932A9.934,9.934,0,1,1,21.932,12,9.944,9.944,0,0,1,12,21.932ZM12,3.065A8.934,8.934,0,1,0,20.932,12,8.944,8.944,0,0,0,12,3.065Z"></path>
        </svg>
      );
    }
  }
}
