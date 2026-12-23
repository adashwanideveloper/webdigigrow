import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";

export function BlogCard({ post, delay = 0 }) {
  return (
    <article className="post-card" data-reveal style={{ "--delay": `${delay}ms` }}>
      <Link href={`/blog/${post.slug}`} className="post-card__img" tabIndex={-1} aria-hidden="true">
        <Image src={post.image} alt="" width={1200} height={630} sizes="(max-width: 680px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      </Link>
      <div className="post-card__body">
        <div className="post-card__meta">
          <span className="pill">{post.tag || post.category}</span>
          <time dateTime={new Date(post.date).toISOString().slice(0, 10)}>{post.date}</time>
        </div>
        <h3>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="text-link" aria-label={`Read article: ${post.title}`}>
          Read article <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </article>
  );
}

export default function BlogGrid({
  posts,
  heading = true,
  soft = true,
  title = "Guides for growing your business online",
  intro = "Practical advice on websites, apps, SEO and marketing for Indian businesses."
}) {
  return (
    <section className={`section${soft ? " section--soft" : ""}`}>
      <div className="container">
        {heading ? (
          <SectionHead
            align="row"
            title={title}
            intro={intro}
          >
            <Link className="btn btn--ghost" href="/blog">
              All articles
            </Link>
          </SectionHead>
        ) : null}
        <div className="grid grid-3">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} post={post} delay={(i % 3) * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
