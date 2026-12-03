import React, { type ReactNode } from "react";

const Marquee = <T,>({
  items,
  renderItem,
  copies = 3,
  durationClassName,
  gapClassName = "gap-6",
  verticalBleed = 24,
  maskFade = false,
  className = "",
}: {
  items: T[];
  renderItem: (item: T, index: number, isDuplicate: boolean) => ReactNode;
  copies?: number;
  durationClassName: string;
  gapClassName?: string;
  verticalBleed?: number;
  maskFade?: boolean;
  className?: string;
}) => {
  if (!items.length) return null;

  const looped = Array.from({ length: copies }).flatMap((_, copyIndex) =>
    items.map((item) => ({ item, isDuplicate: copyIndex > 0 })),
  );

  const trackStyle = { "--marquee-copies": copies } as React.CSSProperties;

  return (
    <div className={`group relative ${className}`}>
      <div
        className={`absolute left-0 right-0 overflow-hidden ${
          maskFade
            ? "[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
            : ""
        }`}
        style={{ top: -verticalBleed, bottom: -verticalBleed }}
      >
        <div
          className={`flex h-full w-max items-center ${gapClassName} ${durationClassName} motion-reduce:[animation-play-state:paused] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]`}
          style={trackStyle}
        >
          {looped.map(({ item, isDuplicate }, index) =>
            renderItem(item, index, isDuplicate),
          )}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
