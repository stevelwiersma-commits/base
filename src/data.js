// Edit this file to change what appears on your home page.
// Items marked "TODO" need your own details before you publish.

export const profile = {
  name: 'Steve Wiersma',
  role: 'Full-stack software engineer',
  summary:
    'I build web applications end to end: React front ends, serverless back ends, and automated deployment. My background in site reliability and automated testing shapes how I build, with a focus on security, testing, and dependable releases.',
  email: 'you@example.com', // TODO
  github: 'https://github.com/stevelwiersma-commits',
  linkedin: 'https://www.linkedin.com/in/your-username', // TODO
}

export const projects = [
  {
    title: 'Stock watchlist with an AI research assistant',
    description:
      'A dashboard that tracks a personal list of companies with live quotes, search to add new ones, and automatic refresh. An Explain button uses an AI model to summarize a stock\'s move and recent news in plain language, without predicting prices or giving buy and sell advice. A small Cloudflare Worker keeps the data and AI keys off the website, caches results, and enforces a daily spending cap. Still in progress: a daily briefing and a question-and-answer chat.',
    stack: ['React', 'JavaScript', 'Cloudflare Workers', 'REST APIs', 'LLM API integration', 'GitHub Actions'],
    links: [
      { label: 'Live site', url: 'https://stevelwiersma-commits.github.io/stock-watch/' },
      { label: 'Source code', url: 'https://github.com/stevelwiersma-commits/stock-watch' },
    ],
  },
  {
    title: 'Cornerstone Christian Bookstore website',
    description:
      'A redesign of a family-run Montana bookstore\'s outdated mobile-only site. The new single-page site works on phones and desktops, shows a live "open now" status based on store hours in Mountain Time, includes directions and a map, and uses semantic markup, keyboard navigation, and structured business data for search engines.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: 'Live site', url: `${import.meta.env.BASE_URL}cornerstone/index.html` },
      {
        label: 'Source code',
        url: 'https://github.com/stevelwiersma-commits/base/tree/main/public/cornerstone',
      },
    ],
  },

  // Optional, and a strong fit for full-stack roles: add this card once the
  // login project is in its own GitHub repo, so you don't publish a dead link.
  // {
  //   title: 'Login attempt logger',
  //   description:
  //     'A web app with password-protected pages and a database that records every login attempt, with hashed passwords, CSRF protection, and automatic lockout after repeated failures.',
  //   stack: ['Python', 'Flask', 'SQLite'],
  //   links: [{ label: 'Source code', url: 'https://github.com/stevelwiersma-commits/login-logger' }],
  // },
]

export const about = [
  'I build web applications from the browser to the server: React front ends, serverless back ends on Cloudflare Workers, third-party and AI APIs, and automated deployment with GitHub Actions. The projects above are live and use real data, not tutorials.',
  'Before focusing on development, I worked in site reliability and IT operations, where I ran incident response and built a paging system on Jira Service Manager. That experience shapes how I build: I think about what happens when something fails, how problems get noticed, and how to ship changes safely.',
  'I automated testing with GitHub Actions and used CodeQL, SonarQube, and GitHub Copilot to scan code for bugs and vulnerabilities before release, so I treat testing and security as part of building a feature, not something added afterward.',
]

export const skills = [
  { group: 'Front end', items: ['React', 'JavaScript', 'HTML and CSS', 'Responsive and accessible design'] },
  { group: 'Back end and APIs', items: ['Cloudflare Workers', 'REST API integration', 'Caching and rate limiting', 'Keeping secrets server-side', 'LLM API integration'] },
  { group: 'Testing, security, and delivery', items: ['GitHub Actions (CI/CD)', 'CodeQL', 'SonarQube', 'GitHub Copilot', 'Git and GitHub Pages'] },
  { group: 'Reliability', items: ['Incident management', 'Jira Service Manager', 'Paging and alerting'] },
]