import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/use-seo";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/geo/google-rankings-to-ai-citations.png.asset.json";
import comparisonImage from "@/assets/geo/seo-geo.jpeg.asset.json";
import andhraScreenshot from "@/assets/geo/andhra-donations.jpg.asset.json";
import donationScreenshot from "@/assets/geo/donation-india.jpg.asset.json";
import guideScreenshot from "@/assets/geo/donation-guide.jpg.asset.json";

type ContentBlock = { kind: string; text: string; items?: string[]; rows?: string[][] };
// Wording and order transcribed from the supplied GEO services document.
const sections: { title: string; blocks: ContentBlock[] }[] = [
  {
    "title": "Get Your Business Cited in Google AI Overviews, ChatGPT and Other AI Search Platforms",
    "blocks": [
      {
        "kind": "p",
        "text": "Turn AI search visibility into brand awareness, credibility and qualified traffic."
      },
      {
        "kind": "p",
        "text": "The way people discover businesses, products and organisations is changing. Instead of relying only on traditional Google search results, people increasingly ask AI-powered platforms such as Google AI Overviews, ChatGPT, Gemini and Perplexity for recommendations, explanations and solutions."
      },
      {
        "kind": "p",
        "text": "When someone asks an AI platform to recommend a digital marketing agency, identify a reliable NGO or find a service provider in Bangalore, does your website get mentioned or cited?"
      },
      {
        "kind": "p",
        "text": "If your brand is missing from these AI-generated answers, you could be missing valuable opportunities to reach potential customers, donors and decision-makers."
      },
      {
        "kind": "p",
        "text": "At Ananya SEO Services, Bangalore, we combine over 15 years of SEO and digital marketing experience with emerging Generative Engine Optimization (GEO) techniques to help businesses and nonprofits improve their visibility across traditional search engines and AI-powered discovery platforms."
      },
      {
        "kind": "p",
        "text": "Our approach is practical, data-driven and focused on measurable results rather than promises of guaranteed AI rankings."
      }
    ]
  },
  {
    "title": "What is Generative Engine Optimization (GEO)?",
    "blocks": [
      {
        "kind": "p",
        "text": "Generative Engine Optimization (GEO) is the process of improving a website's content, technical accessibility, authority and online presence so that AI-powered search experiences can discover, understand and potentially reference its information in generated answers."
      },
      {
        "kind": "p",
        "text": "Unlike traditional SEO, which primarily focuses on improving visibility in search engine results, GEO also considers how information is selected, summarized and cited in AI-generated responses."
      },
      {
        "kind": "p",
        "text": "Key areas include:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "AI Citations and Brand Mentions: Improving the likelihood that relevant website pages and brand information are referenced in AI-generated answers.",
          "Entity Recognition and Trust: Establishing clear information about your organization, expertise, location, services and credentials.",
          "Answer-Focused Content: Creating useful, well-structured content that directly answers the questions your potential customers are asking.",
          "Topical Authority: Developing comprehensive and trustworthy information around the subjects in which your organization wants to be recognized.",
          "Digital Reputation and Authority: Building credible third-party references, mentions and relevant backlinks."
        ]
      },
      {
        "kind": "p",
        "text": "GEO builds on good SEO fundamentals. It is not a substitute for technical SEO, quality content or an established online reputation."
      }
    ]
  },
  {
    "title": "Our Generative Engine Optimization Services",
    "blocks": [
      {
        "kind": "h3",
        "text": "1. AI Search Visibility Audit"
      },
      {
        "kind": "p",
        "text": "We assess your website's existing visibility in AI-powered search experiences and identify opportunities to improve it."
      },
      {
        "kind": "p",
        "text": "Our audit examines:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "Google AI Overviews and AI Mode visibility using available Google Search Console data.",
          "Existing brand mentions and citations in selected AI platforms.",
          "Pages that are already attracting AI search impressions.",
          "Content gaps and opportunities to answer relevant customer questions.",
          "Competitor visibility and potential citation opportunities."
        ]
      },
      {
        "kind": "p",
        "text": "We establish a baseline and recommend practical improvements."
      },
      {
        "kind": "h3",
        "text": "2. AI-Ready Content Optimization"
      },
      {
        "kind": "p",
        "text": "AI systems need to understand the subject, context and credibility of your content."
      },
      {
        "kind": "p",
        "text": "We optimize existing website pages and develop new content using:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "Clear headings and logical content structure.",
          "Direct answers to relevant questions.",
          "Factual information, statistics and supporting references.",
          "Useful comparisons, examples and explanatory tables.",
          "Topic clusters and semantically related content.",
          "Relevant FAQs based on actual customer search intent."
        ]
      },
      {
        "kind": "p",
        "text": "Our emphasis is on creating genuinely useful content for people, which also makes it easier for search engines and AI systems to interpret."
      },
      {
        "kind": "h3",
        "text": "3. Entity SEO, E-E-A-T and Structured Data"
      },
      {
        "kind": "p",
        "text": "AI systems need reliable information to understand who is publishing content and why that source should be trusted."
      },
      {
        "kind": "p",
        "text": "We strengthen your website's entity signals through:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "Consistent organization and brand information.",
          "Author profiles and demonstrable professional experience.",
          "Verified business and organizational credentials.",
          "Relevant Organization, Person, Service and LocalBusiness structured data, where appropriate.",
          "Links to authoritative external profiles and references.",
          "Consistent business information across relevant online platforms."
        ]
      },
      {
        "kind": "p",
        "text": "For nonprofits, we also emphasize registration details, charitable credentials, transparency, programme information and verifiable impact."
      },
      {
        "kind": "h3",
        "text": "4. Technical SEO and Website Accessibility"
      },
      {
        "kind": "p",
        "text": "Your website needs to be discoverable, crawlable and properly indexed before it can benefit from AI search visibility."
      },
      {
        "kind": "p",
        "text": "Our technical optimization includes:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "Search engine crawling and indexing checks.",
          "Sitemap and canonical URL corrections.",
          "Mobile usability and page performance.",
          "HTML rendering and content accessibility.",
          "Internal linking and website architecture.",
          "Technical errors affecting search visibility."
        ]
      },
      {
        "kind": "p",
        "text": "We follow established technical SEO practices to make important website information accessible to search engines."
      },
      {
        "kind": "h3",
        "text": "5. Digital Authority and Off-Site Brand Mentions"
      },
      {
        "kind": "p",
        "text": "AI-generated answers may draw upon information from multiple sources across the web."
      },
      {
        "kind": "p",
        "text": "We help strengthen your digital presence through:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "Relevant industry and business directory listings.",
          "Credible third-party website mentions.",
          "Relevant editorial and resource links.",
          "Consistent organization and brand information.",
          "Quality backlink development.",
          "Reputation and authority-building activities."
        ]
      },
      {
        "kind": "p",
        "text": "The focus is on relevant, genuine references rather than acquiring backlinks simply to increase link counts."
      }
    ]
  },
  {
    "title": "GEO Case Study: SERUDS India – 18,839 Google AI Feature Impressions in 28 Days",
    "blocks": [
      {
        "kind": "h3",
        "text": "How Ananya SEO's ongoing SEO work helped a grassroots nonprofit gain visibility in Google's generative AI search experiences."
      },
      {
        "kind": "p",
        "text": "Client: SERUDS India – serudsindia.org"
      },
      {
        "kind": "p",
        "text": "Reporting period: November 23 – December 20, 2026"
      },
      {
        "kind": "p",
        "text": "Data source: Google Search Console – Generative AI Performance Report."
      },
      {
        "kind": "p",
        "text": "SERUDS India is a nonprofit organization working with disadvantaged children, elderly people, women and underserved communities in Andhra Pradesh."
      },
      {
        "kind": "p",
        "text": "Ananya SEO has supported SERUDS's digital presence, website SEO and Google Ad Grants activities for over 15 years."
      },
      {
        "kind": "p",
        "text": "Our work has included improving the organization's website content, strengthening its search visibility, developing relevant programme information and supporting its online fundraising presence."
      },
      {
        "kind": "h3",
        "text": "The GEO opportunity"
      },
      {
        "kind": "p",
        "text": "As AI-powered search experiences became more prominent, we began examining how SERUDS's website content was appearing in Google's generative AI features."
      },
      {
        "kind": "p",
        "text": "The objective was to understand whether the organization's informational and donation-related pages were gaining visibility beyond conventional organic search results."
      },
      {
        "kind": "h3",
        "text": "Verified Google Search Console results"
      },
      {
        "kind": "p",
        "text": "The following figures represent SERUDS's performance in Google's generative AI search features during the 28-day reporting period."
      },
      {
        "kind": "table",
        "text": "",
        "rows": [
          [
            "Performance metric",
            "Results"
          ],
          [
            "AI feature impressions",
            "18,839"
          ],
          [
            "Clicks from AI features",
            "249"
          ],
          [
            "Average click-through rate",
            "1.32%"
          ],
          [
            "Pages receiving AI feature impressions",
            "248*"
          ],
          [
            "Countries represented",
            "156*"
          ]
        ]
      },
      {
        "kind": "p",
        "text": "Page and country figures should be interpreted according to the corresponding Search Console report dimensions."
      },
      {
        "kind": "p",
        "text": "What these results demonstrate: SERUDS's website information was being surfaced in Google's generative AI search experiences across a wide range of subjects and geographical markets."
      },
      {
        "kind": "h3",
        "text": "Examples of SERUDS citations in Google AI Overviews"
      },
      {
        "kind": "p",
        "text": "SERUDS content has also appeared as a cited source in Google AI Overview answers to relevant questions."
      },
      {
        "kind": "p",
        "text": "Examples include:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "Orphanage donations and support for disadvantaged children in India.",
          "Finding NGOs and charitable organizations in Andhra Pradesh.",
          "Practical items that people can donate to orphanages.",
          "Donating old clothes and mobile phones to charitable organizations.",
          "Information about supporting Indian charities from overseas."
        ]
      },
      {
        "kind": "p",
        "text": "These examples demonstrate how useful, specific website content can create opportunities for nonprofits to be discovered when people are looking for information and ways to contribute."
      },
      {
        "kind": "screenshots",
        "text": ""
      },
      {
        "kind": "h3",
        "text": "Why the results matter"
      },
      {
        "kind": "p",
        "text": "An important observation from the Search Console data was that practical, action-oriented content attracted clicks from Google's AI features."
      },
      {
        "kind": "p",
        "text": "Some of the relevant donation-guide pages recorded CTRs ranging from 3.16% to 11.11% in the reported data."
      },
      {
        "kind": "p",
        "text": "This highlights an important GEO opportunity: AI visibility is valuable, but getting interested users to visit the website and take action is even more important."
      },
      {
        "kind": "p",
        "text": "For nonprofits, that action could be a donation, volunteer enquiry or programme-support request."
      },
      {
        "kind": "p",
        "text": "Note: These results represent Google Search generative AI performance. They should not be interpreted as independently measured traffic or citation performance across ChatGPT, Gemini or Perplexity."
      }
    ]
  },
  {
    "title": "Why Choose Ananya SEO for GEO Services in Bangalore?",
    "blocks": [
      {
        "kind": "h3",
        "text": "15+ Years of SEO and Digital Marketing Experience"
      },
      {
        "kind": "p",
        "text": "Ananya SEO has been helping businesses and nonprofit organizations improve their online visibility since 2009–2010."
      },
      {
        "kind": "p",
        "text": "Our experience spans SEO, Google Ads, Google Ad Grants, content optimization, website development and digital marketing."
      },
      {
        "kind": "h3",
        "text": "Practical Experience with Nonprofit SEO"
      },
      {
        "kind": "p",
        "text": "Our long-standing work with organizations such as SERUDS gives us practical experience in building online visibility for causes that depend on credibility, public trust and donor engagement."
      },
      {
        "kind": "p",
        "text": "We understand that nonprofit SEO requires more than traffic generation. It requires communicating impact, demonstrating accountability and connecting people with meaningful opportunities to contribute."
      },
      {
        "kind": "h3",
        "text": "Data-Driven GEO Strategy"
      },
      {
        "kind": "p",
        "text": "We use available Google Search Console reporting, website analytics and structured research to evaluate AI search visibility."
      },
      {
        "kind": "p",
        "text": "We focus on measurable indicators such as impressions, clicks, CTR, indexed pages and observed AI citations."
      },
      {
        "kind": "h3",
        "text": "SEO and GEO Working Together"
      },
      {
        "kind": "p",
        "text": "We do not recommend abandoning conventional SEO in favour of GEO."
      },
      {
        "kind": "p",
        "text": "Strong technical SEO, useful content, relevant backlinks, topical authority and a credible digital presence remain essential foundations for search visibility."
      },
      {
        "kind": "p",
        "text": "Our approach integrates these fundamentals with the changing ways people discover information through AI."
      }
    ]
  },
  {
    "title": "Who Can Benefit from GEO Services?",
    "blocks": [
      {
        "kind": "p",
        "text": "Our GEO services are relevant to:"
      },
      {
        "kind": "list",
        "text": "",
        "items": [
          "Small and Medium Businesses: Improve online discovery when potential customers ask AI platforms for product and service recommendations.",
          "Startups: Establish brand visibility and topical authority in competitive markets.",
          "Professional Services: Help consultants, agencies and service providers become more discoverable for relevant expertise and local searches.",
          "Nonprofit Organizations and NGOs: Improve visibility for charitable programmes, donation opportunities and social-impact initiatives.",
          "Educational Institutions: Strengthen the discoverability of courses, programmes and educational information."
        ]
      },
      {
        "kind": "p",
        "text": "Whether you operate in Bangalore, elsewhere in India or serve international markets, we can develop a GEO strategy suited to your audience and business objectives."
      }
    ]
  },
  {
    "title": "Frequently Asked Questions About Generative Engine Optimization",
    "blocks": [
      {
        "kind": "h3",
        "text": "What is the difference between SEO and GEO?"
      },
      {
        "kind": "p",
        "text": "SEO focuses on improving visibility in conventional search engine results. GEO extends the approach to AI-powered search experiences, helping search systems understand and potentially reference your website content in generated answers. Both approaches complement each other."
      },
      {
        "kind": "h3",
        "text": "Can GEO help my website appear in Google AI Overviews?"
      },
      {
        "kind": "p",
        "text": "GEO can improve the quality, relevance, accessibility and credibility of your website content, creating better opportunities for it to be referenced in AI Overviews. However, Google does not guarantee inclusion or citation."
      },
      {
        "kind": "h3",
        "text": "Does GEO work for ChatGPT, Gemini and Perplexity?"
      },
      {
        "kind": "p",
        "text": "GEO strategies can help improve the discoverability and credibility of information across different AI platforms. However, each platform uses its own systems, sources and retrieval mechanisms. Results must be evaluated separately, and no agency can guarantee citations across all platforms."
      },
      {
        "kind": "h3",
        "text": "How do you measure GEO performance?"
      },
      {
        "kind": "p",
        "text": "We use available Google Search Console Generative AI Performance reports to measure impressions, clicks and CTR from Google AI Overviews and AI Mode. We also examine observed citations in selected AI platforms and use website analytics to assess resulting engagement."
      },
      {
        "kind": "h3",
        "text": "Is GEO suitable for small businesses and NGOs?"
      },
      {
        "kind": "p",
        "text": "Yes. Smaller organizations can benefit from clearly communicating their expertise, services, programmes and credibility. A focused content and authority strategy can help them compete for relevant discovery opportunities without relying entirely on large advertising budgets."
      },
      {
        "kind": "h3",
        "text": "How long does GEO take to show results?"
      },
      {
        "kind": "p",
        "text": "There is no fixed timeline. Results depend on the website's existing SEO foundation, content quality, competition, authority and the topics being targeted. We recommend establishing a baseline and monitoring progress over time."
      }
    ]
  },
  {
    "title": "Get Your Website Ready for AI Search",
    "blocks": [
      {
        "kind": "h3",
        "text": "Is your business or nonprofit being discovered when people ask AI platforms relevant questions?"
      },
      {
        "kind": "p",
        "text": "Don't rely only on traditional search rankings. Explore how your website can improve its visibility in Google AI Overviews and other generative AI experiences."
      },
      {
        "kind": "p",
        "text": "Ananya SEO Services can assess your current search presence, identify content and authority gaps, and develop a practical SEO and GEO improvement plan."
      },
      {
        "kind": "h3",
        "text": "Contact Ananya SEO Services – Bangalore"
      },
      {
        "kind": "p",
        "text": "Let's make your website more discoverable, credible and useful in the evolving world of AI-powered search."
      }
    ]
  }
];
const faqs = [
  {
    "question": "What is the difference between SEO and GEO?",
    "answer": "SEO focuses on improving visibility in conventional search engine results. GEO extends the approach to AI-powered search experiences, helping search systems understand and potentially reference your website content in generated answers. Both approaches complement each other."
  },
  {
    "question": "Can GEO help my website appear in Google AI Overviews?",
    "answer": "GEO can improve the quality, relevance, accessibility and credibility of your website content, creating better opportunities for it to be referenced in AI Overviews. However, Google does not guarantee inclusion or citation."
  },
  {
    "question": "Does GEO work for ChatGPT, Gemini and Perplexity?",
    "answer": "GEO strategies can help improve the discoverability and credibility of information across different AI platforms. However, each platform uses its own systems, sources and retrieval mechanisms. Results must be evaluated separately, and no agency can guarantee citations across all platforms."
  },
  {
    "question": "How do you measure GEO performance?",
    "answer": "We use available Google Search Console Generative AI Performance reports to measure impressions, clicks and CTR from Google AI Overviews and AI Mode. We also examine observed citations in selected AI platforms and use website analytics to assess resulting engagement."
  },
  {
    "question": "Is GEO suitable for small businesses and NGOs?",
    "answer": "Yes. Smaller organizations can benefit from clearly communicating their expertise, services, programmes and credibility. A focused content and authority strategy can help them compete for relevant discovery opportunities without relying entirely on large advertising budgets."
  },
  {
    "question": "How long does GEO take to show results?",
    "answer": "There is no fixed timeline. Results depend on the website's existing SEO foundation, content quality, competition, authority and the topics being targeted. We recommend establishing a baseline and monitoring progress over time."
  }
];
const screenshots = [
  { src: donationScreenshot.url, caption: "Google AI Overview citing SERUDS India for orphanage donation information" },
  { src: guideScreenshot.url, caption: "SERUDS cited for practical donation guidance" },
  { src: andhraScreenshot.url, caption: "SERUDS appearing as a source for NGO-related information" },
];

