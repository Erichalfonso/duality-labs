import Nav from '@/components/nav'
import PageHeader from '@/components/page-header'
import Footer from '@/components/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms that apply to software Duality Labs builds and runs for its clients, including Close Agent for QuickBooks Online.',
  alternates: {
    canonical: 'https://www.dualitylabs.ai/terms',
  },
}

const sections = [
  {
    heading: 'Who these terms cover',
    body: [
      'These terms apply to software that Duality Labs (dualitylabs.ai), based in Miami, Florida, builds and runs for its clients, including Close Agent, our month-end close assistant that connects to QuickBooks Online. By connecting your accounts to our software or using it, you agree to these terms. If you have a signed agreement with us, that agreement controls wherever it differs from these terms.',
    ],
  },
  {
    heading: 'What the software does',
    body: [
      'Close Agent reads accounting data from the QuickBooks Online company you connect and prepares month-end close work for your review, such as checks that balances tie, proposed categories, and proposed entries. It uses AI models to help with judgement calls.',
      'Nothing is posted to your books or sent on your behalf unless a person you have authorised approves it first.',
    ],
  },
  {
    heading: 'Your account and your data',
    body: [
      'You confirm that you have the authority to connect the accounts you connect. Your data stays yours. You give us permission to access and process it only to provide the service to you. Our Privacy Policy explains how we handle it.',
      'You can disconnect at any time from the Apps section of your QuickBooks Online settings or by emailing ops@dualitylabs.ai. Once disconnected, the software can no longer access your books.',
    ],
  },
  {
    heading: 'Your responsibilities',
    body: [
      'You remain responsible for your books, your filings, and the decisions you make. Review what the software proposes before you approve it. The software is a tool for your accounting team and is not accounting, tax, or legal advice.',
      'Do not misuse the software, try to access data that is not yours, or interfere with how it works.',
    ],
  },
  {
    heading: 'Third-party services',
    body: [
      'The software relies on services run by others, such as Intuit QuickBooks and our AI and hosting providers. Your use of QuickBooks is governed by your own agreement with Intuit. We are not responsible for outages or changes in services we do not control.',
    ],
  },
  {
    heading: 'Our software',
    body: [
      'We own the software and everything we build into it. These terms give you the right to use it for your own business while you are our client. They do not transfer ownership of it.',
    ],
  },
  {
    heading: 'No warranty',
    body: [
      'We work to make the software accurate and reliable, but it is provided as is, without warranties of any kind, to the extent the law allows. AI output can be wrong, which is why a person approves every change.',
    ],
  },
  {
    heading: 'Limit of liability',
    body: [
      'To the extent the law allows, Duality Labs is not liable for indirect, incidental, or consequential damages, or for lost profits or data. Our total liability for any claim about the software is limited to the fees you paid us for it in the twelve months before the claim.',
    ],
  },
  {
    heading: 'Ending use',
    body: [
      'You can stop using the software at any time by disconnecting your accounts. We can suspend or end access if these terms are broken or if we stop offering the software. On request, we delete the data we hold from your connected accounts, unless the law requires us to keep it.',
    ],
  },
  {
    heading: 'Governing law',
    body: [
      'These terms are governed by the laws of the State of Florida.',
    ],
  },
  {
    heading: 'Changes to these terms',
    body: [
      'We may update these terms. When we do, we will post the new version on this page with a new effective date.',
    ],
  },
]

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          tag="Legal"
          title="Terms of Use"
          description="The terms for using software we build and run for clients."
        />

        <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-bg to-gradient-to" />

          <div className="max-w-[800px] mx-auto px-4 sm:px-6 relative z-10">
            <div className="space-y-10 sm:space-y-12">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl sm:text-2xl font-medium mb-3 sm:mb-4 tracking-tight">{section.heading}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}

              <div>
                <h2 className="text-xl sm:text-2xl font-medium mb-3 sm:mb-4 tracking-tight">Contact</h2>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-4">
                  Questions about these terms? Email{' '}
                  <a href="mailto:ops@dualitylabs.ai" className="text-accent hover:underline">ops@dualitylabs.ai</a>.
                </p>
                <p className="font-mono text-xs uppercase tracking-widest text-text-secondary">
                  Effective December 14, 2026
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
