import React from "react";
import type { Testimonial } from "@prisma/client";
import TestimonyCard from "./testimony-card";
import Marquee from "./marquee";

const Carousel = ({ testimonials }: { testimonials: Testimonial[] }) => {
  return (
    <Marquee
      items={testimonials}
      durationClassName="animate-marquee-slow"
      verticalBleed={32}
      maskFade
      className="h-[260px] w-full md:h-64"
      renderItem={(testimonial, index, isDuplicate) => (
        <div
          key={`${testimonial.id}-${index}`}
          className="relative w-[280px] shrink-0 hover:z-10 md:w-[500px]"
          aria-hidden={isDuplicate}
        >
          <TestimonyCard testimonial={testimonial} />
        </div>
      )}
    />
  );
};

export default Carousel;
