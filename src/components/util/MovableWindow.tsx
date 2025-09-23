import { useState, useRef, type ReactNode } from "react";
import Draggable from "react-draggable";
import "xp.css/dist/XP.css";

interface MovableWindowProps {
  title: string;
  children: ReactNode;
  width?: string;
  defaultX?: number;
  defaultY?: number;
}

export default function MovableWindow({
  title,
  children,
  width = "300px",
  defaultX = 50,
  defaultY = 50,
}: MovableWindowProps) {
  const [position, setPosition] = useState({ x: defaultX, y: defaultY });
  const nodeRef = useRef<HTMLDivElement>(null);

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".title-bar"
      position={position}
      onDrag={(_, data) => setPosition({ x: data.x, y: data.y })}
    >
      <div
        ref={nodeRef}
        className="window"
        style={{
          width,
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 10,
        }}
      >
        <div
          className="title-bar"
          style={{ cursor: "grab" }}
        >
          <div className="title-bar-text">{title}</div>
          <div className="title-bar-controls">
            <button aria-label="Minimize"></button>
            <button aria-label="Maximize"></button>
            <button aria-label="Close"></button>
          </div>
        </div>
        <div className="window-body">{children}</div>
      </div>
    </Draggable>
  );
}
