import Nav from '@/components/nav'
import PageHeader from '@/components/page-header'
import Footer from '@/components/footer'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'QuickBooks disconnected',
  description: 'Your QuickBooks Online company is no longer connected to Close Agent.',
  alternates: {
    canonical: 'https://www.dualitylabs.ai/close-agent/disconnected',
  },
}

const paragraphs = [
  'Close Agent can no longer read your books.',
  'If you want the data we already hold from your books deleted, email us and we will delete it, unless the law requires us to keep it.',
  'You can reconnect at any time by asking us for a new link.',
]

export default function CloseAgentDisconnectedPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          tag="Close Agent"
          title="QuickBooks disconnected"
          description="Your QuickBooks Online company is no longer connected to Close Agent."
        />

        <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-bg to-gradient-to" />

          <div className="max-w-[800px] mx-auto px-4 sm:px-6 relative z-10">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
              Questions? Email{' '}
              <a href="mailto:ops@dualitylabs.ai" className="text-accent hover:underline">ops@dualitylabs.ai</a>. See our{' '}
              <Link href="/terms" className="text-accent hover:underline">Terms of Use</Link> and{' '}
              <Link href="/privacy" className="text-accent hover:underline">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
