import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import vm from "node:vm";

const sourceRoot = "/Users/li/Downloads";
const outputRoot = "assets/mocks";
const outputData = "data/mocks.js";

const partNames = {
  1: "Part 1",
  2: "Part 2",
  3: "Part 3",
  4: "Part 4",
};

const mocks = [];

for (let number = 1; number <= 5; number += 1) {
  const mockId = `mock${number}`;
  const sourceDir = join(sourceRoot, `tocfl-mock${number}-listening-main`);
  const dataPath = join(sourceDir, "data.js");
  const context = { window: {} };
  vm.runInNewContext(readFileSync(dataPath, "utf8"), context);
  const rawItems = context.window.quizData;

  if (!Array.isArray(rawItems) || rawItems.length !== 50) {
    throw new Error(`${mockId}: expected 50 items, found ${rawItems?.length}`);
  }

  const assetDir = join(outputRoot, mockId);
  mkdirSync(assetDir, { recursive: true });

  const items = rawItems.map((raw) => {
    const audio = copyAsset(sourceDir, assetDir, raw.audio, "sounds");
    const image = raw.image ? copyAsset(sourceDir, assetDir, raw.image, "images", number) : "";
    const choices = (raw.options || []).map(parseChoice);

    return {
      id: raw.id,
      part: raw.part,
      section: partNames[raw.part] || `Part ${raw.part}`,
      audio,
      questionImage: image,
      prompt: raw.transcript || "",
      choices,
      answer: raw.answer,
      remark: raw.remark || "",
    };
  });

  const partOrder = [...new Set(items.map((item) => item.part))];
  const sections = partOrder.map((part) => ({
    title: partNames[part] || `Part ${part}`,
    part,
    count: items.filter((item) => item.part === part).length,
  }));

  mocks.push({
    id: mockId,
    title: `Mock ${number}`,
    sections,
    items,
  });
}

writeFileSync(outputData, `export const mocks = ${JSON.stringify(mocks, null, 2)};\n`);
console.log(`Imported ${mocks.length} mocks into ${outputData}`);

function copyAsset(sourceDir, assetDir, rawPath, type, mockNumber) {
  const normalized = rawPath.replaceAll("\\", "/");
  const relative = normalized.replace(/^\.?\//, "");
  const source = resolveSourceAsset(sourceDir, relative, mockNumber);
  const targetRelative = join(type, basename(relative));
  const target = join(assetDir, targetRelative);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
  return join("assets/mocks", basename(assetDir), targetRelative).replaceAll("\\", "/");
}

function resolveSourceAsset(sourceDir, relative, mockNumber) {
  const direct = join(sourceDir, relative);
  if (existsSync(direct)) return direct;

  const missingSlash = relative.match(/^(sounds)(\d-.+)$/);
  if (missingSlash) {
    const repaired = join(sourceDir, missingSlash[1], missingSlash[2]);
    if (existsSync(repaired)) return repaired;
  }

  if (relative.startsWith("images/")) {
    const mock5Image = join(sourceDir, "mock5_images", basename(relative));
    if (existsSync(mock5Image)) return mock5Image;
  }

  throw new Error(`Missing asset in mock ${mockNumber}: ${relative}`);
}

function parseChoice(choice) {
  const text = String(choice || "").trim();
  const match = text.match(/[（(]\s*([A-D])\s*[）)]\s*(.*)$/);
  if (!match) return { value: text, label: text };
  const value = match[1];
  const body = match[2].trim();
  return {
    value,
    label: body ? `(${value}) ${body}` : value,
  };
}
