import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Footer, Header, Intro } from "@/components/site/chrome";
import { Clients, Feature, Hero, Work } from "@/components/site/home";
import type { Kind } from "@/lib/projects";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [filter, setFilter] = useState<Kind | "All">("All");
  const pick = (k: Kind | "All") => {
    setFilter(k);
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <Header />
      <Intro />
      <main id="main">
        <Hero onPick={pick} />
        <Work filter={filter} setFilter={setFilter} />
        <Feature />
        <Clients />
      </main>
      <Footer />
    </>
  );
}
