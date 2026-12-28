export type Locale = "pt" | "en";
export type Text = string | Record<Locale, string>;
type Period = {
  start: string;
  end?: string | null;
  technologies?: readonly string[];
  summary?: Text;
  paragraphs?: readonly Text[];
};
type Certification = {
  type: "certification";
  name: Text;
  issuer: Text;
  start: string;
  expires?: string;
  credentialUrl?: string;
  badge?: string;
  technologies?: readonly string[];
};
export type Entry = Certification | Period &
  (
    | { type: "work"; company: Text; role: Text; shortName?: Text }
    | { type: "education"; institution: Text; degree: Text }
  );

export function local(value: Text, lang: Locale) {
  return typeof value === "string" ? value : value[lang];
}

function month(value: string, lang: Locale) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value))
    throw Error("Data inválida, use AAAA-MM: " + value);
  const [year, m] = value.split("-");
  const names =
    lang === "pt"
      ? "Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez"
      : "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec";
  return names.split(" ")[Number(m) - 1] + " " + year;
}

export function buildCareer(entries: readonly Entry[], lang: Locale) {
  const certifications = entries
    .filter(e => e.type === "certification")
    .sort((a,b) => b.start.localeCompare(a.start))
    .map(entry => {
      const issued = month(entry.start, lang);
      const expires = entry.expires === undefined ? undefined : month(entry.expires, lang);
      if (entry.expires && entry.expires < entry.start)
        throw Error("Validade anterior à emissão: " + entry.start);
      if (entry.credentialUrl !== undefined && new URL(entry.credentialUrl).protocol !== "https:")
        throw Error("A credencial precisa de um link HTTPS");
      return { entry, issued, expires, name: local(entry.name, lang), organization: local(entry.issuer, lang) };
    });
  const ordered = entries.filter(e => e.type !== "certification").sort((a, b) => a.start.localeCompare(b.start));
  const timeline = ordered.map((entry) => {
    const start = month(entry.start, lang);
    if (
      entry.end !== undefined &&
      entry.end !== null &&
      entry.end < entry.start
    )
      throw Error("Fim anterior ao início: " + entry.start);
    const end = entry.end == null ? "" : month(entry.end, lang);
    const date = end
      ? (entry.end!.slice(0, 4) === entry.start.slice(0, 4)
          ? start.slice(0, 3)
          : start) +
        " – " +
        end
      : start;
    const organization = local(
      entry.type === "work" ? entry.company : entry.institution,
      lang,
    );
    const title = local(
      entry.type === "work" ? entry.role : entry.degree,
      lang,
    );
    return { date, organization, title, active: entry.end === null, entry };
  });
  // Only the narrative view splits an academic period into dated events.
  const journey = timeline.flatMap(item => {
    const { entry } = item;
    const first = { ...item, at: entry.start };
    if (entry.type !== "education" || !entry.end) return [first];
    return [
      { ...first, date: month(entry.start, lang) + (lang === "pt" ? " · Ingresso" : " · Started") },
      { ...item, at: entry.end, date: month(entry.end, lang) + (lang === "pt" ? " · Conclusão" : " · Completed") },
    ];
  }).sort((a, b) => a.at.localeCompare(b.at));

  const jobs = ordered.filter((e) => e.type === "work");
  const current = jobs.filter((e) => e.end === null).at(-1);
  const studies = ordered
    .filter((e) => e.type === "education")
    .filter((e) => e.end === null);
  const company = current
    ? local(current.shortName ?? current.company, lang)
    : "";
  const role = current ? local(current.role, lang) : "";
  const degrees = studies.map(
    (e) => local(e.degree, lang) + " · " + local(e.institution, lang),
  );
  const position =
    role ||
    degrees[0] ||
    (lang === "pt" ? "Perfil profissional" : "Professional profile");
  const headline = [position, company].filter(Boolean).join(" · ");
  const focus = timeline
    .filter((i) => i.active)
    .flatMap((i) => i.entry.technologies ?? []);
  const highlights = current?.summary
    ? local(current.summary, lang)
    : current
      ? headline +
        (current.technologies?.length
          ? " — " + current.technologies.join(", ")
          : "") +
        "."
      : "";
  const education = ordered
    .filter((e) => e.type === "education")
    .map((e) => {
      if (e.summary) return local(e.summary, lang);
      const label = local(e.degree, lang) + " · " + local(e.institution, lang);
      return e.end === null
        ? label + " (" + (lang === "pt" ? "em andamento" : "in progress") + ")."
        : label + ".";
    });
  const summary =
    [highlights, ...education].filter(Boolean).join(" ") || position;
  const employers = [
    ...new Set(jobs.map((e) => local(e.shortName ?? e.company, lang))),
  ];
  const paragraphs = timeline.flatMap(({ entry, organization, title }) => {
    if (entry.paragraphs !== undefined)
      return entry.paragraphs.map((t) => local(t, lang));
    return [
      entry.summary
        ? local(entry.summary, lang)
        : title + " · " + organization + ".",
    ];
  });
  return {
    timeline,
    journey,
    certifications,
    work: timeline.filter(item => item.entry.type === "work").reverse(),
    education: timeline.filter(item => item.entry.type === "education").reverse(),
    company,
    role,
    position,
    headline,
    summary,
    paragraphs,
    employers,
    focus,
    degrees,
  };
}
