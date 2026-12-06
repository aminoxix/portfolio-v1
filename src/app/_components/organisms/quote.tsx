import React from "react";

import { InvertedCommas } from "../icons";
import { obviously } from "../lib/utils";

const Quote = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <blockquote
        className={`text-center text-2xl md:text-4xl ${obviously.className}`}
      >
        we&apos;re not designing pages, we&apos;re designing systems of
        components.
      </blockquote>
      <p className="text-justify text-sm text-primary md:text-base">
        <cite className="not-italic">Stephen Hay</cite>
      </p>
      <div className="inline-flex w-full items-center justify-center">
        <hr className="h-1 w-64 rounded border-0 bg-gray-200 dark:bg-secondary" />
        <div className="absolute left-1/2 -translate-x-1/2 bg-black px-4">
          <InvertedCommas />
        </div>
      </div>
    </div>
  );
};

export default Quote;
