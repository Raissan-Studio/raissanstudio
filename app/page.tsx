import About from "@/components/About";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import ProblemList from "@/components/ProblemList";
import Process from "@/components/Process";
import ProjectFeature from "@/components/ProjectFeature";
import ServiceList from "@/components/ServiceList";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProjectFeature />
      <ProblemList />
      <ServiceList />
      <Process />
      <About />
      <Faq />
      <ContactForm />
    </>
  );
}
