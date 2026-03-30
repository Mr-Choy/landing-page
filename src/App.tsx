import React from "react";
import { motion } from "motion/react";

const Container = ({ children }: { children: React.ReactNode }) => (
  <div className="max-w-[1200px] mx-auto border-x border-border min-h-screen">
    {children}
  </div>
);

const Section = ({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) => (
  <motion.section
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className={`border-b border-border ${className}`}
  >
    {title && (
      <div className="px-8 py-4 border-b border-border bg-bg/50">
        <h2 className="text-[12px] font-mono uppercase tracking-widest text-aux">
          {title}
        </h2>
      </div>
    )}
    <div className="p-8 md:p-12">
      {children}
    </div>
  </motion.section>
);

const Grid = ({ children, cols = 2 }: { children: React.ReactNode; cols?: number }) => (
  <div className={`grid grid-cols-1 md:grid-cols-${cols} border-t border-border -mx-8 md:-mx-12 -mb-8 md:-mb-12`}>
    {children}
  </div>
);

const Cell = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`p-8 md:p-12 border-b md:border-b-0 md:border-r border-border last:border-r-0 ${className}`}>
    {children}
  </div>
);

const Text = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-[18px] leading-[1.6] text-ink max-w-[640px] ${className}`}>
    {children}
  </p>
);

export default function App() {
  return (
    <div className="bg-bg selection:bg-ink selection:text-bg">
      <Container>
        {/* 01 Hero */}
        <Section className="min-h-[70vh] flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-[12px] font-mono text-aux mb-8 uppercase tracking-[0.2em]">
              Personal Homepage / 2026
            </div>
            <h1 className="text-[48px] md:text-[72px] leading-[1] font-normal tracking-tight mb-12 max-w-[900px]">
              I tend to notice how things are built before deciding what they mean.
            </h1>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <p className="text-[20px] text-aux max-w-[480px] leading-relaxed">
                Some details look small at first, until they quietly explain everything around them.
              </p>
              <div className="text-[12px] font-mono tracking-[0.1em] text-ink uppercase border border-ink px-4 py-2">
                structure · clarity · curiosity
              </div>
            </div>
          </motion.div>
        </Section>

        {/* 02 About */}
        <Section title="01 / About">
          <div className="space-y-12 py-8">
            <Text className="text-[24px] md:text-[32px] leading-[1.3] tracking-tight">
              I usually begin by understanding the structure behind something.
            </Text>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Text>
                Whether it is language, layout, process, or a practical problem, I find it easier to think once the hidden order becomes visible.
              </Text>
              <Text>
                I prefer clarity over noise, and often trust small differences more than loud impressions.
              </Text>
            </div>
          </div>
        </Section>

        {/* 03 What Repeats */}
        <Section title="02 / What Repeats">
          <Grid>
            <Cell>
              <div className="space-y-6">
                <div className="text-[14px] font-mono text-aux mb-4">Thinking Patterns</div>
                <Text className="font-medium">structure before decoration</Text>
                <Text className="font-medium">meaning before wording</Text>
                <Text className="font-medium">function before complexity</Text>
              </div>
            </Cell>
            <Cell>
              <div className="space-y-6">
                <div className="text-[14px] font-mono text-aux mb-4">Values</div>
                <Text className="font-medium">clarity before speed</Text>
                <Text className="font-medium">patterns before assumptions</Text>
                <Text className="font-medium">small improvements over large claims</Text>
              </div>
            </Cell>
          </Grid>
        </Section>

        {/* 04 Things I Often Return To */}
        <Section title="03 / Recurring Themes">
          <div className="flex flex-wrap gap-4">
            {["finance", "systems", "language", "layout", "logic", "materials", "naming", "visual rhythm", "practical tools"].map((tag) => (
              <motion.span
                key={tag}
                whileHover={{ scale: 1.05 }}
                className="text-[14px] font-mono uppercase tracking-wider border border-border px-6 py-3 hover:bg-ink hover:text-bg transition-all cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </Section>

        {/* 05 What I Notice Easily */}
        <Section title="04 / Observations">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border -mx-8 md:-mx-12 -mb-8 md:-mb-12 border-t border-border">
            {[
              "wording that changes tone",
              "layouts that almost work, but not fully",
              "systems with hidden friction",
              "names that feel slightly misaligned",
              "practical things that can become clearer"
            ].map((item) => (
              <div key={item} className="bg-bg p-8 md:p-12 hover:bg-neutral-50 transition-colors group">
                <div className="w-2 h-2 bg-ink mb-6 group-hover:scale-150 transition-transform" />
                <Text className="text-[16px]">{item}</Text>
              </div>
            ))}
            <div className="bg-bg p-8 md:p-12 flex items-end">
              <div className="text-[12px] font-mono text-aux uppercase">End of list</div>
            </div>
          </div>
        </Section>

        {/* 06 Approach */}
        <Section title="05 / Methodology">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-border -mx-8 md:-mx-12 -mb-8 md:-mb-12">
            {[
              { step: "01", title: "Observe", desc: "understand what is actually happening" },
              { step: "02", title: "Separate", desc: "remove what is not essential" },
              { step: "03", title: "Compare", desc: "look for where meaning changes" },
              { step: "04", title: "Simplify", desc: "keep only what still makes sense" }
            ].map((item) => (
              <div key={item.step} className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border last:border-r-0 hover:bg-neutral-50 transition-colors">
                <div className="text-[12px] font-mono text-aux mb-8">{item.step}</div>
                <div className="text-[20px] font-medium mb-4">{item.title}</div>
                <div className="text-[14px] text-aux leading-relaxed">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* 07 Also */}
        <Section title="06 / Interests">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "quiet stories",
              "visual texture",
              "realistic transformations",
              "names and meanings",
              "objects with material character",
              "small details that make something feel complete"
            ].map((item) => (
              <div key={item} className="flex items-center gap-4 group">
                <div className="text-[12px] font-mono text-aux group-hover:text-ink transition-colors">→</div>
                <Text className="text-[16px]">{item}</Text>
              </div>
            ))}
          </div>
        </Section>

        {/* 08 Notes */}
        <Section title="07 / Fragments">
          <div className="space-y-16 py-8">
            {[
              "Good structure often feels simple only after effort.",
              "Precision changes how something feels before anyone explains why.",
              "Small differences are often carrying larger meaning.",
              "Clarity usually arrives quietly."
            ].map((note, i) => (
              <div key={i} className="max-w-[800px]">
                <div className="text-[12px] font-mono text-aux mb-4">Note {i + 1}</div>
                <Text className="text-[28px] md:text-[36px] font-light leading-tight tracking-tight">
                  {note}
                </Text>
              </div>
            ))}
          </div>
        </Section>

        {/* 09 Closing */}
        <Section className="py-[140px] bg-ink text-bg">
          <div className="space-y-12">
            <h2 className="text-[32px] md:text-[48px] font-light tracking-tight leading-tight">
              Somewhere between structure and curiosity.
            </h2>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
              <div className="text-[12px] font-mono uppercase tracking-[0.2em] opacity-60">
                Quiet things often contain the most thought.
              </div>
              <div className="text-[12px] font-mono uppercase tracking-[0.2em] opacity-60">
                © 2026
              </div>
            </div>
          </div>
        </Section>
      </Container>
    </div>
  );
}
