import test from "node:test";
import assert from "node:assert/strict";
import { careerFor, entries, type Entry } from "../src/content/career.ts";

const job: Entry = {
  type: "work",
  company: "Example",
  role: { pt: "Engenheiro de Software", en: "Software Engineer" },
  start: "2028-08",
  end: null,
  technologies: ["AWS", "Java"],
};
const masters: Entry = {
  type: "education",
  institution: "University",
  degree: { pt: "Mestrado em Computação", en: "MSc in Computing" },
  start: "2029-03",
  end: null,
  technologies: ["PyTorch"],
};
const previous: Entry = {
  type: "work",
  company: "Previous",
  role: "Developer",
  start: "2027-01",
  end: "2028-07",
  technologies: ["Rust"],
};

test("new job supplies the role, headline, summary, timeline and skills in both languages", () => {
  const pt = careerFor("pt", [job, previous]);
  assert.equal(pt.headline, "Engenheiro de Software · Example");
  assert.equal(pt.timeline[0].date, "Jan 2027 – Jul 2028");
  assert.equal(pt.timeline[0].active, false);
  assert.equal(pt.timeline[1].active, true);
  assert.match(pt.summary, /AWS/);
  assert.ok(pt.skills.includes("Rust"));
  assert.equal(pt.skills.filter((s) => s === "Java").length, 1);
  assert.ok(pt.groups.some(([, tools]) => tools.includes("AWS")));
  assert.equal(careerFor("en", [previous, job]).position, "Software Engineer");
});

test("overlapping degree does not replace the active job", () => {
  const profile = careerFor("pt", [masters, job]);
  assert.match(
    profile.summary,
    /Mestrado em Computação · University \(em andamento\)/,
  );
  assert.equal(profile.role, "Engenheiro de Software");
  assert.equal(profile.timeline.filter((m) => m.active).length, 2);
  assert.ok(profile.skills.includes("PyTorch"));
  assert.ok(profile.chapter.paragraphs.some((p) => p.includes("Mestrado")));
  assert.ok(!profile.summary.includes("PyTorch"));
  const en = careerFor("en", [job, masters]);
  assert.match(en.summary, /MSc in Computing/);
  assert.equal(en.headline, "Software Engineer · Example");
});

test("completed jobs and degrees move into history without leaving stale titles", () => {
  const profile = careerFor("pt", [previous, { ...masters, end: "2031-02" }]);
  assert.equal(profile.company, "");
  assert.equal(profile.role, "");
  assert.doesNotMatch(profile.summary, /em andamento|Previous/);
  assert.equal(
    careerFor("en", [masters]).position,
    "MSc in Computing · University",
  );
});

test("invalid dates fail during build", () => {
  for (const start of ["2025-13", "2025-00", "Jan 2027"])
    assert.throws(() => careerFor("pt", [{ ...job, start }]));
  assert.throws(() => careerFor("en", [{ ...masters, end: "2028-01" }]));
});

test("both translations compile from the same timeline", () => {
  for (const lang of ["pt", "en"] as const)
    assert.equal(careerFor(lang).timeline.length, entries.filter(e => e.type !== "certification").length);
});

test("project examples identify the tools used in both locales", () => {
  for (const lang of ["pt", "en"] as const) {
    const { groups } = careerFor(lang);
    const examples = groups.find(([area]) => area === "DevOps & CI/CD")![2];
    assert.deepEqual(examples.map(e => e.evidence), ["GitHub Actions", "Docker Compose"]);
    assert.ok(examples.every(e => !/portfolio|project-cv/i.test(e.url)));
    for (const [, , links] of groups) {
      assert.equal(new Set(links.map(e => e.url)).size, links.length);
      assert.ok(links.every(e => e.evidence && e.name && e.url));
    }
  }
});

const credential: Entry = {
  type: "certification", issuer: "Example", name: {pt:"Nuvem", en:"Cloud"},
  start: "2029-04", expires: "2032-04", technologies: ["Kubernetes"],
  credentialUrl: "https://example.org/verify",
};

test("credentials are optional and independent of employment and education", () => {
  assert.deepEqual(careerFor("pt", [job]).certifications, []);
  const source = [masters, credential, previous, job];
  const profile = careerFor("pt", source);
  assert.deepEqual(profile.work.map(m => m.entry), [job, previous]);
  assert.deepEqual(profile.education.map(m => m.entry), [masters]);
  assert.equal(profile.timeline.length, 3);
  assert.equal(profile.headline, careerFor("pt", [job]).headline);
  assert.equal(profile.certifications[0].expires, "Abr 2032");
  assert.equal(careerFor("en", source).certifications[0].name, "Cloud");
  assert.ok(profile.skills.includes("Kubernetes"));
  assert.ok(profile.groups.some(([,tools]) => tools.includes("Kubernetes")));
});

test("credentials sort newest first and validate dates and links", () => {
  const latest: Entry = {type:"certification", issuer:"Example", name:"B", start:"2030-01"};
  const items = careerFor("en", [credential, latest]).certifications;
  assert.equal(items[0].entry, latest);
  assert.equal(items[0].expires, undefined);
  assert.throws(() => careerFor("pt", [{...latest, expires:"2029-01"}]));
  assert.throws(() => careerFor("pt", [{...latest, credentialUrl:"javascript:void(0)"}]));
});

test("degree shows the full study period in both languages", () => {
  for (const lang of ["pt","en"] as const) {
    const degree = careerFor(lang).education.find(item => item.organization.includes("IFCE"));
    assert.equal(degree?.date, "Mar 2023 – Jun 2027");
    assert.equal(degree?.active, false);
  }
});

test("the journey interleaves academic events with jobs without splitting recruiter periods", () => {
  const course = {...masters, start:"2026-03", end:"2029-06"};
  for (const lang of ["pt", "en"] as const) {
    const profile = careerFor(lang, [job, course, previous]);
    assert.deepEqual(profile.journey.map(m => m.at), ["2026-03","2027-01","2028-08","2029-06"]);
    assert.equal(profile.journey[2].active, true);
    assert.equal(profile.journey[3].active, false);
    assert.equal(profile.education.length, 1);
    assert.equal(profile.education[0].date, "Mar 2026 – Jun 2029");
    assert.equal(careerFor(lang, [masters]).journey.length, 1);
  }
});
