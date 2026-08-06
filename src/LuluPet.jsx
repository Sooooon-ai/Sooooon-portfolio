import { useEffect, useRef, useState } from "react";
import "./lulu-pet.css";
import "./lulu-dynamic.css";
import "./lulu-drag.css";

const crop = { x: 360, y: 155, width: 335, height: 560 };
const petOutline = [
  [413, 184], [472, 210], [575, 205], [646, 270], [650, 382],
  [627, 500], [641, 710], [422, 710], [410, 610], [413, 530],
  [370, 493], [358, 356], [383, 260],
];

function isInsideOutline(x, y) {
  let inside = false;
  for (let index = 0, previous = petOutline.length - 1; index < petOutline.length; previous = index++) {
    const [currentX, currentY] = petOutline[index];
    const [previousX, previousY] = petOutline[previous];
    const intersects = ((currentY > y) !== (previousY > y))
      && (x < ((previousX - currentX) * (y - currentY)) / (previousY - currentY) + currentX);
    if (intersects) inside = !inside;
  }
  return inside;
}

function keepCharacterPixel(x, y, red, green, blue) {
  if (!isInsideOutline(x, y) || (x < 415 && y > 365) || (x > 625 && y > 420) || (x > 612 && y > 646)) return false;
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const saturation = maximum - minimum;
  const darkCharacter = maximum < 168;
  const vividColor = saturation > 31;
  const warmSkin = red > 174 && green > 96 && green < 238 && blue < 218 && red - green > 9;
  return darkCharacter || vividColor || warmSkin;
}

export default function LuluPet() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const frameRef = useRef(null);
  const dragRef = useRef(null);
  const [position, setPosition] = useState(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return undefined;
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    let previousFrame = 0;

    const render = (timestamp) => {
      if (video.readyState >= 2 && timestamp - previousFrame > 32) {
        previousFrame = timestamp;
        context.clearRect(0, 0, crop.width, crop.height);
        context.drawImage(video, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height);
        const pixels = context.getImageData(0, 0, crop.width, crop.height);
        for (let index = 0; index < pixels.data.length; index += 4) {
          const pixel = index / 4;
          const sourceX = (pixel % crop.width) + crop.x;
          const sourceY = Math.floor(pixel / crop.width) + crop.y;
          if (!keepCharacterPixel(sourceX, sourceY, pixels.data[index], pixels.data[index + 1], pixels.data[index + 2])) {
            pixels.data[index + 3] = 0;
          }
        }
        context.putImageData(pixels, 0, 0);
      }
      frameRef.current = requestAnimationFrame(render);
    };

    const begin = () => {
      video.play().catch(() => undefined);
      frameRef.current = requestAnimationFrame(render);
    };

    video.addEventListener("canplay", begin, { once: true });
    if (video.readyState >= 2) begin();
    return () => {
      video.removeEventListener("canplay", begin);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const beginDrag = (event) => {
    if (event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({
      x: Math.max(8, Math.min(window.innerWidth - rect.width - 8, event.clientX - drag.offsetX)),
      y: Math.max(8, Math.min(window.innerHeight - rect.height - 8, event.clientY - drag.offsetY)),
    });
  };

  const endDrag = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
  };

  return (
    <aside
      className="lulu-pet lulu-pet--dynamic"
      aria-label="可拖动的 LULU 苹果动效"
      title="按住并拖动 LULU"
      style={position ? { left: position.x, top: position.y, right: "auto", bottom: "auto" } : undefined}
      onPointerDown={beginDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <canvas className="lulu-pet__canvas" ref={canvasRef} width={crop.width} height={crop.height} aria-label="LULU 与苹果融合的循环动效" role="img" />
      <video className="lulu-pet__source" ref={videoRef} autoPlay muted loop playsInline preload="auto" aria-hidden="true">
        <source src="/pet/lulu-apple-source.mp4" type="video/mp4" />
      </video>
    </aside>
  );
}



