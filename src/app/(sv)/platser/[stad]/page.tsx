import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createMetadata } from '@/lib/metadata'
import { CITIES, cityPath } from '@/lib/cities'
import { CityPage, cityTitle } from '@/components/CityPage'

export const dynamicParams = false
export const generateStaticParams = () => CITIES.map(c => ({ stad: `inspektion-${c.slug}` }))

const find = (stad: string) => CITIES.find(c => `inspektion-${c.slug}` === stad)

export function generateMetadata({ params }: { params: { stad: string } }): Metadata {
  const city = find(params.stad)
  if (!city) return {}
  return createMetadata({ title: cityTitle(city), description: city.desc, path: cityPath(city.slug) })
}

export default function Page({ params }: { params: { stad: string } }) {
  const city = find(params.stad)
  if (!city) notFound()
  return <CityPage city={city} />
}
