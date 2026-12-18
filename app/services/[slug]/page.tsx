import '../service-detail.css';
import { briefContent } from '../brief-content';
import { publishedServiceMetadata, publishedServiceSlugs, serviceBriefs } from '../published-service-data';
import { notFound } from 'next/navigation';
import { ServiceDetail } from '../../inner-pages';
import d from '../../refresh-data.json';
import { Header, Footer } from '../../components';

export function generateStaticParams() {
  return [...new Set([...d.services.map(s => s.slug), ...publishedServiceSlugs])].map(slug => ({ slug }));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const brief = serviceBriefs[slug];
  if (brief) return publishedServiceMetadata(brief, slug);
  const service = d.services.find(x => x.slug === slug);
  return service ? {
    title: service.title,
    description: service.description,
    alternates: {canonical: '/services/' + slug},
    openGraph: {images: [{url: service.image, alt: service.alt}]},
  } : {};
}

export default async function Page({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const brief = serviceBriefs[slug];
  const native = d.services.find(x => x.slug === slug);
  if (!native && !brief) notFound();

  const mapped = brief ? briefContent(slug, brief) : undefined;
  const content = native ?? {
    slug,
    audience: [brief!.intro],
    problem: brief!.description,
    inputs: [brief!.start],
    work: mapped!.scope,
    outputs: [brief!.deliverable],
    controls: ['Agree on the required source, review owner, and completion criteria for the first sample.'],
    boundaries: [brief!.owner],
    scenarios: mapped!.scenarios,
    workflow: mapped!.workflow,
    faqs: brief!.questions,
  };
  const presentation = !native && brief && mapped
    ? {title: mapped.title, description: brief.deliverable, image: brief.photo, alt: brief.alt}
    : undefined;

  return <>
    <Header/>
    <main id="main-content" data-native-service-layout={!native ? 'true' : undefined}>
      <ServiceDetail content={content} brief={brief} presentation={presentation}/>
    </main>
    <Footer/>
  </>;
}