const GenerativeEngineOptimization = () => {
  const seoSchemas = useSEO({
    title: "Generative Engine Optimization (GEO) Services in Bangalore – Ananya SEO",
    description: "Turn AI search visibility into brand awareness, credibility and qualified traffic. GEO services in Bangalore with Ananya SEO and the SERUDS India case study.",
    url: "/generative-engine-optimization-bangalore",
    schemaData: {
      name: "Generative Engine Optimization (GEO) Services",
      description: "Generative Engine Optimization services that build on technical SEO, useful content, clear expertise, and credible online references.",
      serviceType: "Generative Engine Optimization",
      url: "/generative-engine-optimization-bangalore",
    },
    additionalSchema: {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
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
      <main>
        <section aria-label="GEO services introduction" className="relative overflow-hidden bg-navy">
          <img src={heroImage.url} alt="From Google Rankings to AI Citations: how GEO is changing digital discovery" className="block aspect-[1365/768] w-full object-contain" loading="eager" />
          <div className="absolute inset-x-0 bottom-0 bg-navy/95 px-5 py-5 text-white md:px-12 md:py-8">
            <h1 className="mx-auto max-w-6xl font-heading text-lg font-bold leading-tight sm:text-2xl md:text-4xl lg:text-5xl">Generative Engine Optimization (GEO) Services in Bangalore – Ananya SEO</h1>
          </div>
        </section>
        {sections.map((section, sectionIndex) => (
          <section key={section.title} id={sectionIndex === 3 ? "seruds-case-study" : undefined} className={`scroll-mt-24 py-12 md:py-16 ${sectionIndex % 2 ? "bg-muted/60" : "bg-background"}`}>
            <div className="container max-w-5xl">
              {sectionIndex === 2 && <img src={comparisonImage.url} alt="SEO and GEO: traditional search ranking and AI search citing are both essential" className="mx-auto mb-12 w-full rounded-xl shadow-lg" loading="lazy" />}
              <h2 className="mb-8 font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl">{section.title}</h2>
              <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
                {section.blocks.map((block, index) => {
                  if (block.kind === "h3") return <h3 key={index} className="!mt-9 font-heading text-2xl font-bold leading-snug text-foreground">{block.text}</h3>;
                  if (block.kind === "list") return <ul key={index} className="list-disc space-y-3 pl-6 marker:text-primary">{block.items?.map((item) => <li key={item}>{item}</li>)}</ul>;
                  if (block.kind === "table") return <div key={index} className="overflow-x-auto rounded-xl border border-border"><table className="w-full text-left"><thead className="bg-navy text-white"><tr>{block.rows?.[0].map((cell) => <th key={cell} scope="col" className="p-4">{cell}</th>)}</tr></thead><tbody>{block.rows?.slice(1).map((row) => <tr key={row[0]} className="border-t border-border odd:bg-muted/60">{row.map((cell) => <td key={cell} className="p-4">{cell}</td>)}</tr>)}</tbody></table></div>;
                  if (block.kind === "screenshots") return <div key={index} className="grid gap-6 md:grid-cols-2">{screenshots.map((image) => <figure key={image.src} className="overflow-hidden rounded-xl border border-border bg-card"><img src={image.src} alt={image.caption} className="h-auto w-full object-contain" loading="lazy" /><figcaption className="border-t border-border p-4 text-base">{image.caption}</figcaption></figure>)}</div>;
                  return <p key={index}>{block.text}</p>;
                })}
              </div>
              {sectionIndex === sections.length - 1 && <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110">Contact Ananya SEO Services – Bangalore <ArrowRight size={18} /></Link>}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
};
export default GenerativeEngineOptimization;
