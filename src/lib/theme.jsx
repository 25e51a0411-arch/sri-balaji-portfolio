import { createContext, useCallback, useContext, useEffect, useState } from "react";
const Ctx = createContext({ dark: false, toggle: () => {} });
export const useTheme = () => useContext(Ctx);
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = useCallback(() => {
    const el = document.documentElement;
    el.classList.add("theme-t");
    const next = !el.classList.contains("dark");
    el.classList.toggle("dark", next);
    setDark(next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    setTimeout(() => el.classList.remove("theme-t"), 700);
  }, []);
  // Follow the system setting until the visitor chooses one.
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = (e) => { try { if (localStorage.getItem("theme")) return; } catch {} document.documentElement.classList.toggle("dark", e.matches); setDark(e.matches); };
    mq.addEventListener("change", on); return () => mq.removeEventListener("change", on);
  }, []);
  return <Ctx.Provider value={{ dark, toggle }}>{children}</Ctx.Provider>;
}
