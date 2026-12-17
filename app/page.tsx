import Nav from "@/components/Nav";
import { About, Contact, Experience, Featured, Footer, Hero, Skills, WorksSection } from "@/components/Sections";
import { PROFILE } from "@/content/site";

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: "Architect",
    email: PROFILE.email,
    sameAs: [PROFILE.linkedin],
    address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
  };
  return (
    <>
      <Nav home />
      <main id="main" className="pagefade">
        <Hero />
        <Featured />
        <About />
        <WorksSection />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
