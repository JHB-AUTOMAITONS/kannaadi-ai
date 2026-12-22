/** Local landing pages, shown in the header "Locations" dropdown. Add a city here once its page exists in data/pages.ts. */
export interface Location {
  name: string
  path: string
  blurb: string
}

export const LOCATIONS: Location[] = [
  { name: 'Salem', path: '/virtual-try-on-salem/', blurb: 'Virtual try on for Salem showrooms & stores' },
]
