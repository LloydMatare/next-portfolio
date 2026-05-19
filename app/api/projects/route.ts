import { fetchVercelProjects } from '@/lib/vercel'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const projects = await fetchVercelProjects()
    return NextResponse.json(projects)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}
