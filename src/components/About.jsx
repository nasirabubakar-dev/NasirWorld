import { Code2, Lightbulb, Rocket } from 'lucide-react';
import Reveal from './Reveal.jsx';

const values = [
  { icon: Code2, title: 'Think in Systems', description: 'Understand how interfaces, APIs, application logic, and data work together.' },
  { icon: Lightbulb, title: 'Solve Useful Problems', description: 'Start with the real need, then choose a practical solution instead of adding complexity.' },
  { icon: Rocket, title: 'Build for the Long Term', description: 'Turn ideas into working products, learn from each iteration, and improve with purpose.' },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-narrow">
        <Reveal className="text-center">
          <span className="eyebrow">About Me</span>
          <h2 className="heading-lg text-ink-primary">An independent builder focused on <span className="text-gradient">useful technology</span></h2>
          <div className="section-line mt-6" />
        </Reveal>
        <div className="mx-auto mt-12 max-w-3xl">
          <Reveal delay={100}>
            <p className="body-lg text-center">
              I&apos;m Nasir Abubakar, Founder of Synvion, an AI product builder, and a full-stack developer
              in progress. I work across frontend interfaces and backend fundamentals to connect the pieces
              into useful, understandable web applications.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="body-lg mt-5 text-center">
              My focus is bigger than writing code or making interfaces look good. I want to understand
              real problems, make thoughtful technical decisions, and build products that help people.
              Through Synvion, I&apos;m developing a long-term vision for more intelligent, personalised
              learning. Through NasirWorld, I share my web development work, services, and engineering
              experiments.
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
