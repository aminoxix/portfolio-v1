import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const testimonyRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        name: z.string(),
        social: z.string(),
        picture: z.string(),
        position: z.string(),
        testimony: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.testimonial.create({
        data: input,
      });
    }),

  getAllVerified: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.testimonial.findMany({
      where: {
        verified: true,
        reviewed: true,
      },
    });
  }),
});
