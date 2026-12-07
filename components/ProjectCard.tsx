import type { Project } from "./projects";

function Tags({ label, items, kind }: { label: string; items?: string[]; kind: "lead" | "support" }) {
  if (!items?.length) return null;
  return (
    <div className="pj-row">
      <span className="pj-label">{label}</span>
      <ul className="pj-tags">
        {items.map((t) => <li key={t} className={kind === "lead" ? "tag tag-lead" : "tag tag-support"}>{t}</li>)}
      </ul>
    </div>
  );
}

export function ProjectCard({ p, small = false }: { p: Project; small?: boolean }) {
  return (
    <article className={small ? "pj pj-small" : "pj card rv"}>
      <header className="pj-head">
        <span className="pj-mono" aria-hidden="true">{p.initials}</span>
        <div style={{ minWidth: 0 }}>
          <h3 className="pj-name">{p.name}</h3>
          <p className="pj-meta">{p.role} · {p.period}{!small && <span className="pj-status-inline"> · {p.status}</span>}</p>
        </div>
        {!small && <span className={`pj-status${p.status === "En cours" ? " is-live" : ""}`}>{p.status}</span>}
      </header>
      <p className="pj-desc">{p.description}</p>
      <Tags label="Aux commandes" items={p.lead} kind="lead" />
      <Tags label="En appui" items={p.support} kind="support" />
      {p.related?.length ? (
        <div className="pj-row"><span className="pj-label">Projets</span><span className="pj-related">{p.related.join(" · ")}</span></div>
      ) : null}
      {p.children?.length ? (
        <div className="pj-children">
          {p.children.map((c) => <ProjectCard key={c.name} p={c} small />)}
        </div>
      ) : null}
    </article>
  );
}

export function TagLegend() {
  return (
    <div className="pj-legend">
      <span><span className="tag tag-lead">Aux commandes</span> ce que j'ai fait moi-même</span>
      <span><span className="tag tag-support">En appui</span> ce sur quoi j'ai épaulé le porteur</span>
    </div>
  );
}
