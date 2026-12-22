import type { ArticleSection } from '@/lib/articles/types'
import { Block } from './ArticleBody'

/** Rubrik med rakt svar först. Ren div, eftersom survey.css räknar <section>. */
export function AnswerSections({ sections }: { sections: ArticleSection[] }) {
  return (
    <div className="section-padding">
      <div className="container-content">
        <div className="mx-auto max-w-3xl space-y-12">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="section-heading">{section.heading}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
