import { useSEO } from "@/hooks/use-seo";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Bot, CheckCircle2, FileSearch, Globe2, Link2, Search, ShieldCheck, Wrench } from "lucide-react";
import heroImage from "@/assets/seo-page-hero.jpg";
import andhraScreenshot from "@/assets/geo/andhra-donations.jpg.asset.json";
import donationScreenshot from "@/assets/geo/donation-india.jpg.asset.json";
import guideScreenshot from "@/assets/geo/donation-guide.jpg.asset.json";
import campaignScreenshot from "@/assets/geo/fundraising-ideas.jpg.asset.json";

const faqs = [
  {
    question: "What is Generative Engine Optimization (GEO)?",
    answer: "GEO improves a website's content, technical accessibility, expertise signals, and online presence so AI-powered search experiences can better discover and understand its information. It builds on good SEO; it does not replace it.",
  },
  {
    question: "Can GEO guarantee that Google AI Overviews will cite my website?",
    answer: "No. Google and other AI platforms choose what to show, and no agency can guarantee a citation, ranking, or timeline. GEO work focuses on making information useful, accessible, clear, and credible, then monitoring the available evidence.",
  },
  {
    question: "Does this service cover ChatGPT, Gemini, and Perplexity?",
    answer: "We can review discoverability and observed mentions in selected platforms, but each platform uses its own systems and sources. The SERUDS results on this page refer to Google Search generative AI reporting and should not be read as measured performance across other platforms.",
  },
  {
    question: "How do you measure GEO performance?",
    answer: "Where available, we review Google Search Console Generative AI Performance reports for impressions, clicks, and click-through rate. We can also document observed citations in selected search experiences and use website analytics to understand resulting engagement.",
  },
  {
    question: "Is GEO useful for NGOs and small businesses?",
    answer: "It can be useful when people search for your services, expertise, programmes, or ways to support your work. A focused strategy can improve how clearly your information is organized and discovered, while outcomes still depend on the website, topic, competition, and search platform.",
  },
  {
    question: "How long does GEO take to show results?",
    answer: "There is no fixed timeline. Results depend on the site's SEO foundation, content, authority, competition, and the topics being targeted. We recommend setting a baseline and measuring progress over time.",
  },
];

const services = [
  {
    icon: FileSearch,
    title: "AI search visibility audit",
    description: "Establish a baseline using available Search Console data, observed brand mentions, pages earning AI search impressions, and relevant content opportunities.",
  },
  {
    icon: Bot,
    title: "AI-ready content optimization",
    description: "Make important pages useful and easy to interpret with clear headings, direct answers, supporting facts, examples, topic coverage, and relevant FAQs.",
  },
  {
    icon: ShieldCheck,
    title: "Entity, expertise & trust signals",
    description: "Clarify who you are, what you do, where you work, and why your experience is relevant through consistent information and appropriate structured data.",
  },
  {
    icon: Wrench,
    title: "Technical SEO & accessibility",
    description: "Review crawlability, indexing, sitemaps, canonical URLs, mobile usability, performance, internal links, and whether key content is accessible in HTML.",
  },
  {
    icon: Link2,
    title: "Relevant digital authority",
    description: "Strengthen a credible online footprint with appropriate profiles, genuine third-party references, relevant directories, and quality link opportunities.",
  },
];

const screenshotExamples = [
  {
    src: andhraScreenshot.url,
    alt: "Google AI Mode query orphanage donation in Andhra Pradesh, showing SERUDS India as a cited organization",
    query: "“orphanage donation in Andhra Pradesh”",
    caption: "SERUDS appears among organizations in the AI answer, with a SERUDS source card alongside it.",
  },
  {
    src: guideScreenshot.url,
    alt: "Google AI Overview for best things to donate to an orphanage with SERUDS listed among sources",
    query: "“best things to donate to an orphanage”",
    caption: "The result shows practical donation guidance and SERUDS among the visible sources.",
  },
  {
    src: donationScreenshot.url,
    alt: "Google search for donate to an orphanage in India showing a SERUDS result and AI answer citation",
    query: "“donate to an orphanage in India”",
    caption: "SERUDS content is visible in the search example alongside the AI-generated answer.",
  },
  {
    src: campaignScreenshot.url,
    alt: "Google AI search for fundraising campaign name ideas with a SERUDS result card",
    query: "“fundraising campaign name ideas”",
    caption: "A separate search example displays a SERUDS charity event name ideas result.",
  },
];

