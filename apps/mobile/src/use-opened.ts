import { useEffect, useState } from "react";

// False for the first drawing of a screen, true right after. A heavy screen
// opens empty and then fills, so the tap that opens it answers at once.
// Without this, a moving picture on the screen below can hold up the change.
export function useOpened(): boolean {
  const [opened, setOpened] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setOpened(true), 0);
    return () => clearTimeout(timer);
  }, []);
  return opened;
}
