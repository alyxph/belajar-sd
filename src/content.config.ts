import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const summaryBlock = z.discriminatedUnion('type', [
  z.object({ type: z.literal('paragraph'), text: z.string() }),
  z.object({ type: z.literal('heading'), text: z.string() }),
  z.object({ type: z.literal('list'), items: z.array(z.string()).min(1) }),
  z.object({ type: z.literal('example'), title: z.string(), text: z.string() }),
  z.object({ type: z.literal('tip'), text: z.string() }),
  z.object({
    type: z.literal('image'),
    src: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
  }),
]);

const question = z
  .object({
    id: z.string(),
    question: z.string(),
    options: z.array(z.string()).min(2).max(4),
    correctIndex: z.number().int().min(0),
    explanation: z.string(),
  })
  .superRefine((item, ctx) => {
    if (item.correctIndex >= item.options.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'correctIndex harus menunjuk salah satu pilihan jawaban',
        path: ['correctIndex'],
      });
    }
  });

const chapters = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/content/chapters',
    generateId: ({ entry }) => entry.replace(/\.json$/, ''),
  }),
  schema: z.object({
    grade: z.number().int().min(1).max(6),
    subjectId: z.enum([
      'bahasa-indonesia',
      'matematika',
      'pendidikan-pancasila',
      'ipas',
      'bahasa-inggris',
    ]),
    slug: z.string(),
    number: z.number().int().positive(),
    title: z.string(),
    description: z.string(),
    video: z.object({
      youtubeId: z.string().nullable(),
      title: z.string().optional(),
    }),
    videos: z
      .array(
        z.object({
          youtubeId: z.string(),
          title: z.string(),
          source: z.string().optional(),
        }),
      )
      .optional(),
    book: z.object({
      title: z.string().nullable(),
      pdfPath: z.string().nullable(),
      source: z.string().optional(),
    }),
    summary: z.array(summaryBlock).min(1),
    questions: z.array(question),
  }),
});

export const collections = { chapters };
