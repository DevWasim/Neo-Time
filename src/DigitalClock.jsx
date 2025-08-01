import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const setIntvl = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(setIntvl);
  }, []);

  function showTime() {
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const meridium = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
      meridium,
    };
  }

  const { hours, minutes, seconds, meridium } = showTime();

  return (
    <div className="clock-wrapper">
      <div className="clock-glass">
        <h1 className="clock-time">
          <span className="neon-cyan">{hours}</span>:
          <span className="neon-pink">{minutes}</span>:
          <span className="neon-green">{seconds}</span>{" "}
          <span className="neon-yellow meridium">{meridium}</span>
        </h1>
        <p className="clock-subtext">Neo-Time Interface v2070</p>
      </div>
    </div>
  );
}

export default Clock;
