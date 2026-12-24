import { rmSync } from "node:fs";

export default function teardown() {
  rmSync(process.env.HOC_TIEU_HOC_E2E_DIR!, { recursive: true, force: true });
}
