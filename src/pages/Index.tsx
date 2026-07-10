import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import GithubActivity from "@/components/GithubActivity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Tarigonda Rajesh | Python Developer & AI/ML Engineer</title>
        <meta name="description" content="Portfolio of Tarigonda Rajesh, a Python Developer, Backend Developer, and AI & Machine Learning Engineer specializing in Django, Flask, FastAPI, PyTorch, and NLP." />
        <meta name="keywords" content="AI, Machine Learning, Developer, Portfolio, React, Data Science, Python, Django, FastAPI, NLP" />
        <meta property="og:title" content="Tarigonda Rajesh | Python Developer & AI/ML Engineer" />
        <meta property="og:description" content="Explore the portfolio and projects of Tarigonda Rajesh." />
        <meta property="og:type" content="website" />
      </Helmet>
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Certificates />
      <GithubActivity />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
