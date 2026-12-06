import React from "react";

const Subtitle = ({
  text,
  className,
  as: Tag = "p",
}: {
  text: string;
  className?: string;
  as?: "h3" | "p";
}) => {
  return (
    <Tag className={`text-sm text-primary md:text-lg ${className}`}>{text}</Tag>
  );
};

export default Subtitle;
