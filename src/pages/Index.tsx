import { Helmet } from "react-helmet-async";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { MetricsBand } from "@/components/site/MetricsBand";
import { ProjectShowcase } from "@/components/site/ProjectShowcase";
import { Pillars } from "@/components/site/Pillars";
import { AudienceSplit } from "@/components/site/AudienceSplit";
import { BuildersSection } from "@/components/site/BuildersSection";
import { Pricing } from "@/components/site/Pricing";
import { FAQ } from "@/components/site/FAQ";
import { TrustSection } from "@/components/site/TrustSection";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import "@/components/site/landing.css";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "proof_of_Build",
  url: "https://proofbuild.in/",
  logo: "https://proofbuild.in/logo.png",
  description:
    "Execution-based hiring for Crypto/Web3, AI, and Robotics. Founders post challenges and builders submit prototypes and supporting work.",
  sameAs: ["https://twitter.com/", "https://github.com/"],
};

const Index = () => {
  return (
    <div className="pb-landing min-h-screen">
      <Helmet>
        <title>proof_of_Build — Find builders in Crypto/Web3, AI & Robotics</title>
        <meta
          name="description"
          content="Post challenges in Crypto/Web3, AI, and Robotics. Review prototype submissions and supporting work from builders."
        />
        <meta
          name="keywords"
          content="Crypto Web3 builders, AI engineers, robotics developers, Solidity, Rust, AI agents, ROS 2, autonomous systems, prototype submissions"
        />
        <link rel="canonical" href="https://proofbuild.in/" />
        <meta property="og:title" content="proof_of_Build — Find builders in Crypto/Web3, AI & Robotics" />
        <meta
          property="og:description"
          content="Post challenges in Crypto/Web3, AI, and Robotics. Review prototype submissions and supporting work from builders."
        />
        <meta property="og:url" content="https://proofbuild.in/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(orgJsonLd)}</script>
      </Helmet>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <MetricsBand />
        <ProjectShowcase />
        <BuildersSection />
        <Pillars />
        <AudienceSplit />
        <Pricing />
        <TrustSection />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
