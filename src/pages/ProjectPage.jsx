import React from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { projects, projectPath } from '../data/projects'

const ProjectPage = ({ project }) => {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const facts = [
    ['My role', project.role],
    ['Built with', project.stack.join(', ')],
    ['Client location', project.location],
  ].filter(([, value]) => value)

  return (
    <article className="bg-white px-5 py-12 text-[#0b2e41] sm:px-8 md:py-16">
      <div className="mx-auto max-w-5xl">
        <a href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-[#286f6c] hover:underline">
          <FiArrowLeft aria-hidden="true" /> All projects
        </a>

        <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-3 text-lg text-gray-700">{project.category}</p>

        <a
          href={project.link}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#286f6c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b2e41]"
        >
          Visit live website <FiArrowUpRight aria-hidden="true" size={18} />
        </a>

        <div className="mt-10 rounded-2xl p-3 sm:p-5" style={{ backgroundColor: project.imageBg }}>
          <img
            src={project.image}
            srcSet={`${project.imageSmall} 640w, ${project.image} 1200w`}
            sizes="(min-width: 1024px) 984px, 92vw"
            alt={`Homepage of the ${project.title} website`}
            fetchPriority="high"
            className="w-full rounded-lg"
          />
        </div>

        <dl className="mt-10 grid gap-6 border-y border-gray-200 py-6 sm:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-2xl font-bold">The brief</h2>
            <p className="mt-4 leading-relaxed text-gray-700">{project.brief}</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">What the website includes</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-700">
              {project.built.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>

        <figure className="mt-12 rounded-2xl bg-[#f8f7f1] p-6 sm:p-10">
          <blockquote className="text-xl leading-relaxed">“{project.quote}”</blockquote>
          <figcaption className="mt-4 text-sm font-semibold text-[#286f6c]">{project.quoteBy}</figcaption>
        </figure>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <a href="/#contact" className="rounded-full bg-[#0b2e41] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#286f6c]">
            Discuss a similar project
          </a>
          <a href={projectPath(next)} className="inline-flex items-center gap-2 font-semibold text-[#286f6c] hover:underline">
            Next: {next.title} <FiArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectPage
