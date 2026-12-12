import * as React from "react";
import { useColorMode } from "theme-ui";
import { MoonIcon, SunIcon } from "../../../site/icons";

const labels: Record<string, string> = {
  light: "Switch to dark mode",
  dark: "Switch to light mode",
};

const ColorModeToggle = () => {
  const [colorMode, setColorMode] = useColorMode();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  React.useEffect(() => {
    if (!isMounted) return;
    if (!colorMode) {
      setColorMode("dark");
      return;
    }
    const mode = colorMode;
    document.body.setAttribute("data-theme", mode);
    document.documentElement.setAttribute("data-theme", mode);
  }, [colorMode, isMounted]);

  if (!isMounted) {
    return (
      <span className="color-mode-toggle color-mode-toggle--placeholder" aria-hidden="true">
        <MoonIcon size={16} />
      </span>
    );
  }

  const currentMode = colorMode ?? "dark";
  const nextMode = currentMode === "dark" ? "light" : "dark";
  const label = labels[currentMode] ?? "Toggle color mode";

  return (
    <button
      type="button"
      className="color-mode-toggle"
      onClick={() => setColorMode(nextMode)}
      aria-label={label}
    >
      <span aria-hidden="true" className="color-mode-toggle__icon">
        {currentMode === "dark" ? <MoonIcon size={16} /> : <SunIcon size={16} />}
      </span>
    </button>
  );
};

export default ColorModeToggle;
