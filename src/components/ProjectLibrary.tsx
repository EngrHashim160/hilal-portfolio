"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import type { ShowcaseProject } from "@/app/resources/showcase";
import styles from "@/app/work/work.module.scss";
import { ShowcaseCard } from "./ShowcaseCard";

const filters = ["All projects", "GoHighLevel", "AI & Agents", "n8n", "Make.com"] as const;

export function ProjectLibrary({ projects }: { projects: ShowcaseProject[] }) {
  const [category, setCategory] = useState<(typeof filters)[number]>("All projects");
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = projects.filter((project) => {
    const details = [project.title, project.description, project.category, ...(project.tools ?? [])]
      .join(" ").toLowerCase();
    return (category === "All projects" || project.category === category) &&
      words.every((word) => details.includes(word));
  });

  function reset() {
    setCategory("All projects");
    setQuery("");
  }

  return (
    <section aria-labelledby="browse-projects">
      <h2 className={styles.srOnly} id="browse-projects">Browse projects</h2>
      <div className={styles.controls}>
        <div className={styles.filters} role="group" aria-label="Project category">
          {filters.map((filter) => (
            <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
              {filter}
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <span className={styles.srOnly}>Search projects</span>
          <FiSearch aria-hidden="true" />
          <input type="search" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
        </label>
      </div>
      <p className={styles.resultCount} role="status">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      {filtered.length ? (
        <div className={styles.grid}>
          {filtered.map((project) => <ShowcaseCard key={project.slug} project={project} />)}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>No projects match your search.</p>
          <button type="button" onClick={reset}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
