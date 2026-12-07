import { notFound } from 'next/navigation';
import { CTA, Footer, Header, JsonLd } from '../../components';
import { blogDetails, blogPosts, site } from '../../data';
import { sep22BlogArticles, getSep22BlogMetadata, renderSep22BlogArticle } from '../../sep22-content';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (sep22BlogArticles[slug]) return getSep22BlogMetadata(slug);
  const post = blogPosts.find((item) => item.slug === slug);
  const detail = (blogDetails as Record<string, BlogDetail | undefined>)[slug];
  const canonical = `https://${site.domain.toLowerCase()}/blog/${slug}`;
  return {
    title: post?.title || 'Guide',
    description: post?.excerpt,
    alternates: { canonical },
    openGraph: {
      title: post?.title || 'Guide',
      description: post?.excerpt,
      url: canonical,
      type: 'article',
      modifiedTime: detail?.updated,
    },
  };
}

type ServiceHandoff = { href: string; label: string; copy?: string; title?: string; body?: string };
type BlogDetail = {
  updated: string;
  takeaways: readonly string[];
  fitRows?: readonly { signal: string; example: string; reason: string }[];
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
  brief?: readonly string[];
  faqs?: readonly { q: string; a: string }[];
  sources: readonly { name: string; url: string; note?: string }[];
  related?: readonly string[];
  serviceHandoff?: ServiceHandoff;
  published?: string;
};
type PublishedBlogDetail = BlogDetail;

