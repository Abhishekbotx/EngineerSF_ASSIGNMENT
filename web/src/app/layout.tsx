import type { Metadata } from "next"
import { draftMode } from "next/headers"
import { VisualEditing } from "next-sanity/visual-editing"
import { DisableDraftMode } from "./components/ui/DisableDraftModel"
import { sanityFetch, SanityLive } from "./lib/live"
import Header from "./components/shared/Header"
import { AppProviders } from "./providers"
import { globalSettingsQuery } from "./lib/queries"
import { urlFor } from "./utils/image"
import "./globals.css"

// ------- Metadata --------
export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await sanityFetch({
    query: globalSettingsQuery,
    perspective: "published",
  })

  return {
    title: settings?.siteName || "Engineer SF",
    description: settings?.siteDescription || "Engineer SF presentation site",
    icons: settings?.logo
      ? { icon: urlFor(settings.logo).width(64).height(64).url() }
      : undefined,
  }
}

// ------- Layout --------
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: settings } = await sanityFetch({
    query: globalSettingsQuery,
    perspective: "published",
  })

  const isDraft = (await draftMode()).isEnabled

  return (
    <html lang="en">
      <head>
        {settings?.googleAnalytics && (
          <script dangerouslySetInnerHTML={{ __html: settings.googleAnalytics }} />
        )}
      </head>

      <body className="bg-white antialiased">
        <AppProviders>
          <section className="min-h-screen bg-white">
            <Header />
            {children}
            <SanityLive />

            {isDraft && (
              <>
                <DisableDraftMode />
                <VisualEditing />
              </>
            )}
          </section>
        </AppProviders>
      </body>
    </html>
  )
}
