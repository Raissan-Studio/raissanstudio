import About from "@/components/About";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import ProblemList from "@/components/ProblemList";
import Process from "@/components/Process";
import ServiceList from "@/components/ServiceList";
import { projects } from "@/content/projects";

export default function HomePage() {
  const publishedProjects = projects.filter((project) => project.published);
  void publishedProjects;

  return (
    <>
      <Hero />
      <ProblemList />
      <ServiceList />
      <Process />
      <About />
      <Faq />
      <ContactForm />
    </>
  );
}
