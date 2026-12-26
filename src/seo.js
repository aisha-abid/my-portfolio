import { projects, projectPath } from './data/projects'
import { SITE_URL, NAME, AGENCY, LINKEDIN_URL, GITHUB_URL, INSTAGRAM_URL } from './data/site'

const personId = `${SITE_URL}/#person`

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: NAME,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      mainEntity: { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: NAME,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/ayesha-naz.webp`,
      jobTitle: 'Full Stack Web Developer',
      worksFor: { '@type': 'Organization', name: AGENCY, founder: { '@id': personId } },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Education, Lahore' },
      knowsAbout: ['React', 'Node.js', 'Express', 'MongoDB', 'Shopify', 'WordPress', 'Web design'],
      sameAs: [LINKEDIN_URL, GITHUB_URL, INSTAGRAM_URL],
    },
  ],
}

const projectSchema = (project) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CreativeWork',
      name: `${project.title} website`,
      url: `${SITE_URL}${projectPath(project)}`,
      description: project.metaDescription,
      image: `${SITE_URL}${project.image}`,
      creator: { '@type': 'Person', '@id': personId, name: NAME, url: `${SITE_URL}/` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: project.title },
      ],
    },
  ],
})

export const pages = [
  {
    path: '/',
    title: 'Ayesha Naz | Full Stack Web Developer for Businesses',
    description:
      'Ayesha Naz designs and builds fast, mobile-friendly websites, Shopify stores and web apps for businesses in Canada and worldwide.',
    schema: homeSchema,
  },
  ...projects.map((project) => ({
    path: projectPath(project),
    title: `${project.title} Website Case Study | Ayesha Naz`,
    description: project.metaDescription,
    schema: projectSchema(project),
  })),
]

export const notFoundPage = {
  path: '/404.html',
  title: 'Page not found | Ayesha Naz',
  description: 'This page does not exist.',
  noindex: true,
}
