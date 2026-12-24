/** Shapes of the JSON files under content/. Spec: docs/design/06-exercise-templates.md */
import { z } from "zod";

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9-]+$/i, "use letters, digits and hyphens only");
const slugs = z.array(id).min(1);

export const gradeSchema = z.strictObject({
  grade: z.int().min(1).max(5),
  autoSpeak: z.boolean(),
  promptPx: z.int().positive(),
  maxOptions: z.int().min(2),
  exercisesPerLesson: z.int().min(5),
});

export const subjectSchema = z.strictObject({ id, title: text, topics: slugs });
export const topicSchema = z.strictObject({ id, title: text, lessons: slugs });

const stimulus = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("objects"),
    object: text,
    count: z.int().positive(),
    alt: text,
  }),
  z.strictObject({
    kind: z.literal("clock"),
    hour: z.int().min(0).max(23),
    minute: z.int().min(0).max(59),
  }),
  z.strictObject({ kind: z.literal("money"), notes: z.array(z.int().positive()).min(1) }),
  z.strictObject({
    kind: z.literal("shape"),
    shape: z.enum(["square", "rectangle", "triangle", "circle"]),
    marks: z.array(text),
    alt: text,
  }),
  z.strictObject({ kind: z.literal("image"), src: text, alt: text }),
  z.strictObject({ kind: z.literal("passage"), title: text, paragraphs: z.array(text).min(1) }),
  z.strictObject({
    kind: z.literal("table"),
    headers: z.array(text).min(1),
    rows: z.array(z.array(text)).min(1),
  }),
  z.strictObject({ kind: z.literal("audio"), src: text, transcript: text }),
]);

const base = {
  id,
  prompt: z.strictObject({ text, lang: z.enum(["vi", "en"]), audio: text.optional() }),
  stimulus: stimulus.optional(),
  skill: z.enum(["spelling", "phonics", "listening"]).optional(),
};
const graded = { ...base, hint: text };

const item = z
  .strictObject({
    id,
    text: text.optional(),
    image: text.optional(),
    alt: text.optional(),
    /** What the card is worth, for exercises graded by total. */
    value: z.int().positive().optional(),
  })
  .refine((i) => i.text || i.image, "needs text or image")
  .refine((i) => !i.image || i.alt, "an image needs alt text");
const items = z.array(item).min(1);

export const exerciseSchema = z.discriminatedUnion("type", [
  z.strictObject({
    ...graded,
    type: z.literal("choice"),
    data: z.strictObject({ options: z.array(item).min(2) }),
    answer: z.strictObject({ optionId: id }),
  }),
  z.strictObject({
    ...graded,
    type: z.literal("drag-drop"),
    data: z.strictObject({
      items,
      targets: z.array(z.strictObject({ id, label: text })).min(1),
    }),
    answer: z.union([
      z.strictObject({ placements: z.record(id, z.array(id).min(1)) }),
      z.strictObject({ sum: z.number().positive() }),
    ]),
  }),
  z.strictObject({
    ...graded,
    type: z.literal("match"),
    data: z.strictObject({ left: items, right: items }),
    answer: z.strictObject({ pairs: z.array(z.tuple([id, id])).min(1) }),
  }),
  z.strictObject({
    ...graded,
    type: z.literal("fill-blank"),
    data: z.strictObject({
      input: z.enum(["tiles", "keypad", "text"]),
      tiles: z.array(text).optional(),
      steps: z.array(z.strictObject({ id, template: z.string().includes("{blank}") })).min(1),
    }),
    answer: z.strictObject({
      blanks: z.record(id, z.array(text).min(1)),
      caseSensitive: z.boolean().optional(),
    }),
  }),
  z.strictObject({
    ...graded,
    type: z.literal("order"),
    data: z.strictObject({ items: z.array(item).min(1) }),
    answer: z.strictObject({ orders: z.array(z.array(id).min(1)).min(1) }),
  }),
  z.strictObject({
    ...base,
    type: z.literal("self-practice"),
    data: z.strictObject({ checklist: z.array(text).min(1) }),
  }),
]);

export const lessonSchema = z.strictObject({
  id,
  title: text,
  objective: text,
  /** A worked example shown before the first try. */
  example: z.strictObject({ text, stimulus: stimulus.optional() }).optional(),
  exercises: z.array(exerciseSchema),
});

export type Grade = z.infer<typeof gradeSchema>;
export type Exercise = z.infer<typeof exerciseSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
