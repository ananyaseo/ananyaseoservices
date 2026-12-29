import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Code2,
  Factory,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Leaf,
  Scale,
  Sofa,
  Sprout,
  Truck,
  Users,
} from "lucide-react";

const clients = [
  {
    icon: HeartHandshake,
    name: "SERUDS India",
    industry: "Nonprofit, NGO & Charitable Fundraising",
  },
  {
    icon: Users,
    name: "Help Foundation",
    industry: "Nonprofit & Humanitarian Services",
  },
  {
    icon: Sprout,
    name: "GWEN GO India",
    industry: "Nonprofit & Social Development",
  },
  {
    icon: Leaf,
    name: "Maya Organic",
    industry: "Social Enterprise, Sustainable Products & Home Décor",
  },
  {
    icon: Building2,
    name: "Alcove Serviced Apartments",
    industry: "Hospitality & Corporate Accommodation",
  },
  {
    icon: Landmark,
    name: "C4D Partners – C4D India Management LLP",
    industry: "Impact Investing, Financial Services & Fund Management",
  },
  {
    icon: Sofa,
    name: "The KariGhars",
    industry: "Luxury Interior Design & Residential Interiors",
  },
  {
    icon: Truck,
    name: "Globe Moving and Storage Co. Pvt. Ltd.",
    industry: "Logistics, Relocation & Moving Services",
  },
  {
    icon: Scale,
    name: "PathLegal",
    industry: "Legal Technology & Online Lawyers Directory",
  },
  {
    icon: Factory,
    name: "Banner Engineering",
    industry: "B2B Industrial Automation, Sensors & IIoT",
  },
  {
    icon: GraduationCap,
    name: "Elements Kids – Elements Educare Pvt. Ltd.",
    industry: "Preschool, Daycare & Early Childhood Education",
  },
  {
    icon: Code2,
    name: "Trivium India Software Pvt. Ltd.",
    industry: "B2B IT Services & Enterprise Software Solutions",
  },
];

const serviceLinkClass = "font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

const IndustriesSection = () => (
  <section aria-labelledby="clients-industry-heading" className="bg-light-green py-20">
    <div className="container">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="clients-industry-heading" className="font-heading text-3xl font-bold text-foreground md:text-4xl">
          Our Clients &amp; Industry Experience
        </h2>
        <p className="mt-4 text-lg font-semibold text-primary">
          Digital Marketing Expertise Across Diverse Industries
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-4xl space-y-5 text-lg leading-relaxed text-foreground/80">
        <p>
          Ananya SEO Services is a Bangalore-based digital marketing agency with experience working with B2B companies,
          small and medium enterprises, social enterprises and nonprofit organisations across diverse industries.
        </p>
        <p>
          From industrial automation, IT services and financial services to hospitality, education and charitable
          fundraising, we understand the unique digital marketing requirements of different business sectors. Our
          strategies are tailored to each organisation&apos;s target audience, competitive landscape and growth objectives.
        </p>
      </div>

      <h3 className="mt-14 text-center font-heading text-2xl font-bold text-foreground md:text-3xl">
        Selected Clients – Past and Present
      </h3>

      <div className="mt-8 grid grid-cols-1 gap-6 min-[420px]:grid-cols-2 lg:grid-cols-4">
        {clients.map((client) => (
          <article
            key={client.name}
            className="flex h-full flex-col rounded-xl border border-foreground/10 bg-background p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
          >
            <client.icon
              aria-hidden="true"
              className="mx-auto mb-4 text-primary"
              size={36}
              strokeWidth={1.6}
            />
            <h4 className="font-heading text-lg font-bold leading-snug text-foreground">{client.name}</h4>
            <p className="mt-3 text-sm leading-relaxed text-foreground/70">{client.industry}</p>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-14 max-w-4xl space-y-5 text-lg leading-relaxed text-foreground/80">
        <p>
          Our cross-industry experience enables us to develop digital marketing strategies aligned with different
          business models, whether the objective is B2B lead generation, customer acquisition, local search visibility,
          brand awareness or nonprofit fundraising.
        </p>
        <p>
          We offer <Link to="/search-engine-optimization" className={serviceLinkClass}>Search Engine Optimization (SEO)</Link>,{" "}
          <Link to="/generative-engine-optimization-bangalore" className={serviceLinkClass}>Generative Engine Optimization (GEO)</Link>,{" "}
          <Link to="/search-engine-optimization" className={serviceLinkClass}>Local SEO</Link>,{" "}
          <Link to="/ppc-advertising" className={serviceLinkClass}>Google Ads management</Link>,{" "}
          <Link to="/social-media-marketing" className={serviceLinkClass}>social media marketing</Link> and web analytics
          to help organisations strengthen their digital presence.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-navy px-6 py-10 text-center text-navy-foreground md:px-10">
        <h3 className="font-heading text-2xl font-bold md:text-3xl">
          Looking for a Digital Marketing Partner Who Understands Your Industry?
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-foreground/85">
          Let us help your organisation improve its online visibility and reach the right audience.
        </p>
        <Link
          to="/contact"
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:brightness-110"
        >
          Discuss Your Digital Marketing Requirements
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </div>
  </section>
);

export default IndustriesSection;
