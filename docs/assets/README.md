# Assets

Images used by the README and the documentation.

```
docs/assets/
  logo.png              ReFlex wordmark source
  wireframes/           Phase 3 SVGs and state boards
  hifi/                 Phase 4 browser captures and screenshot index
  hifi/critique/        Before and after captures linked in the report
  screens/              Earlier manually exported screenshots
```

## Adding screenshots

Run `npm run shots` to regenerate the Phase 4 gallery and its index. The six baseline critique
images are retained from the original Phase 4 branch. [Screenshot index](hifi/INDEX.md)

1. Export at **2x**, PNG, and compress before committing. Nothing over 2MB.
2. Name with a leading number so the folder stays in reading order: `04-marks.png`.
3. Link it in the README with an explicit width so it renders sensibly on GitHub:

```markdown
<img src="docs/assets/screens/04-marks.png" alt="Grade projection screen" width="820" />
```

4. Always write real alt text. This project fails an accessibility audit in its own README otherwise.

## Before you commit an image

If the image shows the **live Flex portal** rather than ReFlex, every field listed in
[DATA_AND_PRIVACY.md](../DATA_AND_PRIVACY.md) must be blacked out first: CNIC, date of birth, phone
numbers, addresses, family member names and the family CNIC column, challan and instrument numbers,
and email addresses.
