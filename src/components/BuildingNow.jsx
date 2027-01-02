import { Box, BrainCircuit, Sparkles } from 'lucide-react';
import Reveal from './Reveal.jsx';

const currentWork = [
  {
    id: 'synvion',
    icon: BrainCircuit,
    status: 'In development',
    title: 'Synvion',
    description:
      'An AI-powered learning platform I’m developing around a more personal and adaptive learning experience. Its product vision connects learning, practice, feedback, memory, and progress to help learners understand concepts and improve over time. Synvion is under development; this describes the direction of the product, not a claim that every planned capability is already available.',
    focus: ['AI-powered learning', 'Personalized experiences', 'Learning workflows', 'Product development'],
  },
  {
    id: '3d-studio',
    icon: Box,
    status: 'In progress',
    title: 'NASIRWORLD 3D Studio',
    description:
      'A browser-based 3D production workspace built with Three.js. I’m developing a repeatable workflow for character scenes, environments, camera work, lighting, animation, and episode production. The studio interface is still being built.',
    focus: ['Three.js', '3D scene construction', 'Character animation', 'Production workflow'],
  },
  {
    id: 'ai-exploration',
    icon: Sparkles,
    status: 'Ongoing exploration',
    title: 'Applied AI & Product Experiments',
    description:
      'Alongside Synvion, I explore practical ways to use AI in software and creative workflows. These experiments help me strengthen my understanding of AI integration, product decisions, and useful real-world applications.',
    focus: ['AI integration', 'Product thinking', 'Workflow experiments'],
  },
];

export default function BuildingNow() {
  return (
    <section id="building" className="section-pad">
      <div className="container-narrow">
        <Reveal className="text-center">
          <span className="eyebrow">Independent Products & Engineering</span>
          <h2 className="heading-lg text-ink-primary">What I&apos;m <span className="text-gradient">Building Now</span></h2>
          <div className="section-line mt-6" />
          <p className="body-lg mx-auto mt-5 max-w-2xl">
            Beyond client-focused web development, I build products and technical experiments that
            help me explore new ideas, strengthen my engineering skills, and solve meaningful problems.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {currentWork.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={index * 100}>
                <article className="card card-hover flex h-full flex-col">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-accent-primary/10 text-accent-primary">
                      <Icon size={24} />
                    </div>
                    <span className="tag">{item.status}</span>
                  </div>
                  <h3 className="text-xl font-bold text-ink-primary">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.focus.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
