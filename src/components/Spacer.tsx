import type { CSSProperties } from "react";

function Spacer({ minutes }: { minutes: number }) {
  return (
    <span
      className="timeline-spacer"
      style={{ "--minutes": minutes } as CSSProperties}
    />
  );
}

export default Spacer;
