import { useState } from "react";
import "./taskchart.css";

interface DayProgress {
  day: string;
  value: number; // 0 to 5 scale matching the 01 - 05 axis
}

const WEEKLY_DATA: DayProgress[] = [
  { day: "M", value: 1.9 },
  { day: "T", value: 3.8 },
  { day: "W", value: 2.6 },
  { day: "T", value: 3.1 },
  { day: "F", value: 4.5 },
  { day: "S", value: 3.8 },
  { day: "S", value: 1.9 },
];

const Y_AXIS_LABELS = ["05", "04", "03", "02", "01", "0"];

const TasksProgress = () => {
  const [timeframe, setTimeframe] = useState("Weekly");

  return (
    <section className="tasks-progress-card">
      {/* Header Row */}
      <div className="tp-header">
        <h3>Tasks Progress</h3>

        <select
          className="tp-select"
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          aria-label="Select timeframe"
        >
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
          <option value="Daily">Daily</option>
        </select>
      </div>

      {/* Main Content: Bar Chart + Right Stats */}
      <div className="tp-body">
        {/* Left: Vertical Bar Chart */}
        <div className="tp-chart">
          <div className="tp-y-axis">
            {Y_AXIS_LABELS.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>

          <div className="tp-bars-area">
            {WEEKLY_DATA.map((item, idx) => {
              const heightPercent = Math.min(100, Math.max(0, (item.value / 5) * 100));

              return (
                <div className="tp-bar-column" key={idx}>
                  <div className="tp-bar-track">
                    <div
                      className="tp-bar-fill"
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className="tp-day-label">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Metrics Summary */}
        <div className="tp-metrics">
          <div className="tp-metric-item">
            <span className="tp-metric-title">Time spent</span>
            <div className="tp-metric-row">
              <strong>18h</strong>
              <span className="tp-badge">120%</span>
            </div>
          </div>

          <div className="tp-metric-item">
            <span className="tp-metric-title">Lesson Learnt</span>
            <div className="tp-metric-row">
              <strong>15h</strong>
              <span className="tp-badge">120%</span>
            </div>
          </div>

          <div className="tp-metric-item">
            <span className="tp-metric-title">Exams Passed</span>
            <div className="tp-metric-row">
              <strong>2h</strong>
              <span className="tp-badge">100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TasksProgress;
