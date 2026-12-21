import { PageContainer } from '@/components/layout/PageContainer'
import { ActionLink } from '@/components/shared/ActionLink'
import { PageMetadata } from '@/components/shared/PageMetadata'

export function NotFoundPage() {
  return (
    <PageContainer className="py-20">
      <PageMetadata path="/404" notFound />
      <p className="font-medium text-primary">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 max-w-lg text-muted-foreground">
        This page may have moved or the address may be incorrect. You can return to the portfolio to
        explore the published work.
      </p>
      <div className="mt-6">
        <ActionLink to="/">Back to home</ActionLink>
      </div>
    </PageContainer>
  )
}
