import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createMetadata } from '@/lib/metadata'
import { PRIVACY_VISIBLE } from '@/lib/privacy'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { PrivacyPolicy } from '@/components/PrivacyPolicy'

export const metadata: Metadata = createMetadata({
  title: 'Privacy policy',
  description: 'How SurveyDrone handles personal data from the enquiry form and cookies on surveydrone.se, and how to use your rights.',
  path: '/en/privacy-policy',
  locale: 'en',
})

export default function PrivacyPolicyPage() {
  if (!PRIVACY_VISIBLE) notFound()
  return <>
    <Breadcrumbs items={[{ name: 'Home', url: '/en' }, { name: 'Privacy policy', url: '/en/privacy-policy' }]} />
    <PrivacyPolicy
      heading="Privacy policy"
      intro="This page explains which personal data we collect on surveydrone.se, why we collect it and what you can ask of us."
      controllerTitle="Who is responsible for the data?"
      missing="Company name, registration number and address go here before the page is published."
      contactLabel="Questions about personal data:"
      sections={[
        { title: 'When you send an enquiry', text: ['We store your name, company, email address, chosen service and what you write in the message. We use the details to reply and prepare a quote.', 'We may do this because you have asked us for a reply (legitimate interest) or to prepare a contract with you.'] },
        { title: 'When you accept cookies', text: ['Google Analytics and Microsoft Clarity start only if you say yes. We then measure visits, clicks and enquiries, and Clarity can record how the page is used. What you type in the form is masked in the recording. We do not use advertising cookies.', 'You can change your choice at any time under the cookie settings at the bottom of the page.'] },
        { title: 'Who receives the data?', list: ['Vercel, which hosts the website', 'Our email provider, which receives your enquiry', 'Supabase, which receives a backup copy of the enquiry. It is cleared once the email has been sent. If the email fails, it is kept for up to 90 days', 'Google and Microsoft, if you have accepted cookies'], text: ['We do not sell your data. Some of these providers are American, so data may be processed outside the EU/EEA. The safeguards required by the GDPR then apply, such as the European Commission’s standard contractual clauses.'] },
        { title: 'How long do we keep it?', text: ['We keep an enquiry for as long as we need it to reply and follow up the quote. If it leads to an assignment, accounting records are kept for seven years under the Swedish Accounting Act.'] },
        { title: 'Your rights', text: ['You can ask to see, correct, delete or move your data. You can also object to how we use it or ask us to restrict its use. Write to us and we will help you.', 'If you are not satisfied, you can complain to the Swedish Authority for Privacy Protection, imy.se.'] },
      ]}
    />
  </>
}
