import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import Ajv2020 from "ajv/dist/2020.js";
import { load } from "js-yaml";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

const validManifest = new Ajv2020({ strict: false }).compile(
	JSON.parse(read("test/schemas/plugin.schema.json")),
);

// The Agent Skills specification: name is 1 to 64 of a-z, 0-9, and hyphens,
// with no hyphen at either end or doubled, and equals the folder name;
// description is 1 to 1024 characters.
function frontmatterProblems(skillMd, folder) {
	const match = /^---\n([\s\S]*?)\n---\n/.exec(skillMd);
	if (match === null) {
		return ["no frontmatter"];
	}
	const { name, description } = load(match[1]) ?? {};
	const problems = [];
	if (typeof name !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
		problems.push("name must be lowercase letters, digits, and single hyphens");
	} else if (name.length > 64 || name !== folder) {
		problems.push(
			"name must equal the folder name and have at most 64 characters",
		);
	}
	if (
		typeof description !== "string" ||
		description.trim() === "" ||
		description.length > 1024
	) {
		problems.push("description must have 1 to 1024 characters");
	}
	return problems;
}

test("plugin.json is valid against the Agent Plugins 1.0.0 manifest schema", () => {
	const manifest = JSON.parse(read("plugin.json"));
	assert.equal(
		validManifest(manifest),
		true,
		JSON.stringify(validManifest.errors),
	);
	assert.equal(manifest.license, "MIT");
});

test("the manifest schema rejects a broken manifest", () => {
	const manifest = JSON.parse(read("plugin.json"));
	assert.equal(validManifest({ ...manifest, name: "Ja--Proofreader" }), false);
	assert.equal(validManifest({ ...manifest, $schema: undefined }), false);
	assert.equal(validManifest({ ...manifest, author: { name: 1 } }), false);
});

test("every skill has frontmatter that follows the Agent Skills specification", () => {
	const folders = readdirSync(new URL("skills/", root));
	assert.deepEqual(folders, ["ja-academic-proofreader"]);
	for (const folder of folders) {
		assert.deepEqual(
			frontmatterProblems(read(`skills/${folder}/SKILL.md`), folder),
			[],
		);
	}
});

test("the frontmatter check reports a broken skill", () => {
	const skill = (frontmatter) => `---\n${frontmatter}\n---\n# body\n`;
	assert.equal(frontmatterProblems("# no frontmatter\n", "a").length, 1);
	assert.equal(
		frontmatterProblems(skill("name: b\ndescription: x"), "a").length,
		1,
	);
	assert.equal(
		frontmatterProblems(skill("name: A_b\ndescription: x"), "A_b").length,
		1,
	);
	assert.equal(frontmatterProblems(skill("name: a"), "a").length, 1);
	assert.equal(
		frontmatterProblems(skill(`name: a\ndescription: ${"x".repeat(1025)}`), "a")
			.length,
		1,
	);
});
