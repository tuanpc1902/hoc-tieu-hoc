# Kiểm kê skill thiết kế

Đã kiểm kê 123 tệp `SKILL.md` và đọc trường mô tả của từng tệp. Tên lặp ở hai thư mục tương ứng với hai bản cài.

Nguồn kiểm kê gồm workspace `/home/nex/Projects`, `~/.agents/skills`, `~/.codex/skills` và thư mục plugin `~/.codex/plugins/cache/openai-curated-remote`. Tại gốc workspace, `.agents/skills` và `.codex/skills` không tồn tại. Jira-Assistant có hai bản Playwright trong các thư mục phụ thuộc. Không tìm thấy SKILL.md trong bonus-promotion.

| Nguồn | Skill |
|---|---|
| Jira-Assistant (workspace) | `playwright-cli`, `playwright-cli`, `playwright-component-testing`, `playwright-component-testing`, `playwright-trace`, `playwright-trace` |
| app-6a83901dde988191b3f3cefdcc19acfa | `capture-tasks-from-meeting-notes`, `generate-status-report`, `jira-sprint-dashboard`, `search-company-knowledge`, `spec-to-backlog`, `triage-issue` |
| audiogen | `generate-audio` |
| cloud-environment | `cloud-desktop`, `runtime` |
| coder | `ai-coder`, `review-and-improve`, `write-code`, `write-copy` |
| figma | `figma-3d-transforms`, `figma-add-prototyping`, `figma-code-connect`, `figma-code-workflows`, `figma-create-new-file`, `figma-design-to-code`, `figma-generate-design`, `figma-generate-diagram`, `figma-generate-library`, `figma-generative-plugins`, `figma-implement-motion`, `figma-shaders`, `figma-spec`, `figma-swiftui`, `figma-use`, `figma-use-figjam`, `figma-use-motion`, `figma-use-slides`, `figma-weave-workflows` |
| openai-templates | `artifact-template-analytics-dashboard`, `artifact-template-business-review`, `artifact-template-design-report`, `artifact-template-experiment-analysis`, `artifact-template-financial-budget`, `artifact-template-investment-committee-memo`, `artifact-template-legal-memorandum`, `artifact-template-market-trends-report`, `artifact-template-minimal-letterhead`, `artifact-template-operating-calendar`, `artifact-template-operating-review`, `artifact-template-project-kickoff`, `artifact-template-project-tracker`, `artifact-template-sales-pipeline`, `artifact-template-simple-dark-mode`, `artifact-template-simple-light-mode`, `artifact-template-strategy-memorandum`, `artifact-template-system-design`, `artifact-template-team-alignment`, `artifact-template-three-statement-forecast` |
| pages | `maintain-space`, `manage-schedules`, `organize-space`, `page-comments`, `write-page` |
| plugin-management | `plugin-management` |
| product-design | `audit`, `design-qa`, `get-context`, `ideate`, `image-to-code`, `index`, `research`, `share`, `url-to-code`, `user-context` |
| sites | `sites`, `sites-remix` |
| uiuxdesigner | `accessibility-audit`, `aidesigner-guide`, `color-typography-theming`, `component-design`, `conversion-optimization`, `dashboard-saas-ui`, `design-handoff`, `design-inspiration-trends`, `design-system-builder`, `design-to-code`, `ecommerce-ux`, `figma-workflow`, `forms-onboarding-ux`, `high-fidelity-mockups`, `information-architecture`, `landing-page-design`, `layout-grid-hierarchy`, `microinteractions-motion`, `mobile-app-ui`, `personas-journey-maps`, `prototyping`, `recommended-tools`, `redesign-makeover`, `ui-ux-designer`, `ui-ux-help`, `usability-testing`, `user-flows`, `ux-audit-critique`, `ux-career-interview`, `ux-portfolio-case-study`, `ux-research-plan`, `ux-writing-microcopy`, `website-ui-design`, `wireframes` |
| ux-prototype | `design-system` |
| video-tool | `video-understanding` |
| visualize | `visualize` |
| work-pets | `create-pet`, `pets`, `update-pet` |
| ~/.codex/skills | `create-statusline`, `imagegen`, `match-settings-to-the-task`, `openai-docs`, `review-agent`, `skill-creator`, `skill-installer` |

