import React from "react";

import { api } from "~/trpc/server";
import Carousel from "../molecules/carousel";

const Testimonial = async () => {
  const testimonials = await api.testimonial.getAllVerified.query();

  if (!testimonials.length) {
    return (
      <p className="text-sm text-secondary md:text-base">
        no testimonials yet — be the first to share one!
      </p>
    );
  }

  return <Carousel testimonials={testimonials} />;
};

export default Testimonial;
