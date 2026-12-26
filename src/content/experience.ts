import type { Role } from '../types'

export const experience: Role[] = [
  {
    company: 'Importal',
    title: 'Founding Engineer',
    period: '2024 — present',
    blurb: 'AI-native customs brokerage.',
    bullets: [
      'Built a US/Canada engine that matches customs declarations to commercial invoices line by line, pairing a MILP constraint solver with an LLM agent for ambiguous cases.',
      'Built production LangGraph workflows for OCR document parsing and audit automation, with parallel branches and reruns.',
      'Built distributed Python and TypeScript pipelines, and the React tools brokers review results in.',
    ],
    tags: ['Python', 'TypeScript', 'SCIP / MILP', 'LangGraph', 'React'],
  },
  {
    company: 'General Motors',
    title: 'ADAS Mapping Software Engineer',
    period: '2020 — 2024',
    blurb: 'Telemetry and map data for driver-assistance systems.',
    stats: [
      { value: '90%', label: 'faster map-matching after a Scala rewrite' },
      { value: '2 TB', label: 'migrated on-prem → cloud in under 3 hours' },
      { value: '95%', label: 'faster distributed Spark writes, at best' },
    ],
    tags: ['Spark', 'Scala', 'Kubernetes', 'Delta Lake', 'Databricks'],
  },
]

export const education = 'B.A. Physics and Applied Mathematics, UC Berkeley, 2020'
