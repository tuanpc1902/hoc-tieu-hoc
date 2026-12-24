import { validateContent } from "../src/lib/content/validate";

const errors = await validateContent("content", "public/media");
if (errors.length > 0) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} problem(s) in content/`);
  process.exit(1);
}
console.log("Content is valid.");
