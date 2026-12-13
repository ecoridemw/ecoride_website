import { writeFileSync } from "node:fs";

const version = process.argv[2];
if (!/^[0-9]\.[0-9]{2}\.0[0-9]{2}$/.test(version)) {
  throw new Error("Expected a website build such as 1.04.089");
}

const note = `# Ecoride Website build ${version}

**Status** Draft

## Baseline and scope

<!-- Date, predecessor, merged PR, issue, source range and diff counts. -->

## Changes

<!-- Describe affected symbols, journeys and compatibility. -->

## Acceptance evidence and rollout

<!-- Record commands, results, limitations and any deployment requirements. -->
`;

writeFileSync(new URL(`./${version}.md`, import.meta.url), note, { flag: "wx" });
