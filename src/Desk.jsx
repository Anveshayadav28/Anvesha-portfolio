import { useEffect, useRef, useState } from "react";
import { projects, experience } from "@/content";
import photo from "@/portrait.webp";
import screenshot from "@/promoai.webp";

const labels = { ...Object.fromEntries(projects.map((p) => [p.id, p.title])), chai: "Chai first", about: "Me", experience: "Experience", lamp: "Lamp switch" };

export default function Desk({ api, onLamp }) {
  const canvas = useRef(null), tip = useRef(null);
  const [label, setLabel] = useState(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let scene, gone = false;
    const onHover = { label: setLabel, xy: (x, y) => { if (tip.current) tip.current.style.transform = `translate(${x + 18}px, ${y + 18}px)`; } };
    (async () => {
      const [{ createScene }] = await Promise.all([
        import("@/scene/scene"),
        Promise.race([document.fonts.load('40px "Yatra One"'), new Promise((r) => setTimeout(r, 2500))]),
      ]);
      if (gone) return;
      try {
        scene = createScene(canvas.current, { photo, screenshot, experience, onHover });
        scene.onLamp = onLamp;
        api.current = scene;
        document.documentElement.classList.add("has-desk");
        setReady(true);
      } catch { /* no WebGL: the page still reads as plain text */ }
    })();
    return () => { gone = true; scene?.destroy(); };
  }, [api, onLamp]);
  return (
    <>
      <canvas ref={canvas} className={`desk ${ready ? "is-ready" : ""}`} aria-hidden="true" />
      <span ref={tip} className={`tip ${label ? "is-on" : ""}`} aria-hidden="true">{labels[label]}</span>
    </>
  );
}
