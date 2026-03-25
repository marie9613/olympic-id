import { AuthTemplate } from '@/components/auth/AuthTemplate'

interface PageProps {
  searchParams: Promise<{
    returnUrl?: string
    theme?: string
  }>
}

export default async function AuthPage({ searchParams }: PageProps) {
  const params = await searchParams
  const theme  = params.theme === 'dark' ? 'dark' : 'light'

  return (
    <AuthTemplate
      initialTheme={theme}
      returnUrl={params.returnUrl}
    />
  )
}
