import Nav from '@/components/nav'
import PageHeader from '@/components/page-header'
import Footer from '@/components/footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Duality Labs collects, uses, and protects information from website visitors and people who submit our forms, including LinkedIn Lead Gen Forms.',
  alternates: {
    canonical: 'https://www.dualitylabs.ai/privacy',
  },
}

const sections = [
  {
    heading: 'Who we are',
    body: [
      'Duality Labs (dualitylabs.ai) is based in Miami, Florida. We build custom AI agents, automations, and integrations for businesses. This policy explains what information we collect through our website, our ads, and lead forms, and what we do with it.',
    ],
  },
  {
    heading: 'What we collect',
    body: [
      'Information you give us. When you fill out a form on our website or a lead form on LinkedIn, Facebook, or Instagram, we collect the contact and business details you submit: your name, work email, phone number (if you give it), company name, job title, company size, and your answers to our form questions.',
      'Information collected automatically. Our site uses Google Analytics, the Meta Pixel, the LinkedIn Insight Tag, and cookies to record basic usage, such as the pages you visit, the links you click, your browser and device type, and your approximate location. Our hosting provider also keeps standard server logs, such as IP addresses and request times.',
    ],
  },
  {
    heading: 'Our free AI plan quiz',
    body: [
      'When you use our AI plan quiz, we collect your name, work email, phone number, firm name (if you give it), your answers to the quiz questions, and the ad campaign details in the link you came from.',
      'We use your answers to build your plan, show it to you, email it to you, and prepare for any call you book. Your plan is put together from guides we wrote. Your answers are not sent to an AI model.',
      'If you request a link to your plan, the plan is stored inside that link. Anyone you share the link with can see the plan.',
    ],
  },
  {
    heading: 'Client software and connected accounts',
    body: [
      'This section applies if you are a client and connect your accounts to software we run for you, such as Close Agent, our month-end close assistant for QuickBooks Online.',
      'What we access. With the approval of an administrator of your QuickBooks Online company, Close Agent reads accounting data from that company, such as your general ledger, accounts, transactions, and the names of customers and vendors that appear in them. We never see your QuickBooks password. Intuit gives us an access key for your company only.',
      'How we use it. We use this data only to prepare your month-end close for your review. We do not sell it, use it for advertising, or use it to train AI models. To prepare proposals, parts of this data are processed by our AI provider, Anthropic, on our behalf.',
      'Who can see it. Only the people at Duality Labs working on your engagement, and the service providers we need to run the software.',
      'Disconnecting and deletion. You can disconnect at any time from the Apps section of your QuickBooks Online settings or by emailing ops@dualitylabs.ai. Once disconnected, we can no longer access your books. On request, we delete the data we hold from your connected accounts, unless the law requires us to keep it.',
    ],
  },
  {
    heading: 'Calls and text messages',
    body: [
      'If you give us your phone number in the quiz, you agree that we may call or text you about your plan and our services, including by automated means. Message and data rates may apply. Consent is not a condition of buying anything. Reply STOP to any text to opt out, or HELP for help. We do not sell or share your phone number for anyone else’s marketing.',
    ],
  },
  {
    heading: 'How we use it',
    body: [
      'We use your information to reply to your inquiry or application, review whether you are a fit for our services and free offers, schedule calls, send follow-up emails related to your inquiry, and improve our website and marketing.',
    ],
  },
  {
    heading: 'Sharing',
    body: [
      'We do not sell your personal information. We share it only with service providers that help us run our business, such as our CRM, email, scheduling, analytics, and hosting tools, and only as needed for that purpose. We may also disclose information when required by law.',
    ],
  },
  {
    heading: 'LinkedIn Lead Gen Forms',
    body: [
      'If you submit a LinkedIn Lead Gen Form for one of our ads, LinkedIn shares the information in that form with us, and we handle it under this policy. LinkedIn’s own privacy policy also applies to your use of LinkedIn. The same is true of lead forms on Facebook and Instagram and Meta’s privacy policy.',
    ],
  },
  {
    heading: 'Data retention',
    body: [
      'We keep your information only as long as we need it for the purposes above, then delete it, unless we must keep it longer to meet a legal obligation.',
    ],
  },
  {
    heading: 'Security',
    body: [
      'We use reasonable safeguards to protect your information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
    ],
  },
  {
    heading: 'Your choices',
    body: [
      'You can ask us to access, correct, or delete your information by emailing ops@dualitylabs.ai. You can opt out of marketing emails at any time by using the unsubscribe link in the email or by contacting us, and opt out of texts by replying STOP.',
      'You can also block or delete cookies in your browser settings, and control how Meta and LinkedIn use your activity for ads in your ad preferences on those platforms.',
    ],
  },
  {
    heading: 'Children',
    body: [
      'Our services are not directed to anyone under 16, and we do not knowingly collect their information.',
    ],
  },
  {
    heading: 'Changes to this policy',
    body: [
      'We may update this policy. When we do, we will post the new version on this page with a new effective date.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          tag="Legal"
          title="Privacy Policy"
          description="What we collect, why we collect it, and the choices you have."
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
                  Questions about this policy or your information? Email{' '}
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
