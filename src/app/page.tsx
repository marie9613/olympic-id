import { redirect } from 'next/navigation'

// Root redirects to /auth
export default function Home() {
  redirect('/auth')
}
