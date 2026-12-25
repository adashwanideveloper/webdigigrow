import Link from "next/link";
import "@/styles/guides.css";
import Magazines from "@/components/home/Magazines";
import Icon from "@/components/ui/Icon";
import { blogPosts } from "@/data/blogPosts";
import { homeGuides } from "@/data/home";

// Three guides as magazines on a shelf. Title and summary come from the guide
// itself (content/blog), the cover from homeGuides in data/home.js. Styles:
// styles/guides.css (gd-).
const items = homeGuides.map((g) => ({ ...g, post: blogPosts.find((p) => p.slug === g.slug) })).filter((g) => g.post);

export default function Guides() {
  return (
    <section className="gd" id="guides">
      <Magazines items={items.map(({ post, ...g }) => ({ ...g, title: post.title, excerpt: post.excerpt, tag: post.tag }))}>
        <div>
          <h2>Read this before you hire anyone</h2>
          <p>{blogPosts.length} practical guides on websites, apps, CRM and SEO, written for business owners.</p>
        </div>
        <Link className="hx-btn" href="/blog">
          All guides <Icon name="arrowRight" size={18} />
        </Link>
      </Magazines>
    </section>
  );
}
