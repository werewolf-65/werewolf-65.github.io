import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { mediumLoader } from './lib/medium';
import { site } from './data/site';

/* ── Poems ─────────────────────────────────────────────────────────────
   src/content/poems/<slug>.md — stanzas are paragraphs; single line
   breaks inside a stanza are kept (white-space: pre-line).            */
const poems = defineCollection({
  loader: glob({ base: './src/content/poems', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    epigraph: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/* ── Journal ───────────────────────────────────────────────────────────
   src/content/journal/<yyyy-mm-dd>.md — a note for the day; the latest
   one appears in a card on the homepage.                              */
const journal = defineCollection({
  loader: glob({ base: './src/content/journal', pattern: '**/*.md' }),
  schema: z.object({
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

/* ── Travel stories ────────────────────────────────────────────────────
   src/content/travel/<slug>.md, photos in src/assets/travel/<slug>/.  */
// const travel = defineCollection({
//   loader: glob({ base: './src/content/travel', pattern: '**/*.md' }),
//   schema: ({ image }) =>
//     z.object({
//       title: z.string(),
//       date: z.coerce.date(),
//       location: z.string(), // "Lisbon, Portugal"
//       coords: z.tuple([z.number(), z.number()]).optional(), // [lat, lng]
//       route: z.array(z.string()).default([]), // ["Porto", "Coimbra", "Lisbon"]
//       cover: image(),
//       coverAlt: z.string(),
//       summary: z.string().max(220),
//       tags: z.array(z.string()).default([]),
//       draft: z.boolean().default(false),
//     }),
// });

/* ── Photography ───────────────────────────────────────────────────────
   One YAML file per album: src/content/photography/<album>.yaml.
   Photos live in src/assets/photos/<album>/. EXIF is typed by hand.   */
const exif = z.object({
  camera: z.string().optional(), // "Fujifilm X100V"
  lens: z.string().optional(), // "23mm f/2"
  focal: z.string().optional(), // "35mm"
  aperture: z.string().optional(), // "f/2.8"
  shutter: z.string().optional(), // "1/250s"
  iso: z.number().int().optional(),
});

const photography = defineCollection({
  loader: glob({ base: './src/content/photography', pattern: '**/*.{yaml,yml}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      location: z.string().optional(),
      description: z.string().optional(),
      coverIndex: z.number().int().nonnegative().default(0),
      photos: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            location: z.string().optional(), // overrides the album location
            exif: exif.optional(),
            featured: z.boolean().default(false), // surfaces on the homepage
          }),
        )
        .min(1),
    }),
});

/* ── Reading & watching ────────────────────────────────────────────────
   src/content/media/shelf.yaml — a plain list; every item needs a unique id.
   Books show under "Reading", films and series under "Watching".        */
const media = defineCollection({
  loader: file('src/content/media/shelf.yaml'),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['book', 'film', 'series']),
    by: z.string().optional(), // author / director / creator
    note: z.string().max(160).optional(), // one-line thought
    link: z.url().optional(),
  }),
});

/* ── Song of the Day ───────────────────────────────────────────────────
   src/content/sotd/songs.json — id is the date ("2026-12-12").
   The homepage shows the newest entry dated today or earlier, so you
   can queue songs ahead; the daily scheduled build rolls them over.   */
const sotd = defineCollection({
  loader: file('src/content/sotd/songs.json'),
  schema: z.object({
    date: z.coerce.date(),
    track: z.string(),
    artist: z.string(),
    album: z.string().optional(),
    note: z.string().max(280),
    spotify: z.url().optional(),
    youtube: z.url().optional(),
    embed: z.boolean().default(false), // true → Spotify player; false → link only
  }),
});

/* ── Résumé ─────────────────────────────────────────────────────────── */
const work = defineCollection({
  loader: file('src/content/work/experience.yaml'),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    location: z.string().optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(), // omitted = Present
    highlights: z.array(z.string()).min(1),
    stack: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(200),
      year: z.number().int(),
      role: z.string().optional(),
      stack: z.array(z.string()).default([]),
      repo: z.url().optional(),
      live: z.url().optional(),
      cover: image().optional(),
      featured: z.boolean().default(true),
      order: z.number().default(0),
    }),
});

/* ── Blog (Medium RSS, fetched at build time; empty if unreachable) ─── */
const blog = defineCollection({
  loader: mediumLoader(site.mediumFeed),
  schema: z.object({
    title: z.string(),
    link: z.url(),
    date: z.coerce.date(),
    excerpt: z.string(),
    categories: z.array(z.string()).default([]),
  }),
});

export const collections = { poems, journal, photography, media, sotd, work, projects, blog };
