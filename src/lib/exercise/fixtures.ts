/** One exercise per template, shared by tests and the sandbox. */
import { exerciseSchema, type Exercise } from "../content/schema";

const vi = (text: string) => ({ text, lang: "vi" as const });

const raw = {
  choice: {
    id: "s-choice",
    type: "choice",
    prompt: vi("Có mấy quả cam?"),
    stimulus: { kind: "objects", object: "orange", count: 5, alt: "Các quả cam" },
    hint: "Chạm vào từng quả và đếm nhé.",
    data: {
      options: [
        { id: "n4", text: "4" },
        { id: "n5", text: "5" },
        { id: "n6", text: "6" },
      ],
    },
    answer: { optionId: "n5" },
  },
  fillBlank: {
    id: "s-fill",
    type: "fill-blank",
    prompt: vi("Có 4 hộp, mỗi hộp 6 bút. Lan tặng bạn 5 bút. Còn lại bao nhiêu bút?"),
    hint: "Tìm tổng số bút trước, rồi mới trừ.",
    data: {
      input: "keypad",
      steps: [
        { id: "total", template: "Có tất cả {blank} bút." },
        { id: "left", template: "Còn lại {blank} bút." },
      ],
    },
    answer: { blanks: { total: ["24"], left: ["19"] } },
  },
  order: {
    id: "s-order",
    type: "order",
    prompt: { text: "Put the words in order.", lang: "en" },
    hint: "Start with: The cat.",
    data: {
      items: [
        { id: "c", text: "in the kitchen." },
        { id: "a", text: "The cat" },
        { id: "b", text: "is" },
      ],
    },
    answer: { orders: [["a", "b", "c"]] },
  },
  dragDrop: {
    id: "s-drag",
    type: "drag-drop",
    prompt: vi("Ghép thành tiếng ban."),
    hint: "Âm đầu đứng trước, vần đứng sau.",
    data: {
      items: [
        { id: "d", text: "d" },
        { id: "an", text: "an" },
        { id: "b", text: "b" },
      ],
      targets: [
        { id: "onset", label: "Âm đầu" },
        { id: "rhyme", label: "Vần" },
      ],
    },
    answer: { placements: { onset: ["b"], rhyme: ["an"] } },
  },
  money: {
    id: "s-money",
    type: "drag-drop",
    prompt: vi("Trả đúng 15 000 đồng."),
    hint: "Lấy tờ 10 000 trước.",
    data: {
      items: [
        { id: "m10", text: "10 000 đồng", value: 10000 },
        { id: "m5", text: "5 000 đồng", value: 5000 },
        { id: "m2", text: "2 000 đồng", value: 2000 },
      ],
      targets: [{ id: "pay", label: "Trả tiền" }],
    },
    answer: { sum: 15000 },
  },
  match: {
    id: "s-match",
    type: "match",
    prompt: vi("Nối số La Mã với số."),
    hint: "X là 10, V là 5, I đứng trước V thì bớt 1.",
    data: {
      left: [
        { id: "l1", text: "XIV" },
        { id: "l2", text: "XX" },
      ],
      right: [
        { id: "r1", text: "20" },
        { id: "r2", text: "14" },
      ],
    },
    answer: {
      pairs: [
        ["l1", "r2"],
        ["l2", "r1"],
      ],
    },
  },
  selfPractice: {
    id: "s-self",
    type: "self-practice",
    prompt: vi("Viết 3 câu kể việc gieo hạt."),
    data: { checklist: ["Đúng thứ tự các việc", "Viết hoa đầu câu"] },
  },
  listen: {
    id: "s-listen",
    type: "choice",
    prompt: { text: "Listen and choose.", lang: "en" },
    stimulus: { kind: "audio", src: "audio/three.mp3", transcript: "three" },
    hint: "One, two, three.",
    data: {
      options: [
        { id: "a", text: "2" },
        { id: "b", text: "3" },
      ],
    },
    answer: { optionId: "b" },
  },
};

export const fixtures = Object.fromEntries(
  Object.entries(raw).map(([name, value]) => [name, exerciseSchema.parse(value)]),
) as Record<keyof typeof raw, Exercise>;

const stimuli = {
  clock: { kind: "clock", hour: 8, minute: 17 },
  money: { kind: "money", notes: [10000, 5000] },
  shape: { kind: "shape", shape: "rectangle", marks: ["dài 6 cm", "rộng 4 cm"], alt: "Một hình" },
  passage: {
    kind: "passage",
    title: "Chiếc ví",
    paragraphs: ["Trên đường đến lớp, Lan thấy một chiếc ví.", "Lan nhờ cô giáo tìm người mất."],
  },
  table: {
    kind: "table",
    headers: ["Ngày", "Số sách"],
    rows: [
      ["Thứ Hai", "4"],
      ["Thứ Ba", "7"],
    ],
  },
};

/** The same choice question under each kind of picture or text it can carry. */
export const stimulusFixtures = Object.entries(stimuli).map(([name, stimulus]) =>
  exerciseSchema.parse({ ...fixtures.choice, id: `stim-${name}`, stimulus }),
);
