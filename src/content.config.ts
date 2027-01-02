import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Place guides: one Markdown file per place in src/content/places/. The file
// name becomes the page address, e.g. hilbert-circle-theatre.md is
// /places/hilbert-circle-theatre/. The headings in the body are up to each
// guide.
//
// Photos go in /public/images/places/. A line in italics directly under a
// photo becomes its caption:
//
//   ![Alt text](/images/places/photo.webp)
//   *Caption*
const places = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/places" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lastUpdated: z.coerce.date(),
    address: z.string(),
    website: z.url().optional(),
    // The venue name exactly as it appears in the calendar. It links events
    // at this venue to the guide, and lists those events on the guide.
    venueMatch: z.string(),
  }),
});

export const collections = { places };
