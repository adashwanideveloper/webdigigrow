import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogGrid from "@/components/blocks/BlogGrid";
import CtaBand from "@/components/blocks/CtaBand";
import PageHero from "@/components/site/PageHero";
import PageShell from "@/components/site/PageShell";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { blogPosts, getBlogPost } from "@/data/blogPosts";
import { business, SITE_URL, whatsappLink } from "@/data/business";
import { pageMetadata } from "@/data/seo";
import { services } from "@/data/services";
import { solutionForPost } from "@/data/solutions";
import { plainText, wordCount } from "@/lib/blog-source.mjs";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// Next.js 16: params is a Promise and must be awaited.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const meta = pageMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: { url: post.image, alt: post.imageAlt },
    type: "article"
  });
  return { ...meta, openGraph: { ...meta.openGraph, publishedTime: new Date(post.date).toISOString() } };
}

function readingMinutes(post) {
  return Math.max(2, Math.round(wordCount(post) / 200));
}

const isoDate = (d) => new Date(d).toISOString().slice(0, 10);

function anchor(text) {
  return plainText(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Renders [links](/path) and **bold** inside a line of article text.
function Inline({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[3]) parts.push(<strong key={m.index}>{m[3]}</strong>);
    else if (m[2].startsWith("/")) {
      parts.push(
        <Link key={m.index} href={m[2]}>
          {m[1]}
        </Link>
      );
    } else {
      parts.push(
        <a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer">
          {m[1]}
        </a>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Block({ block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={anchor(block.text)}>
          <Inline text={block.text} />
        </h2>
      );
    case "h3":
      return (
        <h3>
          <Inline text={block.text} />
        </h3>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "tip":
      return (
        <p className="prose-tip">
          <Icon name="lightbulb" size={20} />
          <span>
            <Inline text={block.text} />
          </span>
        </p>
      );
    default:
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== post.slug);
  const recent = others.slice(0, 4);
  const related = others.filter((p) => p.category === post.category).slice(0, 3);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const headings = post.content.filter((b) => b.type === "h2");
  // Posts that are the guide for a solution page send readers there; the
  // card borrows the picture of the main service the solution belongs to.
  const solution = solutionForPost(post.slug);
  const solutionParent = solution ? services.find((s) => s.path === solution.parent) : null;
  const service = solution
    ? { path: solution.path, name: solution.name, short: solution.short, image: solutionParent.image, imageAlt: solutionParent.imageAlt }
    : post.service
      ? services.find((s) => s.path === post.service)
      : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_URL}${post.image}`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.updated || post.date).toISOString(),
    wordCount: wordCount(post),
    author: { "@type": "Organization", name: "WebDigiGrow Website & App Development", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: url
  };

  const faqSchema = post.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map(([q, a]) => ({
          "@type": "Question",
          name: plainText(q),
          acceptedAnswer: { "@type": "Answer", text: plainText(a) }
        }))
      }
    : null;

  return (
    <PageShell>
      <JsonLd data={articleSchema} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <PageHero
        eyebrow={post.category}
        icon="bookOpen"
        art={false}
        title={post.title}
        intro={post.excerpt}
        crumbs={[{ href: "/blog", label: "Blog" }]}
        current={post.shortTitle}
      >
        <div className="article__meta">
          <span>
            <Icon name="calendar" size={16} /> <time dateTime={isoDate(post.date)}>{post.date}</time>
          </span>
          {post.updated ? (
            <span>
              <Icon name="activity" size={16} /> Updated <time dateTime={isoDate(post.updated)}>{post.updated}</time>
            </span>
          ) : null}
          <span>
            <Icon name="clock" size={16} /> {readingMinutes(post)} min read
          </span>
          <span>
            <Icon name="users" size={16} /> WebDigiGrow Team
          </span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container article-layout">
          <article>
            <div className="article__cover">
              <Image src={post.image} alt={post.imageAlt} width={1200} height={630} sizes="(max-width: 960px) 100vw, 800px" preload />
            </div>
            {service ? (
              <Link href={service.path} className="post-callout">
                <span className="post-callout__icon">
                  <Icon name={solution ? solution.icon : service.icon} size={18} />
                </span>
                <span>
                  {solution ? "Want this built for your business?" : "Need help with this?"} See our <strong>{service.name}</strong>{" "}
                  service.
                </span>
                <Icon name="arrowRight" size={18} />
              </Link>
            ) : null}
            {headings.length > 3 ? (
              <details className="toc" open>
                <summary>
                  <Icon name="fileText" size={18} /> In this article
                  <Icon name="chevronDown" size={18} />
                </summary>
                <ol>
                  {headings.map((h) => (
                    <li key={h.text}>
                      <a href={`#${anchor(h.text)}`}>{plainText(h.text)}</a>
                    </li>
                  ))}
                </ol>
              </details>
            ) : null}

            <div className="prose">
              {post.content.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            {service ? (
              <Link href={service.path} className="post-service">
                <span className="post-service__img">
                  <Image src={service.image} alt={service.imageAlt} width={380} height={250} sizes="200px" />
                </span>
                <span className="post-service__text">
                  <small>How WebDigiGrow can help</small>
                  <strong>{service.name}</strong>
                  <span>{service.short}</span>
                  <span className="text-link">
                    Explore {service.name.toLowerCase()} <Icon name="arrowRight" size={16} />
                  </span>
                </span>
              </Link>
            ) : null}

            {post.faqs.length ? (
              <section className="post-faq" aria-labelledby="post-faq">
                <h2 id="post-faq">Frequently asked questions</h2>
                <div className="faq__list">
                  {post.faqs.map(([q, a], i) => (
                    <details key={q} className="faq__item" open={i === 0}>
                      <summary>
                        <span>{plainText(q)}</span>
                        <Icon name="plus" size={20} />
                      </summary>
                      <p>
                        <Inline text={a} />
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
            <div className="pill-row" style={{ marginTop: 32 }}>
              <span className="pill">{post.category}</span>
              <span className="pill">{post.tag}</span>
              <a className="pill" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={14} /> Share
              </a>
              <a className="pill" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={14} /> Share
              </a>
            </div>
          </article>

          <aside className="article__aside">
            <div className="aside-card">
              <h3>Need a website or app for your business?</h3>
              <p>Talk to our team for a free consultation and a fixed quote.</p>
              <button type="button" className="btn btn--primary btn--block" data-quote>
                Get a free quote
              </button>
              <a className="btn btn--dark btn--block" href={`tel:${business.phone}`}>
                <Icon name="phone" size={18} /> {business.phoneDisplay}
              </a>
              <a className="btn btn--wa btn--block" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> WhatsApp
              </a>
            </div>
            <nav className="recent-posts" aria-label="Recent articles">
              <h3>Recent articles</h3>
              {recent.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}>
                  <Image src={p.image} alt="" width={168} height={88} />
                  <span>
                    <strong>{p.shortTitle}</strong>
                    <small>{p.date}</small>
                  </span>
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>

      {related.length ? <BlogGrid posts={related} /> : null}
      <CtaBand />
    </PageShell>
  );
}
