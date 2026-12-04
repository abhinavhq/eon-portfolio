import { useEffect, useRef } from "react";
export function useDialogKeys(open: boolean, close: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  const callback = useRef(close);
  callback.current = close;
  useEffect(() => {
    if (!open || !panel.current) return;
    const root = panel.current,
      previous = document.activeElement as HTMLElement | null;
    const controls = () =>
      Array.from(
        root.querySelectorAll<HTMLElement>(
          "button:not(:disabled),input:not(:disabled),textarea:not(:disabled),a[href],select",
        ),
      ).filter((el) => el.getClientRects().length > 0);
    (
      root.querySelector<HTMLElement>("input,textarea") || controls()[0]
    )?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        callback.current();
        return;
      }
      if (event.key !== "Tab") return;
      const items = controls(),
        first = items[0],
        last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    root.addEventListener("keydown", key);
    return () => {
      root.removeEventListener("keydown", key);
      previous?.focus({ preventScroll: true });
    };
  }, [open]);
  return panel;
}
