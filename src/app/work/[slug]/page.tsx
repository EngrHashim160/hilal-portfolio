import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomMDX } from "@/components/mdx";
import { getPosts } from "@/app/utils/utils";
import { routes } from "@/app/resources";
import { featuredProjects, shareImage } from "@/app/resources/showcase";
import { clientProjects } from "@/app/resources/clientProjects";
import { social } from "@/app/resources/content";
import { formatDate } from "@/app/utils/formatDate";
import { about } from "@/app/resources/content";
import ScrollToHash from "@/components/ScrollToHash";
import styles from "../work.module.scss";

type WorkParams = { params: { slug: string } };

function getProjects() {
  return getPosts(["src", "app", "work", "projects"]);
}

export function generateStaticParams() {
  return routes["/work"] ? getProjects().map(({ slug }) => ({ slug })) : [];
}

export function generateMetadata({ params: { slug } }: WorkParams): Metadata {
  if (!routes["/work"]) return {};

  const project = getProjects().find((entry) => entry.slug === slug);
  if (!project) return {};

  const { title, summary: description, publishedAt, images, image } = project.metadata;
  const url = `/work/${slug}`;
  const preview = [image, ...images].find((src) => /\.(?:png|jpe?g|webp)$/i.test(src ?? "")) ?? shareImage;

  return {
    title: `${title} | Hilal Ahmad`,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", publishedTime: publishedAt, images: [preview] },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  };
}

export default function Project({ params: { slug } }: WorkParams) {
  if (!routes["/work"]) notFound();

  const projects = getProjects();
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const { title, summary, tag, publishedAt, images, image, link } = project.metadata;
  const featured = featuredProjects.find((entry) => entry.slug === slug);
  const review = clientProjects.find((entry) => entry.slug === slug);
  const upwork = social.find((item) => item.name === "Upwork")?.link;
  const [cover, ...additionalImages] = images.length ? images : image ? [image] : [];
  const related = featuredProjects.filter((entry) => entry.slug !== slug).slice(0, 2);

  return (
    <article className={styles.caseStudy}>
      <header className={styles.caseHeader}>
        <Link className={styles.back} href="/work">All projects</Link>
        <p className={styles.eyebrow}>{featured?.category ?? (tag || "Case study")}</p>
        <h1>{title}</h1>
        <p className={styles.summary}>{summary}</p>
        <div className={styles.caseMeta}>
          {publishedAt && <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>}
          {featured?.tools && <span>{featured.tools.join(" · ")}</span>}
          {/^https?:\/\//i.test(link ?? "") && <a href={link}>Project source</a>}
        </div>
      </header>

      {cover && (
        <figure className={styles.caseArtwork}>
          <div>
            <Image src={cover} alt={featured?.imageAlt ?? `${title} project artwork`} fill priority sizes="(max-width: 760px) 90vw, 1000px" />
          </div>
          <figcaption>{featured?.artwork === "workflow" ? "Workflow screenshot" : featured?.artwork === "diagram" ? "Workflow diagram" : "Project artwork"}</figcaption>
        </figure>
      )}

      <div className={styles.caseBody}>
        <CustomMDX source={project.content} />
        {review && (
          <section className={styles.caseReview} aria-labelledby="client-feedback">
            <h2 id="client-feedback">Client feedback</h2>
            <p><strong>5.0 out of 5</strong> · Upwork · {review.date}</p>
            <blockquote>“{review.quote}”</blockquote>
            {upwork && <a href={upwork}>Hilal’s Upwork profile</a>}
          </section>
        )}
        {additionalImages.length > 0 && <section className={styles.additionalImages} aria-labelledby="workflow-images">
          <h2 id="workflow-images">More from the workflow</h2>
          {additionalImages.map((src, index) => (
            <figure key={src} className={styles.caseArtwork}>
              <div><Image src={src} alt={`${title} workflow detail ${index + 1}`} fill sizes="(max-width: 760px) 90vw, 700px" /></div>
            </figure>
          ))}
        </section>}
      </div>

      <aside className={styles.caseFooter} aria-label="Next steps">
        <div>
          <h2>More case studies</h2>
          {related.map((entry) => <Link key={entry.slug} href={`/work/${entry.slug}`}>{entry.title}</Link>)}
        </div>
        <a className={styles.caseCta} href={about.calendar.link}>Discuss a similar project</a>
      </aside>
      <ScrollToHash />
    </article>
  );
}
