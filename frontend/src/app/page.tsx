"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Logo } from "@/components/Logo";

const features = [
  {
    tag: "01",
    title: "Multi-Task GNN Backbone",
    description:
      "Three-layer Residual GATv2 with jumping-knowledge connections and 10 prediction heads, processing molecular graphs with spatial geometry-aware edge features and uncertainty weighting.",
  },
  {
    tag: "02",
    title: "Uncertainty Quantification",
    description:
      "Learnable homoscedastic uncertainty weighting dynamically balances task gradients across sparse Tox21 benchmark assays.",
  },
  {
    tag: "03",
    title: "SHAP Toxicophore Attribution",
    description:
      "Game-theoretic atom-level attributions identify specific structural fragments driving predictions, with bioisosteric replacement recommendations.",
  },
];

const assays = [
  "NR-AR", "NR-AhR", "NR-Aromatase", "NR-ER",
  "NR-PPAR-gamma", "SR-ARE", "SR-ATAD5", "SR-HSE",
  "SR-MMP", "SR-p53",
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const container: any = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const item: any = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col lattice-bg">
      <nav className="relative z-10 flex items-center justify-between border-b border-border bg-background/90 px-6 py-4 backdrop-blur-sm sm:px-8">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-all hover:border-primary/40 hover:text-primary"
          >
            Sign In
          </Link>
          <Link
            href="/login?register=true"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Get Started
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex flex-1 flex-col items-center px-6 py-16 sm:py-20">
        <div className="grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Field Notes — Research-Grade Toxicological Profiling
            </div>

            <h1 className="max-w-xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Read a molecule&rsquo;s
              <span className="text-primary"> toxicity </span>
              like a lab notebook.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Uncertainty-Aware Multi-Task Graph Neural Networks with game-theoretic
              SHAP attributions. Identify toxicophores, generate bioisosteric
              replacements, and validate against structural alert databases &mdash;
              across all 10 Tox21 biological endpoints.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/login?register=true"
                className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
              >
                Start Predicting
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/login"
                className="rounded-md border border-border px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary/40 hover:text-foreground"
              >
                View Demo
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl border border-border shadow-[6px_6px_0_0_var(--border)]">
              <Image
                src="/images/hero-lab.jpg"
                alt="High-throughput assay plate used to benchmark the Tox21 endpoint panel"
                width={900}
                height={600}
                priority
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 rounded-lg border border-border bg-card px-4 py-3 shadow-md">
              <p className="font-mono text-[11px] text-muted-foreground">SMILES</p>
              <p className="font-mono text-sm">Cc1ccccc1N</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto mt-28 grid max-w-5xl gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={item} className="bg-card p-7">
              <span className="font-serif text-3xl font-semibold text-primary/40">
                {feature.tag}
              </span>
              <h3 className="mt-3 text-base font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-16 grid w-full max-w-5xl gap-6 lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/flasks-color.jpg"
              alt="Chemists comparing reagent colour changes across Erlenmeyer flasks"
              width={700}
              height={500}
              className="h-full max-h-72 w-full object-cover"
            />
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-serif text-lg font-semibold">Target Assay Panel</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Nuclear Receptor (NR) and Stress Response (SR) pathways from Tox21
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {assays.map((assay) => (
                <div
                  key={assay}
                  className="rounded-md border border-border bg-secondary/40 px-3 py-2 text-center font-mono text-xs font-medium text-secondary-foreground"
                >
                  {assay}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-border bg-background/90 px-8 py-6 backdrop-blur-sm">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            ToxiPredict &mdash; Research-Grade Toxicological Profiling Platform
          </p>
          <ThemeToggle />
        </div>
      </footer>
    </div>
  );
}
