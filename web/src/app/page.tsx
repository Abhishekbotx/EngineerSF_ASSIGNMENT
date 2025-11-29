//@ts-nocheck
import Header from "./components/shared/Header"
import Footer from "./components/shared/Footer"

import TeamSection from "./components/section/TeamSection"
import BookCallSection from "./components/section/BookCallSection"
import WritingsSection from "./components/section/WritingsSection"
import Testimonials from "./components/section/TestimonialsSection"

import { PageRenderer } from "./components/preview/pageRenderer"

import { sanityFetch } from "./lib/live"
import { 
  teamQuery, 
  writingsQuery, 
  testimonialsQuery, 
  globalSettingsQuery 
} from "./lib/queries"


async function getData() {
  const [
    { data: team }, 
    { data: writings }, 
    { data: testimonials }, 
    { data: settings }
  ] = await Promise.all([
    sanityFetch({ query: teamQuery, perspective: 'previewDrafts' }),
    sanityFetch({ query: writingsQuery, perspective: 'previewDrafts' }),
    sanityFetch({ query: testimonialsQuery, perspective: 'previewDrafts' }),
    sanityFetch({ query: globalSettingsQuery, perspective: 'previewDrafts' }),
  ])

  return { team, writings, testimonials, settings }
}

export default async function Home() {
  const { team, writings, testimonials, settings } = await getData()

  const sections = settings?.homePageSections || []
  const aboveTeamSections = sections.filter(s => s.sectionPosition === "team")
  const aboveBookCallSections = sections.filter(s => s.sectionPosition === "bookCall")
  const aboveWritingsSections = sections.filter(s => s.sectionPosition === "writings")
  const aboveTestimonialsSections = sections.filter(s => s.sectionPosition === "testimonials")
  const otherSections = sections.filter(s => !["team", "bookCall", "writings", "testimonials"].includes(s.sectionPosition))

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-[150px]">
        
        {/* Dynamic — Before Team */}
        <PageRenderer sections={aboveTeamSections} />
        <TeamSection team={team} />

        {/* Dynamic — Before Book Call */}
        <PageRenderer sections={aboveBookCallSections} />
        <BookCallSection />

        {/* Dynamic — Before Writings */}
        <PageRenderer sections={aboveWritingsSections} />
        <WritingsSection writings={writings} />

        {/* Dynamic — Before Testimonials */}
        <PageRenderer sections={aboveTestimonialsSections} />

        {/* Any remaining dynamic */}
        <PageRenderer sections={otherSections} />
      </main>

      <Testimonials testimonials={testimonials} />
      <Footer />
    </div>
  )
}