const GenerativeEngineOptimization = () => {
  const seoSchemas = useSEO({
    title: "Generative Engine Optimization (GEO) Services in Bangalore | Ananya SEO",
    description: "GEO services in Bangalore for businesses and nonprofits. Improve AI search discoverability with useful content, technical SEO, trust signals, and measured case-study insights.",
    url: "/generative-engine-optimization-bangalore",
    schemaData: {
      name: "Generative Engine Optimization (GEO) Services",
      description: "Generative Engine Optimization services that build on technical SEO, useful content, clear expertise, and credible online references.",
      serviceType: "Generative Engine Optimization",
      url: "/generative-engine-optimization-bangalore",
    },
    additionalSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "SEO Services", url: "/search-engine-optimization" },
      { name: "Generative Engine Optimization", url: "/generative-engine-optimization-bangalore" },
    ],
  });

  return (
    <div className="min-h-screen">
      {seoSchemas}
      <TopBar />
      <Header />

      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-navy text-center text-navy-foreground">
        <img src={heroImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/70" />
        <div className="container relative z-10 py-20">
          <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
            <Globe2 size={16} /> Search visibility for the AI era
          </p>
          <h1 className="mx-auto max-w-5xl font-heading text-4xl font-bold leading-tight text-white md:text-6xl">
            Generative Engine Optimization (GEO) Services in Bangalore
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">
            Make your expertise easier to discover in Google AI Overviews and other AI-powered search experiences—with practical work grounded in proven SEO fundamentals.
          </p>
          <a href="#seruds-case-study" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110">
            View the SERUDS case study <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.16em] text-primary">What GEO means</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">Good SEO remains the foundation</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Generative Engine Optimization is the practice of improving a website’s content, technical accessibility, expertise signals, and online presence so AI-powered search experiences can discover and understand its information. It complements SEO; it is not a shortcut or a promise of inclusion in any generated answer.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Useful pages that answer real questions clearly",
              "A technically accessible, well-organized website",
              "Consistent information about your organization and expertise",
              "Relevant topical coverage and trustworthy references",
              "Measurement based on available reports and observed examples",
              "An SEO strategy that serves people first",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-sm">
                <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={20} />
                <p className="font-medium leading-relaxed text-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/60 py-16 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.16em] text-primary">Our services</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">A practical GEO program, built on SEO</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">We find where your organization can be clearer, more accessible, and more useful to both searchers and search systems.</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-xl border border-border bg-background p-7 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon size={24} /></div>
                <p className="text-sm font-bold text-primary">0{index + 1}</p>
                <h3 className="mt-1 font-heading text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="seruds-case-study" className="scroll-mt-24 py-16 md:py-20">
        <div className="container max-w-6xl">
          <div className="overflow-hidden rounded-2xl bg-navy text-navy-foreground shadow-xl">
            <div className="grid gap-8 p-7 md:grid-cols-[1fr_auto] md:items-end md:p-10">
              <div>
                <p className="font-semibold uppercase tracking-[0.16em] text-primary">GEO case study · SERUDS India</p>
                <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-white md:text-4xl">18,839 Google AI feature impressions in 28 days</h2>
                <p className="mt-4 max-w-3xl leading-relaxed text-white/80">
                  Ananya SEO has supported SERUDS India’s digital presence, website SEO, and Google Ad Grants activities for over 15 years. The supplied Search Console report records the organization’s visibility in Google’s generative AI search features during the period below.
                </p>
              </div>
              <a href="https://serudsindia.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-white underline decoration-primary underline-offset-4">
                Visit SERUDS India <ArrowRight size={17} />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
              {[
                { value: "18,839", label: "AI feature impressions" },
                { value: "249", label: "Clicks from AI features" },
                { value: "1.32%", label: "Average click-through rate" },
                { value: "28 days", label: "Nov 23 – Dec 20, 2026" },
              ].map((stat) => (
                <div key={stat.label} className="bg-navy px-5 py-7 text-center md:px-7">
                  <p className="font-heading text-3xl font-bold text-white md:text-4xl">{stat.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="px-7 py-5 text-sm leading-relaxed text-white/65 md:px-10">
              Source: Google Search Console Generative AI Performance report, as supplied in the case-study document. The document also reports 248 pages and 156 countries; those dimensions depend on the corresponding Search Console report. These figures describe Google generative AI search only—not independently measured ChatGPT, Gemini, or Perplexity performance.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.16em] text-primary">Observed examples</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">SERUDS cited in Google AI search examples</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              These supplied screenshots capture example questions where SERUDS content or a SERUDS result appears as a source. They are illustrative snapshots, not a promise that the same answer will appear for every person or search.
            </p>
          </div>
          <div className="mt-10 grid gap-7 md:grid-cols-2">
            {screenshotExamples.map((example) => (
              <figure key={example.query} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <div className="flex min-h-[300px] items-center justify-center bg-white p-3 md:min-h-[380px]">
                  <img src={example.src} alt={example.alt} className="max-h-[440px] w-full object-contain" loading="lazy" />
                </div>
                <figcaption className="border-t border-border p-5">
                  <p className="font-heading font-bold text-foreground">{example.query}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{example.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">Screenshots supplied by the client. Search results can vary by location, time, account, and query.</p>

          <div className="mt-14 grid gap-8 rounded-xl border border-border bg-muted/50 p-7 md:grid-cols-2 md:p-9">
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground">What the example suggests</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">Useful, specific information can give people and search systems clearer ways to discover an organization. In the submitted report, some donation-guide pages also showed click-through rates between 3.16% and 11.11%.</p>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold text-foreground">Why clicks matter too</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">Visibility is only one part of the picture. For an NGO, a useful visit might lead someone to learn about a programme, donate, volunteer, or contact the organization. Track those outcomes alongside search impressions and clicks.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/60 py-16 md:py-20">
        <div className="container max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.16em] text-primary">How we work</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">Clear steps, no ranking promises</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Set a baseline", text: "Review the website and available search performance data." },
              { n: "02", title: "Prioritize gaps", text: "Identify content, technical, expertise, and authority opportunities." },
              { n: "03", title: "Improve key pages", text: "Make valuable information clearer, more useful, and accessible." },
              { n: "04", title: "Measure & refine", text: "Monitor available data and adjust the work as evidence develops." },
            ].map((step) => (
              <div key={step.n} className="rounded-xl border border-border bg-background p-6">
                <p className="font-heading text-3xl font-extrabold text-primary">{step.n}</p>
                <h3 className="mt-3 font-heading text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container max-w-4xl">
          <div className="mb-9 text-center">
            <p className="font-semibold uppercase tracking-[0.16em] text-primary">Frequently asked questions</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground md:text-4xl">GEO questions, answered</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`geo-faq-${index}`} className="rounded-lg border border-border bg-card px-5">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">{faq.question}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-primary-foreground md:py-20">
        <div className="container max-w-3xl">
          <p className="mb-3 font-semibold uppercase tracking-[0.16em] text-primary-foreground/75">Start with the evidence</p>
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Find out how your website is showing up in AI search</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-primary-foreground/85">We can review your existing SEO foundations, available Google Search Console data, and practical content opportunities for your organization.</p>
          <a href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-background px-6 py-3 font-semibold text-foreground transition hover:brightness-95">
            Contact Ananya SEO <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GenerativeEngineOptimization;