import Link from "next/link";
import type { BlogPost } from "@/types";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedPages } from "@/components/sections/RelatedPages";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SchemaScript } from "@/components/seo/SchemaScript";
import { blogCategoriesBySlug } from "@/data/blog";
import { serviceRefs, serviceHubRef, blogRefs } from "@/lib/links";
import { articleSchema } from "@/lib/schema";
import { blogPath, blogCategoryPath } from "@/lib/routes";

/**
 * Parses a controlled subset of markdown link syntax — [text](/path/) — inside a
 * text string. Internal paths only. Not a general markdown renderer: no external
 * URLs, no other markdown syntax, no HTML injection. Used for both paragraphs and
 * bullets in this template.
 */
function renderParagraphWithLinks(text: string, keyPrefix: string) {
  const linkPattern = /\[([^\]]+)\]\((\/[^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let matchIndex = 0;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <Link
        key={`${keyPrefix}-link-${matchIndex}`}
        href={match[2]}
        className="font-medium text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
      >
        {match[1]}
      </Link>,
    );
    lastIndex = linkPattern.lastIndex;
    matchIndex += 1;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function BlogPostTemplate({ post }: { post: BlogPost }) {
  const category = blogCategoriesBySlug[post.categorySlug];
  const path = blogPath(post.slug);

  const relatedServices = [
    ...(post.primaryServiceSlug ? serviceRefs([post.primaryServiceSlug]) : []),
    ...(post.hubSlug && serviceHubRef(post.hubSlug) ? [serviceHubRef(post.hubSlug)!] : []),
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
          ...(category ? [{ name: category.title, path: blogCategoryPath(category.slug) }] : []),
          { name: post.title, path },
        ]}
      />

      <Section spacing="compact" containerSize="narrow">
        {category && (
          <Badge tone="brand" className="mb-4">
            {category.title}
          </Badge>
        )}
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">{post.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-body">{post.excerpt}</p>
      </Section>

      <Container size="narrow" className="pb-4">
        <article className="space-y-10">
          {post.body?.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl font-bold text-ink">{section.heading}</h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed text-body">
                    {renderParagraphWithLinks(paragraph, `${section.heading}-p${index}`)}
                  </p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet, bulletIndex) => (
                    <li key={bullet} className="flex items-start gap-3 text-body">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                      <span>{renderParagraphWithLinks(bullet, `${section.heading}-b${bulletIndex}`)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </Container>

      {relatedServices.length > 0 && (
        <RelatedPages
          eyebrow="Get help"
          title="Related services"
          items={relatedServices}
          tone="muted"
          columns={2}
        />
      )}

      {post.relatedPostSlugs && blogRefs(post.relatedPostSlugs).length > 0 && (
        <RelatedPages
          eyebrow="Keep reading"
          title="Related articles"
          items={blogRefs(post.relatedPostSlugs)}
        />
      )}

      {post.faqs && post.faqs.length > 0 && <FaqSection faqs={post.faqs} />}

      <CtaBand primaryCta={post.cta?.primary} secondaryCta={post.cta?.secondary} />

      <SchemaScript
        schema={articleSchema({
          title: post.title,
          description: post.meta.description,
          path,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
        })}
      />
    </>
  );
}
