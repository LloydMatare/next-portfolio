export interface VercelProject {
  id: string
  name: string
  framework: string | null
  gitRepository: {
    repo: string
    owner: string
    url: string
  } | null
  latestDeployments: Array<{
    url: string
    state: string
    createdAt: number
  }>
  updatedAt: number
}

export interface VercelProjectWithDetails extends VercelProject {
  description: string
  liveUrl: string
  githubUrl: string
  source: 'vercel'
  category: string
  technologies: string[]
}

function inferCategory(name: string, framework: string | null): string {
  const n = name.toLowerCase()
  if (n.includes('mobile') || n.includes('app') || framework === 'react-native') return 'mobile'
  if (n.includes('api') || n.includes('gateway') || n.includes('backend') || framework === 'fastapi') return 'backend'
  if (n.includes('admin') || n.includes('dashboard')) return 'fullstack'
  if (n.includes('cli') || n.includes('tool')) return 'tools'
  return 'fullstack'
}

function inferTechnologies(framework: string | null, name: string): string[] {
  const techs: string[] = []
  if (framework) {
    techs.push(framework.charAt(0).toUpperCase() + framework.slice(1))
  }
  const n = name.toLowerCase()
  if (n.includes('next') || framework === 'nextjs') techs.push('Next.js')
  if (n.includes('react') || framework?.includes('react')) techs.push('React')
  if (n.includes('vue') || framework === 'vue') techs.push('Vue.js')
  if (n.includes('node') || framework === 'node') techs.push('Node.js')
  if (n.includes('type') || n.includes('ts')) techs.push('TypeScript')
  if (n.includes('mongodb')) techs.push('MongoDB')
  if (n.includes('postgres') || n.includes('prisma')) techs.push('PostgreSQL')
  if (n.includes('tailwind') || n.includes('css')) techs.push('Tailwind CSS')
  if (techs.length === 0) techs.push('TypeScript', 'Next.js')
  return [...new Set(techs)]
}

export async function fetchVercelProjects(): Promise<VercelProjectWithDetails[]> {
  const token = process.env.VERCEL_API_TOKEN
  if (!token) {
    return []
  }

  const res = await fetch('https://api.vercel.com/v10/projects?limit=50', {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 3600 },
  })

  if (!res.ok) {
    console.error('Vercel API error:', res.status, res.statusText)
    return []
  }

  const data = await res.json()
  const projects: VercelProject[] = data.projects || []

  return Promise.all(
    projects.map(async (project) => {
      const liveUrl = project.latestDeployments?.[0]?.url
        ? `https://${project.latestDeployments[0].url}`
        : `https://${project.name}.vercel.app`

      return {
        ...project,
        description: `${project.name} — deployed on Vercel`,
        liveUrl,
        githubUrl: project.gitRepository?.url || `https://github.com/${project.gitRepository?.owner || 'LloydMatare'}/${project.name}`,
        source: 'vercel' as const,
        category: inferCategory(project.name, project.framework),
        technologies: inferTechnologies(project.framework, project.name),
      }
    })
  )
}
