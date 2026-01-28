import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const Controls = ({ setChartType, setFilter }) => {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".control-btn",
        {
          y: -100,
          opacity: 0,
        },
        {
          y: 6,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="controls" ref={containerRef}>
      <div>
        <button className="control-btn" onClick={() => setChartType("line")}> Line Chart </button>
        <button className="control-btn" onClick={() => setChartType("bar")}> Bar Chart</button>
      </div>

      <div>
        <button className="control-btn" onClick={() => setFilter("all")}> All</button>
        <button className="control-btn" onClick={() => setFilter("online")}>Online</button>
        <button className="control-btn" onClick={() => setFilter("retail")}> Retail</button>
        <button className="control-btn" onClick={() => setFilter("partner")}>Partner</button>
      </div>
    </div>
  );
};

export default Controls;
