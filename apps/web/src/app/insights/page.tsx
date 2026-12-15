import { Publications, labels } from "@/components/content/Publications";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Landmark,
  MessageCircle,
  Newspaper,
  Search,
  UsersRound,
} from "lucide-react";
import { EditorialImage } from "@/components/content/EditorialImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { insightCategories } from "@/content/insightCategories";
import { insightVisuals } from "@/content/visuals";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Knowledge, evidence and community voices from SPiD's climate work.",
  alternates: { canonical: "/insights" },
};

const insightIcons = [Landmark, MessageCircle, Search, UsersRound, Newspaper];

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const filter = type && Object.hasOwn(labels, type) ? type : undefined;
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Insights</p>
          <h1 className="h1">Knowledge. Evidence. Community Voices.</h1>
          <p className="lead">
            Research, policy analysis and learning that connect local climate
            realities with wider decisions.
          </p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">What we publish</p>
            <h2 className="h2">Evidence for action and learning</h2>
          </div>
          <div className="grid-3">
            {insightCategories.map((category, index) => {
              const Icon = insightIcons[index];
              const visual = insightVisuals[index];
              return (
                <Link
                  className="card insight-theme-card"
                  key={category.slug}
                  href={`/insights/category/${category.slug}`}
                >
                  <EditorialImage
                    src={visual.src}
                    alt={visual.alt}
                    sizes="(min-width: 768px) 25rem, calc(100vw - 2rem)"
                    className="insight-card-image"
                    priority={index === 0}
                  />
                  <div className="insight-card-content">
                    <Icon className="card-icon" aria-hidden="true" />
                    <h3>{category.label}</h3>
                    <p>{category.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section id="publications" className="section mist">
        <div className="container">
          <h2 className="h2">Latest insights</h2>
          <nav
            className="publication-filters"
            aria-label="Filter by publication type"
          >
            {Object.entries({ all: "All", ...labels }).map(([key, label]) => (
              <Link
                key={key}
                aria-current={(filter || "all") === key ? "page" : undefined}
                href={
                  (key === "all" ? "/insights" : "/insights?type=" + key) +
                  "#publications"
                }
              >
                {label}
              </Link>
            ))}
          </nav>
          <Publications filter={filter} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ButtonLink href="/our-work" variant="secondary">
            Explore Our Work
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
