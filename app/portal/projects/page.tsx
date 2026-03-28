import { redirect } from 'next/navigation'

// /portal/projects redirects to the main dashboard which shows all projects
export default function ProjectsRedirect() {
  redirect('/portal')
}
