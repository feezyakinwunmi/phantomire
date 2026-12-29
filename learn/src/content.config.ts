import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

/**
 * LESSONS
 * ---------------------------------------------------------------
 * Every lesson is one Markdown file:  src/content/<course>/<lesson>.md
 *
 * A student must pass the challenge AND get every quiz question right
 * before the next lesson opens.
 *
 * This list checks each file, so a missing title or answer stops the
 * build with a clear message instead of breaking the page.
 */
const check = z.looseObject({
  say: z.string(),                      // what the student reads

  /* In coding lessons
     find        the element to look for, written like CSS
     text        a pattern its words must match
     count       how many are needed (1 if left out);  exact: that many and no more
     absent      there must be none
     sameName    they must all share one name
     alt, title, content, contentMax   shortest or longest allowed attribute
     source      a pattern to find in the raw code

     In CSS lessons the page is really drawn, then measured
     width       how wide the test screen is (800 if left out)
     prop        a CSS property, tested with  is / not (patterns)  or  min / max (numbers)
     box         width, height, left or right on the screen, with min / max
     ratio       one value divided by another, such as line-height/font-size
     contrast    lowest allowed contrast between the text and what is behind it
     row, notRow how many must, or must not, share one row
     wider       compare the width with this other element;  gapAbove: space above it
     centred, fits   in the middle of the page, no sideways scrolling

     In JavaScript lessons
     run         a question asked after the student's code has run. See public/runner.js

     In writing lessons
     field       which boxes to read, counting from 1
     text        a pattern the words must match;  absent: one they must not
     minWords, maxWords, maxSentence   words in the box, or in its longest sentence
     minLines, minLine, maxLine        lines in the box, and words on each line
     equals, near, atLeast   a number in the box
     formula     a spreadsheet formula, without spaces and in capitals
     pick        the right choice in a list of options
     linesWith + min, hashtags + min / max, different, notCaps                       */
});

const lessons = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content" }),

  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    level: z.number(),
    minutes: z.number(),

    challenge: z.object({
      task: z.string(),
      start: z.string().optional(),     // code to begin with, or
      table: z.array(z.array(z.string())).optional(),   // facts to work with. The first row is the heading
      fields: z.array(z.object({        // boxes to write in
        label: z.string(),
        hint: z.string().optional(),
        rows: z.number().optional(),
        options: z.array(z.string()).optional(),   // shows a list to choose from instead
      })).optional(),
      checks: z.array(check).min(1),
    }),

    quiz: z.array(
      z.object({
        q: z.string(),
        options: z.array(z.coerce.string()).min(2),
        answer: z.number(), // position of the right option, counting from 0
        why: z.string(),
      }),
    ),
  }),
});

export const collections = { lessons };
