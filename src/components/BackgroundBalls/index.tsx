// src/BackgroundBalls.tsx
import React, { useEffect, useRef, useState } from "react";
import "./backgroundballs.scss";

interface Ball {
  id: number;
  x: number;
  y: number;
  vy: number;
  vx: number;
  onGround: boolean;
  friction: number;
  fallSpeed: number;
  elasticity: number;
}

const Ball: React.FC<{ ball: Ball; onMouseMove: () => void }> = ({
  ball,
  onMouseMove,
}) => (
  <div
    className="ball"
    style={{
      left: ball.x,
      top: ball.y,
    }}
    onMouseMove={onMouseMove}
  ></div>
);

const BackgroundBalls: React.FC = () => {
  const [balls, setBalls] = useState<Ball[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize balls
    const initialBalls = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: 0,
      vy: 0,
      onGround: false,
      friction: 0.98 + Math.random() * 0.02,
      fallSpeed: 0,
      elasticity: 0.7 + Math.random() * 0.1,
    }));
    setBalls(initialBalls);

    // Gravity simulation
    const gravity = 0.5;

    const updateBalls = () => {
      setBalls((prevBalls) =>
        prevBalls.map((ball) => {
          let { x, y, vy, vx, onGround, friction, fallSpeed, elasticity } =
            ball;
          if (!onGround) {
            vy += gravity;
            y += vy;
          } else {
            vx *= friction;
            x += vx;
          }

          if (containerRef.current) {
            const containerHeight = containerRef.current.clientHeight;
            const containerWidth = containerRef.current.clientWidth;

            if (y + 50 > containerHeight) {
              y = containerHeight - 50;
              vy = -vy * elasticity;
              if (Math.abs(vy) < 1) {
                vy = 0;
                onGround = true;
              }
              fallSpeed = vy;
            }

            if (x + 50 > containerWidth) {
              x = containerWidth - 50;
              vx = -vx;
            }

            if (x < 0) {
              x = 0;
              vx = -vx;
            }
          }

          return { ...ball, x, y, vy, vx, onGround, fallSpeed };
        })
      );

      requestAnimationFrame(updateBalls);
    };

    requestAnimationFrame(updateBalls);
  }, []);

  const handleMouseMove = (ball: Ball) => {
    const newVx = Math.random() * 10 - 5; // Slumpmässig hastighet mellan -5 och 5
    const newVy = Math.random() * 10 - 5; // Slumpmässig hastighet mellan -5 och 5

    setBalls((prevBalls) =>
      prevBalls.map((b) => {
        if (b.id === ball.id) {
          return { ...b, vx: newVx, vy: newVy };
        }
        return b;
      })
    );
  };

  return (
    <div ref={containerRef} className="balls-container">
      {balls.map((ball) => (
        <Ball
          key={ball.id}
          ball={ball}
          onMouseMove={() => handleMouseMove(ball)}
        />
      ))}
    </div>
  );
};

export default BackgroundBalls;
