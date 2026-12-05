import React from 'react';

const SEGMENTS = 20;
const STEEL = '#a2b3ca';
const GOLD = '#f2c14e';
const RED = '#d8263a';
const EMPTY = '#1f2530';

const weightColor = (p: number) => (p >= 100 ? RED : p >= 80 ? GOLD : STEEL);
const durabilityColor = (p: number) => (p <= 25 ? RED : p <= 50 ? GOLD : STEEL);

const WeightBar: React.FC<{ percent: number; durability?: boolean }> = ({ percent, durability }) => {
  // Durability stays a smooth bar (it sits on tiny slots), just recoloured
  if (durability) {
    return (
      <div className="durability-bar">
        <div
          style={{
            visibility: percent > 0 ? 'visible' : 'hidden',
            height: '100%',
            width: `${percent}%`,
            backgroundColor: durabilityColor(percent),
            transition: 'background 0.3s ease, width 0.3s ease',
          }}
        />
      </div>
    );
  }

  const clamped = Math.min(Math.max(percent, 0), 100);
  // ceil so any weight at all lights at least one block
  const filled = clamped > 0 ? Math.ceil((clamped / 100) * SEGMENTS) : 0;
  const color = weightColor(percent);

  return (
    <div className="weight-bar weight-bar--segmented">
      {Array.from({ length: SEGMENTS }, (_, i) => (
        <div
          key={i}
          className="weight-bar__seg"
          style={{
            backgroundColor: i < filled ? color : EMPTY,
            transitionDelay: `${i * 12}ms`,
          }}
        />
      ))}
    </div>
  );
};

export default WeightBar;
