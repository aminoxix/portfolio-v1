import React from "react";
import Link from "next/link";
import Image from "next/image";

import { obviously } from "../lib/utils";
import type { Testimonial } from "@prisma/client";

import Subtitle from "../atoms/subtitle";
import Description from "../atoms/description";

const TestimonyCard = ({ testimonial }: { testimonial: Testimonial }) => {
  return (
    <div className="flex h-[260px] w-full cursor-pointer flex-col justify-between gap-8 rounded-xl border-4 border-double border-secondary bg-secondary bg-opacity-10 bg-clip-padding px-5 py-3 text-secondary backdrop-blur-sm backdrop-filter transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-105 hover:border-primary hover:bg-opacity-20 hover:shadow-[0_0_30px_rgba(3,169,244,0.45)] md:h-64 md:px-12 md:py-8">
      <p className={`text-justify text-sm md:text-base ${obviously.className}`}>
        {testimonial.testimony.toLowerCase()}
      </p>
      <div className="flex w-full items-center justify-end gap-2 md:gap-4">
        <Image
          loading="eager"
          className="h-[50px] w-[35px] rounded-md object-cover md:h-[70px] md:w-[45px]"
          alt={testimonial.name}
          src={testimonial.picture}
          width={45}
          height={70}
          sizes="(min-width: 768px) 45px, 35px"
        />
        <div className="flex flex-col">
          <Link
            href={testimonial.social}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Subtitle
              className="text-white"
              text={testimonial.name.toLowerCase()}
            />
          </Link>
          <Description text={testimonial.position.toLowerCase()} />
        </div>
      </div>
    </div>
  );
};

export default TestimonyCard;
