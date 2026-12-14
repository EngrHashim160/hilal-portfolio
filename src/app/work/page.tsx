import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPosts } from "@/app/utils/utils";
import { routes } from "@/app/resources";
import { featuredProjects, shareImage } from "@/app/resources/showcase";
import { ProjectLibrary } from "@/components/ProjectLibrary";
import styles from "./work.module.scss";

const title = "Project Library | Hilal Ahmad";
const description = "Explore AI agents, n8n workflows, and Make.com integrations built by Hilal Ahmad.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title, description, url: "/work", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function Work() {
  if (!routes["/work"]) notFound();

  const projects = getPosts(["src", "app", "work", "projects"])
    .sort((a, b) => {
      const rank = (slug: string) => {
        const index = featuredProjects.findIndex((project) => project.slug === slug);
        return index === -1 ? featuredProjects.length : index;
      };
      return rank(a.slug) - rank(b.slug) || b.metadata.publishedAt.localeCompare(a.metadata.publishedAt);
    })
    .map(({ slug, metadata }) => {
      const featured = featuredProjects.find((project) => project.slug === slug);
      return {
        slug,
        title: metadata.title,
        description: metadata.summary,
        category: metadata.tag || "Other",
        image: metadata.images[0] ?? metadata.image,
        imageAlt: featured?.imageAlt,
        artwork: featured?.artwork,
        tools: featured?.tools,
        flow: featured?.flow,
      };
    });

  return (
    <div className={styles.library}>
      <header className={styles.libraryHeading}>
        <p className={styles.eyebrow}>Selected work and project archive</p>
        <h1>Project library.</h1>
        <p>See what each system does, how it connects to the tools people use, and where it takes work off a team’s plate.</p>
      </header>
      <ProjectLibrary projects={projects} />
    </div>
  );
}
