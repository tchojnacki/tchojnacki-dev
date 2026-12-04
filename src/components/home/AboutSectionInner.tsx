import Section from "~/components/common/Section"
import SectionHeader from "~/components/common/SectionHeader"

interface AboutSectionInnerProps {
  metrics: { value: number; label: string }[]
}

export default function AboutSectionInner({ metrics }: AboutSectionInnerProps) {
  return (
    <Section id="about-me" band>
      <SectionHeader id="about-me" title="About me" />
      <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1fr)_13rem] md:gap-12">
        <div className="max-w-176 space-y-4 leading-7 text-fg-muted">
          <p>
            I&nbsp;am a&nbsp;mid{" "}
            <strong className="font-semibold text-fg">full-stack software engineer</strong>{" "}
            specializing in React and NestJS, with strong foundations in databases, DevOps, AI and
            agentic engineering, Python, and Rust. Currently, I&nbsp;work on EPM and CPaaS solutions
            for a&nbsp;telecommunications company, supporting 2&#8239;000+ networks and over
            100&#8239;000+ VoIP customer lines. My role combines scalable system design with
            real-world reliability requirements in high-availability environments.
          </p>
          <p>
            Previously, I&nbsp;
            <strong className="font-semibold text-fg">interned at Atlassian</strong>, where
            I&nbsp;delivered production features to Jira, contributing to a&nbsp;product used by
            300&#8239;000+ teams worldwide. As a&nbsp;
            <strong className="font-semibold text-fg">freelance developer</strong>, I&nbsp;partnered
            directly with clients to design, build, and deploy high-performing websites attracting
            2&#8239;000+ monthly users, translating business needs into practical technical
            solutions.
          </p>
          <p>
            I&nbsp;hold both a&nbsp;Bachelor's and{" "}
            <strong className="font-semibold text-fg">
              Master's degree in Applied Computer Science
            </strong>{" "}
            from the Wrocław University of Science and Technology, graduating top of my class.
            I&nbsp;also{" "}
            <strong className="font-semibold text-fg">published scientific research</strong> in
            Information and Software Technology, a&nbsp;top 10% journal according to CORE rankings.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:grid-cols-1 md:content-start md:border-l md:border-line-strong md:pl-8">
          {metrics.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse gap-0.5">
              <dt className="text-sm text-fg-muted">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-accent-2-text tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
