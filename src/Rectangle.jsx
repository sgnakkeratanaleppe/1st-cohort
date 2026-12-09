// src/components/Rectangle.jsx
const Rectangle = ({ color, value, label, widthPercent }) => {
  const safePercent = Number.isFinite(widthPercent) ? widthPercent : 0;

  return (
    <div className="bar-row">
      <span className="bar-label">{label}</span>
      <div className="bar-track">
        <div
          className="bar-fill"
          style={{
            width: `${safePercent}%`,
            backgroundColor: color,
          }}
        />
        <span
          className="bar-value"
          style={{ left: `${safePercent}%` }}
        >
          {value}
        </span>
      </div>
    </div>
  );
};

export default Rectangle;