## Skill theo phần việc

| Phần việc | Skill sẽ dùng | Lý do |
|---|---|---|
| Product brief và persona | `personas-journey-maps`, `pages:write-page` | Mô tả hành vi, nhu cầu, hành trình và giả định cần kiểm chứng. Bàn giao Markdown theo đường dẫn đã yêu cầu. |
| Bản đồ chương trình và câu hỏi mở | Đối chiếu phụ lục chính thức, ghi giả định và đề xuất mặc định | Chưa thấy skill dành riêng cho chương trình Tiểu học Việt Nam. |
| Luồng và kiến trúc thông tin | `user-flows`, `information-architecture` | Thiết kế Mermaid cho luồng, sitemap, điều hướng và danh sách màn hình. |
| UI, hệ thống thiết kế và khả năng tiếp cận | `website-ui-design`, `design-system-builder`, `accessibility-audit` | Đặc tả responsive, thành phần, token và cách kiểm thử WCAG AA. |
| Khuôn bài tập và kiến trúc phần mềm | Đặc tả theo yêu cầu, ví dụ dữ liệu và kiểm tra trường hợp lỗi | Chưa chọn skill chuyên biệt cho khuôn bài tập theo chương trình. Skill tạo tài liệu System Design gắn với một mẫu người dùng chưa chọn. |
| Prototype HTML/CSS | `prototyping`, `design-to-code` | Chuyển đặc tả màn hình thành mẫu tĩnh có tương tác. Kiểm tra trình duyệt theo công cụ sẵn có. |
| Roadmap | Lập kế hoạch theo phạm vi, phụ thuộc và tiêu chí nghiệm thu | Skill lập backlog Jira đòi hỏi hệ thống đích nằm ngoài phạm vi bàn giao. |

## Nhật ký đợt 1

- `personas-journey-maps` được dùng cho ba persona, bản đồ đồng cảm, nhu cầu theo tình huống và hành trình trong product brief.
- `pages:write-page` được dùng để trình bày brief và chọn đúng định dạng, vị trí lưu.
- Đã đọc `product-design:ideate` khi chọn skill. Quy trình này dành cho khám phá phương án hình ảnh, trong khi đợt 1 bàn giao phạm vi và chương trình học.
- Các skill ở những đợt sau sẽ được đọc hướng dẫn đầy đủ và cập nhật nhật ký khi đến đợt tương ứng.

## Nhật ký đợt 2 (Claude Code)

Đợt này do Claude Code thực hiện. Các skill `user-flows`, `information-architecture`, `design-system-builder` và `accessibility-audit` thuộc bộ cài của Codex, không có trong môi trường này.

| Phần việc | Skill đã dùng | Ghi chú |
|---|---|---|
| 05 · Design system và token | `frontend-design` | Chọn hướng thiết kế theo chất liệu lớp học, tránh giao diện mẫu. |
| 03 · Luồng, 04 · Kiến trúc thông tin | Không có skill phù hợp | Làm theo best practice. |
| Tương phản màu | Không có skill phù hợp | Tính tỉ lệ WCAG bằng script trên `tokens.css`. |

## Nhật ký đợt 3 (Claude Code)

| Phần việc | Skill đã dùng | Ghi chú |
|---|---|---|
| 06 · Khuôn bài, 07 · Kiến trúc, 08 · Roadmap | Không có skill phù hợp | Làm theo best practice. |
| Prototype | `frontend-design` | Kiểm tra bằng Chrome headless ở 360, 820 và 1280px: luồng chính, tràn ngang, vùng chạm. Chưa chạy axe hay trình đọc màn hình. |
