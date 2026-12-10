import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";

const stories = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/stories" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Optional image path such as /story-images/my-story.jpg. Defaults to the first image in the story. */
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
    /** "en" or "ne". Detected from the title when omitted. */
    lang: z.enum(["en", "ne"]).optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false)
  })
});

export const collections = { stories };
