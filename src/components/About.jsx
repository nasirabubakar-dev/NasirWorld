import { Code2, Lightbulb, Rocket } from 'lucide-react';
import Reveal from './Reveal.jsx';

const values = [
  { icon: Code2, title: 'Think in Systems', description: 'Understand how interfaces, APIs, application logic, and data work together.' },
  { icon: Lightbulb, title: 'Build for Real Needs', description: 'Start with the problem, make thoughtful technical choices, and keep the experience clear for the people using it.' },
  { icon: Rocket, title: 'Learn by Building', description: 'Turn new knowledge into working projects, test ideas, and improve through deliberate iteration.' },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-narrow">
        <Reveal className="text-center">
          <span className="eyebrow">About Me</span>
          <h2 className="heading-lg text-ink-primary">A builder focused on <span className="text-gradient">useful technology</span></h2>
          <div className="section-line mt-6" />
        </Reveal>
        <div className="mx-auto mt-12 max-w-3xl">
          <Reveal delay={100}>
            <p className="body-lg text-center">
              I&apos;m Nasir Abubakar, Founder of Synvion, an AI product builder, and a full-stack developer
              in progress. I work across frontend interfaces and backend fundamentals to create responsive
              websites and interactive applications, while learning how the systems behind them fit together.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="body-lg mt-5 text-center">
              My work has two connected directions: building practical digital experiences through NasirWorld,
              and developing product ideas of my own. Synvion is an AI-powered learning platform in development,
              shaped around a vision of making learning more personal, interactive, and adaptive. I also explore
              creative browser-based technology through independent engineering projects.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="body-lg mt-5 text-center">
              I care about understanding the problem before choosing the tools. I value clear communication,
              realistic scope, thoughtful implementation, and steady improvement over complexity for its own sake.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <Reveal key={value.title} delay={i * 100}>
                <div className="card card-hover h-full">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-accent-primary/10 text-accent-primary">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-ink-primary">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">{value.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
