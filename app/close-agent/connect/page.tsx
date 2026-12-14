import Nav from '@/components/nav'
import PageHeader from '@/components/page-header'
import Footer from '@/components/footer'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Connect QuickBooks',
  description: 'How to connect or reconnect your QuickBooks Online company to Close Agent.',
  alternates: {
    canonical: 'https://www.dualitylabs.ai/close-agent/connect',
  },
}

const paragraphs = [
  'To connect or reconnect, an administrator of your QuickBooks Online company opens the secure Intuit link we send them, signs in to QuickBooks, chooses the company, and selects Connect.',
  'You never share your QuickBooks password with us. Intuit gives Close Agent an access key for that one company.',
  'To get a new link, email us and we will send one to your administrator.',
]

export default function CloseAgentConnectPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          tag="Close Agent"
          title="Connect QuickBooks"
          description="How to connect or reconnect your QuickBooks Online company to Close Agent."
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
