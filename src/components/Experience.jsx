import React from 'react'
import { BackgroundGradient } from './cards/ExperienceCard'

const experiences = [
  {
    role: 'Software Engineering Intern',
    company: 'DevLogix',
    period: 'Aug 2026 – Oct 2026 · Remote',
    summary:
      'Built TypeScript and Node.js APIs for a client portal and the company website, covering JWT authentication, role-based access control, and file permissions.',
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    period: 'Jan 2025 – Present · Remote',
    summary:
      'Build and support responsive WordPress websites for local businesses with a fellow developer, from requirements to launch.',
  },
  {
    role: 'Web Developer Intern',
    company: 'Digital Empowerment Network',
    period: 'Sep 2024 – Oct 2024 · Remote',
    summary:
      'Built five interactive browser tools with HTML, CSS, and JavaScript, and fixed layout differences across browsers.',
  },
]

function Experience() {
  return (
    <div id='experience' className='text-center'>
     <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center mb-3 lg:mb-0 md:mb-0">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-green-500 p-2 px-5 text-xl rounded-md">
            Experience
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mx-6'>
        {experiences.map(({ role, company, period, summary }) => (
          <BackgroundGradient key={company} className='w-72 min-h-72 h-full flex flex-col items-center justify-center p-4' containerClassName='flex justify-center mb-3'>
            <h1 className='text-2xl mb-2 text-white'>{role}</h1>
            <span className='text-sm text-green-500'>{company}</span>
            <span className='text-xs text-gray-400 mb-3'>{period}</span>
            <p className='text-sm text-white'>{summary}</p>
          </BackgroundGradient>
        ))}
      </div>
    </div>
  )
}

export default Experience
