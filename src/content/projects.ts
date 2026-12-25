import type { Project } from '@/types/portfolio'

export const projects = [
  {
    slug: 'fidaware',
    title: 'Fidaware',
    category: 'professional',
    status: 'production',
    featured: true,
    published: true,
    summary: 'Warehouse management platform',
    role: 'Software development',
    stack: ['Spring Boot', 'React', 'Vaadin'],
    contributions: [
      'Built customer-specific warehouse workflows for enterprise production use.',
      'Migrated legacy Vaadin modules to React.',
      'Resolved customer-reported production issues with support and QA.',
    ],
    sections: [
      {
        heading: 'Context & challenge',
        paragraphs: [
          'Fidaware supports enterprise warehouse management workflows. The work involved delivering customer-specific functionality while maintaining existing applications and modernizing legacy frontend modules.',
        ],
      },
      {
        heading: 'My contribution',
        bullets: [
          'Implemented customer-specific warehouse management features.',
          'Migrated existing Vaadin frontend modules to React.',
          'Investigated and resolved customer-reported production issues with support and QA.',
        ],
      },
      {
        heading: 'Technical approach',
        paragraphs: [
          'Spring Boot and React formed the application stack. The frontend modernization focused on moving legacy Vaadin modules into modern React interfaces while continuing to support the existing warehouse workflows.',
        ],
      },
      {
        heading: 'Operational considerations',
        paragraphs: [
          'Working with support and QA was part of resolving customer-reported issues in production. Existing customer workflows and changes to legacy UI behavior are important considerations when modernizing these modules.',
        ],
      },
      {
        heading: 'Outcome & lessons',
        paragraphs: [
          'The delivered features were used in production by enterprise clients. The experience highlighted the need to balance customer-specific delivery, frontend maintainability and production support.',
        ],
      },
    ],
  },
  {
    slug: 'logia',
    title: 'Logia',
    category: 'professional',
    status: 'production',
    featured: true,
    published: true,
    summary: 'Business workflow system',
    role: 'Software development',
    stack: ['React', 'ASP.NET Core', 'Grafana', 'WPF'],
    contributions: [
      'Migrated WPF desktop screens to React.',
      'Built complex data-grid editing and validation.',
      'Implemented a customer-facing Grafana monitoring dashboard.',
    ],
    sections: [
      {
        heading: 'Context & challenge',
        paragraphs: [
          'Logia is a business workflow system with legacy WPF desktop screens. The work involved migrating interfaces to the web, supporting business logic through APIs and making complex record editing reliable.',
        ],
      },
      {
        heading: 'My contribution',
        bullets: [
          'Migrated WPF desktop screens into React web interfaces.',
          'Integrated backend APIs supporting business logic.',
          'Built complex data-grid editing and validation for record management.',
          'Implemented a customer-facing Grafana monitoring dashboard.',
        ],
      },
      {
        heading: 'Technical approach',
        paragraphs: [
          'React and ASP.NET Core enabled the web interface and API integration. Data-grid editing and validation were a focus of record management, while Grafana provided customer-facing monitoring.',
        ],
      },
      {
        heading: 'Operational considerations',
        paragraphs: [
          'Validation and the behavior of existing desktop workflows are central considerations in migrating record-editing screens. Monitoring also gives customers a dedicated view into operational information.',
        ],
      },
      {
        heading: 'Outcome & lessons',
        paragraphs: [
          'The work delivered migrated web screens, grid editing capabilities and a monitoring dashboard. The experience reinforced the importance of preserving business behavior as the interface technology changes.',
        ],
      },
    ],
  },
  {
    slug: 'aton',
    title: 'Aton',
    category: 'professional',
    status: 'production',
    featured: true,
    published: true,
    summary: 'Business application platform',
    role: 'Software development',
    stack: ['React', 'ASP.NET Core', 'Spring Boot', 'WPF'],
    contributions: [
      'Developed configuration-driven dynamic forms.',
      'Built notification services, including Windows desktop notifications.',
      'Developed WPF modules and integrated backend APIs.',
    ],
    sections: [
      {
        heading: 'Context & challenge',
        paragraphs: [
          'Aton is a business application platform supporting configurable business-specific logic. Different business workflows require flexible forms and notifications across application interfaces.',
        ],
      },
      {
        heading: 'My contribution',
        bullets: [
          'Developed dynamic forms supporting configurable business-specific logic.',
          'Built notification services including Windows desktop notifications.',
          'Developed WPF modules and integrated backend APIs.',
        ],
      },
      {
        heading: 'Technical approach',
        paragraphs: [
          'The work spanned React, ASP.NET Core, Spring Boot and WPF. Configuration-driven forms supported business-specific logic, while notification services included delivery to Windows desktop interfaces.',
        ],
      },
      {
        heading: 'Operational considerations',
        paragraphs: [
          'Configurable forms require attention to how business rules and input behavior interact. Notification delivery introduces a separate concern from form editing, especially when web and desktop interfaces coexist.',
        ],
      },
      {
        heading: 'Outcome & lessons',
        paragraphs: [
          'The delivered functionality supported dynamic forms, notification delivery and desktop modules. The experience highlighted the value of separating business configuration from presentation concerns.',
        ],
      },
    ],
  },
  {
    slug: 'first-offer',
    title: 'First Offer',
    category: 'professional',
    status: 'production',
    published: true,
    summary: 'Campus placement application',
    role: 'Backend development',
    stack: ['Laravel', 'Flutter', 'REST APIs', 'JWT'],
    contributions: [
      'Delivered production REST APIs for an LJ University campus placement application.',
      'Implemented JWT authentication and single-login-per-account enforcement.',
    ],
    sections: [
      {
        heading: 'Context & challenge',
        paragraphs: [
          'First Offer is a campus-placement Flutter application used at LJ University. It required a production backend and account authentication.',
        ],
      },
      {
        heading: 'My contribution',
        bullets: [
          'Delivered the Laravel REST API backend.',
          'Implemented JWT authentication with single-login-per-account enforcement.',
        ],
      },
      {
        heading: 'Technical approach',
        paragraphs: [
          'The Flutter application consumed REST APIs backed by Laravel. JWT authentication supported the account access requirements.',
        ],
      },
      {
        heading: 'Outcome & lessons',
        paragraphs: [
          'The backend was delivered for production use. Authentication and session constraints were important parts of the application requirements.',
        ],
      },
    ],
  },
  {
    slug: 'carebuzz',
    title: 'CareBuzz',
    category: 'professional',
    status: 'production',
    published: true,
    summary: 'Service management application',
    role: 'Full-stack development',
    stack: ['Laravel', 'Flutter', 'Vue.js'],
    contributions: [
      'Owned the admin dashboard and staff-department mapping.',
      'Developed reporting and Flutter-facing APIs.',
    ],
    sections: [
      {
        heading: 'Context & challenge',
        paragraphs: [
          'CareBuzz manages AC servicing, staff assignments and maintenance payments. It required administration and mobile-facing application capabilities.',
        ],
      },
      {
        heading: 'My contribution',
        bullets: [
          'Owned the admin dashboard, staff-department mapping and reporting.',
          'Developed APIs for the Flutter application.',
        ],
      },
      {
        heading: 'Technical approach',
        paragraphs: [
          'Laravel, Vue.js and Flutter supported the administration and mobile-facing workflows.',
        ],
      },
      {
        heading: 'Outcome & lessons',
        paragraphs: [
          'The work supported service management workflows across reporting, staff mapping and the mobile application.',
        ],
      },
    ],
  },
] satisfies readonly Project[]

export const publishedProjects: readonly Project[] = projects.filter((project) => project.published)
export const featuredProjects = publishedProjects.filter((project) => project.featured)
export const additionalProjects = publishedProjects.filter((project) => !project.featured)
