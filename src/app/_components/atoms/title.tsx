import React from "react";
import { obviously } from "../lib/utils";

const Title = ({
  text,
  className,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) => {
  return (
    <Tag className={`text-2xl md:text-4xl ${obviously.className} ${className}`}>
      {text}
    </Tag>
  );
};

export default Title;
