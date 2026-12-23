import React from 'react';
import Banner from '../Banner/Banner';
import About from '../About/About';
import Skills from '../Skills/Skills';
import Education from '../Education/Education';
import Projects from '../Projects/Projects';
import Contact from '../Contact/Contact';
import BlogSection from '../BlogSection/BlogSection';
import VideoResumeSection from '../VideoResumeSection/VideoResumeSection';

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <About></About>
      <Skills></Skills>
      <Education></Education>
      <Projects></Projects>
      <Contact></Contact>
      <BlogSection></BlogSection>
      <VideoResumeSection></VideoResumeSection>
    </div>
  );
};

export default Home;