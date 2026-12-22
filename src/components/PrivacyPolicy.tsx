import { CONTROLLER } from '@/lib/privacy'
import { CONTACT } from '@/lib/constants'

export interface PolicySection { title: string; text?: string[]; list?: string[] }

export function PrivacyPolicy({ heading, intro, controllerTitle, missing, contactLabel, sections }: {
  heading: string; intro: string; controllerTitle: string; missing: string; contactLabel: string; sections: PolicySection[]
}) {
  return (
    <article className="section-padding">
      <div className="container-content max-w-3xl">
        <h1 className="page-heading">{heading}</h1>
        <p className="mt-4 text-lg text-dark-600">{intro}</p>
        <h2 className="section-heading mt-10">{controllerTitle}</h2>
        {CONTROLLER
          ? <p className="mt-4 text-base text-dark-600">{CONTROLLER}</p>
          : <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-base text-red-700">{missing}</p>}
        <p className="mt-3 text-base text-dark-600">{contactLabel} <a href={`mailto:${CONTACT.email}`} className="link-inline">{CONTACT.email}</a></p>
        {sections.map(section => (
          <section key={section.title}>
            <h2 className="section-heading mt-10">{section.title}</h2>
            {section.text?.map(text => <p key={text} className="mt-4 text-base leading-relaxed text-dark-600">{text}</p>)}
            {section.list && <ul className="mt-4 list-disc space-y-2 pl-6 text-base text-dark-600">{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
      </div>
    </article>
  )
}
