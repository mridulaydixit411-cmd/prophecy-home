import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Problem from "@/components/sections/Problem";
import Shift from "@/components/sections/Shift";
import WhatIs from "@/components/sections/WhatIs";
import HowItWorks from "@/components/sections/HowItWorks";
import Report from "@/components/sections/Report";
import Different from "@/components/sections/Different";
import Trust from "@/components/sections/Trust";
import WhoIsFor from "@/components/sections/WhoIsFor";
import Geography from "@/components/sections/Geography";
import CTA from "@/components/sections/CTA";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>PropQuery — A Decision Engine for Buying a Home in Delhi-NCR</title>
        <meta 
          name="description" 
          content="PropQuery is an AI agent that understands your commute, budget, family needs, and safety concerns to recommend the best properties across Delhi-NCR. No ads, no brokers, no paid rankings." 
        />
        <meta name="keywords" content="home buying, Delhi NCR, real estate, AI recommendations, property decision, Gurgaon, Noida, Delhi" />
        <link rel="canonical" href="https://propquery.in" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Stats />
          <Problem />
          <Shift />
          <WhatIs />
          <HowItWorks />
          <Report />
          <Different />
          <Trust />
          <WhoIsFor />
          <Geography />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