const serviceHandoffs: Record<string, ServiceHandoff> = {
  'philippines-operations-support-sop': {
    href: '/services/sop-documentation',
    label: 'SOP documentation support',
    copy: 'If your team has chosen the first queue but still needs the instructions written down,',
  },
  'philippines-ecommerce-order-support': {
    href: '/services/order-operations',
    label: 'order operations support',
    copy: 'If order checks, status notes, and exceptions already have clear rules but still need a steady owner,',
  },
  'philippines-backup-coverage-schedule': {
    href: '/services/workforce-scheduling',
    label: 'workforce scheduling support',
    copy: 'If the backup list, handoff notes, and on-call windows are clear but still need to become a workable schedule,',
  },
};

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (sep22BlogArticles[slug]) return renderSep22BlogArticle(slug);
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const detail = (blogDetails as Record<string, BlogDetail | undefined>)[post.slug];
  const datedDetail = detail as PublishedBlogDetail | undefined;
  const baseUrl = `https://${site.domain.toLowerCase()}`;
  const postUrl = `${baseUrl}/blog/${post.slug}`;
  const relatedSlugs = ((detail as (BlogDetail & { related?: string[] }) | undefined)?.related || blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3).map((item) => item.slug)).slice(0, 3);
  const bodyLinks = relatedSlugs.slice(0, 2).map((relatedSlug) => blogPosts.find((item) => item.slug === relatedSlug)).filter(Boolean);
  const serviceHandoff = (detail as (BlogDetail & { serviceHandoff?: ServiceHandoff }) | undefined)?.serviceHandoff || serviceHandoffs[post.slug];
  const serviceHandoffCopy = serviceHandoff?.copy || serviceHandoff?.body;

  if (!detail) {
    return (
      <>
        <Header />
        <main id="main-content" className="section">
          <article className="container article-shell">
            <p className="eyebrow">{site.brand} guide</p>
            <h1>{post.title}</h1>
            <p className="lead">{post.excerpt}</p>
            <div className="card article-fallback">
              <h2>The short answer</h2>
              <p>Start with one role, a short task list, and a weekly scorecard. Do not outsource a messy process until examples and rules are clear.</p>
              <h2>What to prepare</h2>
              <ul>
                <li>Task examples and sample replies</li>
                <li>Tool access and permission rules</li>
                <li>Daily output target</li>
                <li>Escalation rules for anything sensitive</li>
              </ul>
            </div>
          </article>
          <CTA />
        </main>
        <Footer />
      </>
    );
  }

  const isOctober27 = post.slug.endsWith('-2026-10-27');
  const isOctober28 = post.slug.endsWith('-2026-10-28');
  const isNovember02 = post.slug.endsWith('-2026-11-02');
  const isNovember03 = post.slug.endsWith('-2026-11-03');
  const isNovember05 = 'publicationDate' in post && post.publicationDate === '2026-11-05';
  const isNovember06 = 'publicationDate' in post && post.publicationDate === '2026-11-06';
  const isNovember07 = 'publicationDate' in post && post.publicationDate === '2026-11-07';
  const isNovember08 = 'publicationDate' in post && post.publicationDate === '2026-11-08';
  const isNovember09 = 'publicationDate' in post && post.publicationDate === '2026-11-09';
  const isNovember10 = 'publicationDate' in post && post.publicationDate === '2026-11-10';
  const isNovember16 = 'publicationDate' in post && post.publicationDate === '2026-11-16';
  const isNovember17 = 'publicationDate' in post && post.publicationDate === '2026-11-17';
  const isNovember18 = 'publicationDate' in post && post.publicationDate === '2026-11-18';
  const isNovember19 = 'publicationDate' in post && post.publicationDate === '2026-11-19';
  const isNovember20 = 'publicationDate' in post && post.publicationDate === '2026-11-20';
  const isNovember21 = 'publicationDate' in post && post.publicationDate === '2026-11-21';
  const isNovember22 = 'publicationDate' in post && post.publicationDate === '2026-11-22';
  const isNovember23 = 'publicationDate' in post && post.publicationDate === '2026-11-23';
  const isNovember24 = 'publicationDate' in post && post.publicationDate === '2026-11-24';
  const isNovember04 = 'publicationDate' in post && post.publicationDate === '2026-11-04';
  const isCurrentBatch = isOctober27 || isOctober28 || isNovember02 || isNovember03 || isNovember04 || isNovember05 || isNovember06 || isNovember07 || isNovember08 || isNovember09 || isNovember10 || isNovember16 || isNovember17 || isNovember18 || isNovember19 || isNovember20 || isNovember21 || isNovember22 || isNovember23 || isNovember24;
  const batchImage = 'image' in post && typeof post.image === 'string' ? post.image : null;
  const heroImage = (isNovember04 || isNovember05 || isNovember06 || isNovember07 || isNovember08 || isNovember09 || isNovember10 || isNovember16 || isNovember17 || isNovember18 || isNovember19 || isNovember20 || isNovember21 || isNovember22 || isNovember23 || isNovember24)
    ? batchImage
    : isOctober27
      ? `/daily27/outsourcedlabor/${post.slug}.png`
      : isOctober28
        ? `/daily28/outsourcedlabor/${post.slug}.png`
        : isNovember02
          ? `/daily02/outsourcedlabor/${post.slug}.png`
          : isNovember03
            ? `/daily03/outsourcedlabor/${post.slug}.png`
            : null;
  const tocSections = detail.sections.map((section, index) => ({
    id: `section-${index}`,
    heading: section.heading,
  }));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${postUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        dateModified: detail.updated,
        datePublished: datedDetail?.published || detail.updated,
        mainEntityOfPage: { '@id': `${postUrl}#webpage` },
        author: { '@type': 'Organization', name: site.brand, url: baseUrl },
        publisher: { '@type': 'Organization', name: site.brand, url: baseUrl },
        citation: detail.sources.map((source) => source.url),
        hasPart: detail.sections.map((section, index) => ({
          '@type': 'WebPageElement',
          position: index + 1,
          name: section.heading,
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${postUrl}#webpage`,
        name: post.title,
        url: postUrl,
        description: post.excerpt,
        mainEntity: { '@id': `${postUrl}#article` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${postUrl}#faq`,
        mainEntity: (detail.faqs ?? []).map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${baseUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main id="main-content" className="article-page">
        <JsonLd data={schema} />
        <article className={`container article-shell${isCurrentBatch ? ' article-shell-toc' : ''}`}>
          <header className="article-header">
            <p className="eyebrow">Role planning guide</p>
            <h1>{post.title}</h1>
            <p className="lead">{post.excerpt}</p>
            <div className="article-meta">
              <span>{post.minutes} min read</span>
              {datedDetail?.published ? <time dateTime={datedDetail.published}>Published {new Date(`${datedDetail.published}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time> : null}
              <time dateTime={detail.updated}>Updated {new Date(`${detail.updated}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>
            </div>
          </header>

          {heroImage ? <img className="article-hero" src={heroImage} alt={`${post.title} article thumbnail`} width="1200" height="630" style={{ width: '100%', height: 'auto', borderRadius: '22px', margin: '0 0 34px' }} /> : null}

          {isCurrentBatch && tocSections.length >= 1 ? <>
            <details className="o22-mobile"><summary>On this page</summary><nav aria-label="Table of contents mobile">{tocSections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.heading}</a>)}</nav></details>
            <nav className="o22-aside" aria-label="Table of contents" style={{ position: 'sticky', top: '96px' }}><strong>Contents</strong>{tocSections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.heading}</a>)}</nav>
          </> : null}

          <aside className="takeaway-box" aria-labelledby="takeaway-title">
            <p className="eyebrow" id="takeaway-title">Quick takeaways</p>
            <ul>{detail.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>

          {detail.fitRows?.length ? <section className="fit-matrix" aria-labelledby="fit-title">
            <div className="module-heading">
              <p className="eyebrow">Scope check</p>
              <h2 id="fit-title">Is this work ready to hand off?</h2>
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Signal</th><th>Example</th><th>Why it matters</th></tr></thead>
                <tbody>{detail.fitRows.map((row) => <tr key={row.signal}><th>{row.signal}</th><td>{row.example}</td><td>{row.reason}</td></tr>)}</tbody>
              </table>
            </div>
          </section> : null}

          <div className="article-body">
            {detail.sections.map((section, index) => (
              <section key={section.heading}>
                <h2 id={isOctober27 || isNovember02 || isNovember03 || isNovember04 || isNovember05 || isNovember06 || isNovember07 || isNovember08 || isNovember09 || isNovember10 || isNovember16 || isNovember17 || isNovember18 || isNovember19 || isNovember20 || isNovember21 || isNovember22 || isNovember23 || isNovember24 ? `section-${index}` : undefined}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            {serviceHandoff && serviceHandoffCopy ? <p>{serviceHandoffCopy} <a href={serviceHandoff.href}>{serviceHandoff.label}</a> can turn approved examples, decision lines, and review rules into a draft your manager can check. The manager still owns exceptions and final approval.</p> : null}
            <p>For the next step, compare this workflow with <a href={bodyLinks[0] ? `/blog/${bodyLinks[0].slug}` : '/blog'}>{bodyLinks[0]?.title || 'the role planning guide'}</a> and <a href={bodyLinks[1] ? `/blog/${bodyLinks[1].slug}` : '/services'}>{bodyLinks[1]?.title || 'the operations guide'}</a>. For access and oversight, use the <a href={detail.sources[0].url} target="_blank" rel="noreferrer">authoritative planning reference</a> alongside your own policy.</p>
          </div>

          {detail.brief?.length ? <section className="brief-box" aria-labelledby="brief-title">
            <p className="eyebrow">Copy-ready example</p>
            <h2 id="brief-title">A simple role brief</h2>
            <p>Replace the order details with your own work. Keep the decision line.</p>
            <ul>{detail.brief.map((line) => <li key={line}>{line}</li>)}</ul>
          </section> : null}

          {detail.faqs?.length ? <section className="article-faq" aria-labelledby="faq-title">
            <p className="eyebrow">Buyer questions</p>
            <h2 id="faq-title">Filipino staffing planning FAQ</h2>
            <div className="cards">{detail.faqs.map((faq) => <div className="card" key={faq.q}><h3>{faq.q}</h3><p>{faq.a}</p></div>)}</div>
          </section> : null}

          <section className="source-list" aria-labelledby="sources-title">
            <p className="eyebrow">Sources</p>
            <h2 id="sources-title">Planning references</h2>
            <ol>{detail.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.name}</a>{source.note ? <p>{source.note}</p> : null}</li>)}</ol>
          </section>
          <section className="article-related" aria-labelledby="related-title">
            <p className="eyebrow">Keep planning</p>
            <h2 id="related-title">Related articles</h2>
            <div className="cards">{relatedSlugs.map((relatedSlug) => {
              const related = blogPosts.find((item) => item.slug === relatedSlug);
              return related ? <div className="card" key={related.slug}><h3><a href={`/blog/${related.slug}`}>{related.title}</a></h3><p>{related.excerpt}</p></div> : null;
            })}</div>
          </section>
        </article>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
