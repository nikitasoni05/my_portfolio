export interface ExperienceEntry {
  role: string
  company: string
  period: string
  highlights: string[]
  technologies: string[]
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Frontend Developer',
    company: 'Agnigate Technologies Private Limited',
    period: 'Oct 2025 – Nov 2026',
    highlights: [
      'Develop responsive web applications using React.js and TypeScript.',
      'Build dashboard interfaces and reusable UI components.',
      'Integrate REST APIs; improve and debug existing application features.',
    ],
    technologies: ['React.js', 'TypeScript', 'REST APIs'],
  },
  {
    role: 'Frontend Developer',
    company: 'Vocal Heart Pvt Limited',
    period: 'Jun 2024 – Sep 2025',
    highlights: [
      'Developed frontend interfaces and data-visualization components for business reporting.',
      'Integrated REST APIs and checked API responses and data accuracy with Postman.',
      'Enhanced frontend functionality and application performance.',
    ],
    technologies: ['React.js', 'REST APIs', 'Postman', 'Data visualization'],
  },
  {
    role: 'Frontend Developer',
    company: 'Payzone India Pvt Limited',
    period: 'May 2023 – May 2024',
    highlights: [
      'Developed SQL-based reporting modules and interactive data dashboards.',
      'Integrated REST APIs and used SQL queries for data extraction and analysis.',
      'Tested applications and validated data accuracy.',
    ],
    technologies: ['SQL', 'REST APIs', 'Dashboards', 'Data validation'],
  },
  {
    role: 'ETL Intern',
    company: 'DataNutts IT Solution Company',
    period: 'Jan 2023 – May 2023',
    highlights: [
      'Assisted with SQL-based data extraction and validation.',
      'Supported ETL workflows, data transformation, and data integration using Informatica IICS.',
      'Worked with Snowflake data-warehouse concepts.',
    ],
    technologies: ['SQL', 'Informatica IICS', 'Snowflake', 'ETL'],
  },
]
