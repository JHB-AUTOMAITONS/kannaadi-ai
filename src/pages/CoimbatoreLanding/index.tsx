import { Factory, Globe, PartyPopper, Shirt, Store, Gem, MonitorSmartphone, Layers, Smartphone } from 'lucide-react'
import { ConversionCard } from '@/components/sections/ConversionCard'
import { FaqSection } from '@/components/sections/FaqSection'
import { IndustryHero } from '@/components/sections/IndustryHero'
import { Pillars } from '@/components/sections/Pillars'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Link000 } from '@/components/ui/skiper-ui/skiper40'
import { faqFor } from '@/data/faqs'

const PATH = '/virtual-try-on-coimbatore/'

const SEGMENTS = [
  { icon: Shirt, title: 'Multi-brand fashion stores', body: 'Help shoppers compare across brands and racks before they queue for a trial room.', to: '/for-businesses/fashion-stores/' },
  { icon: Factory, title: 'Garment brands & makers', body: 'Show your own range on the shopper at your retail counter or on your website.', to: '/use-cases/' },
  { icon: Store, title: 'Textile & saree showrooms', body: 'Let families shortlist colours and borders before pieces are unfolded.', to: '/for-businesses/saree-ethnic-stores/' },
  { icon: Gem, title: 'Jewellers', body: 'Preview necklaces and earrings on the customer before they come out of the case.', to: '/for-businesses/jewellery-stores/' },
  { icon: Globe, title: 'Malls & flagship stores', body: 'A walk-up screen that gives passing shoppers a reason to stop.', to: '/for-businesses/shopping-malls/' },
  { icon: PartyPopper, title: 'Exhibitions & launches', body: 'Bring a try-on kiosk to a trade fair stall, pop-up or new collection launch.', to: '/for-businesses/events-exhibitions/' },
]

/** /virtual-try-on-coimbatore/ — local landing page. Primary: "virtual try on in Coimbatore". */
export default function CoimbatoreLanding() {
  return (
    <>
      <IndustryHero
        path={PATH}
        slug="fashion-stores"
        theme="dark"
        shape="tall"
        focal="object-[50%_50%]"
        eyebrow="Coimbatore, Tamil Nadu"
        title={
          <>
            Virtual try on in Coimbatore that helps shoppers <span className="accent-serif">decide faster.</span>
          </>
        }
        intro="Virtual try on in Coimbatore lets your shoppers preview outfits, sarees or jewellery on themselves, on a screen in your store or on your website. It suits retailers and garment brands who want customers to compare more of the range before heading to a trial room."
        secondary={{ to: '/features/#kiosk-experience', label: 'See the kiosk' }}
      />

      <Pillars
        id="coimbatore-values"
        eyebrow="Why Coimbatore businesses"
        title={
          <>
            A textile city, a <span className="accent-serif">wider range to show.</span>
          </>
        }
        lede="Coimbatore has a long textile and garment tradition, and its retailers carry deep collections. Virtual try on puts more of that range in front of each shopper."
        items={[
          { icon: Layers, title: 'More of your range seen', body: 'Shoppers can preview pieces that are still on the shelf or in the stockroom, once they are set up in your range.' },
          { icon: MonitorSmartphone, title: 'Busy weekends, shorter shortlists', body: 'Customers narrow down styles on a screen, so trial rooms are used for the pieces they are serious about.' },
          { icon: Smartphone, title: 'From shop floor to website', body: 'Makers and brands selling online can offer the same preview beyond the store.' },
        ]}
      />

      <section className="section" aria-labelledby="coimbatore-who-title">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <SectionHeading
            id="coimbatore-who-title"
            eyebrow="Who it is for"
            title={
              <>
                Virtual try on for Coimbatore <span className="accent-serif">retail, from counter to stall.</span>
              </>
            }
            lede="Whether your store is on a busy shopping street in Town Hall or Gandhipuram, in R.S. Puram or inside a mall, start with the business type closest to yours."
          />
          <ul data-reveal-stagger="" className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {SEGMENTS.map(({ icon: Icon, title, body, to }) => (
              <li key={title} data-reveal="" className="flex flex-col gap-4 bg-background p-6 md:p-8">
                <span className="grid size-11 place-items-center rounded-full border border-border">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="t-3">{title}</h3>
                <p className="text-[0.98rem] leading-relaxed text-muted-foreground">{body}</p>
                <Link000 href={to} className="mt-auto font-medium text-foreground">
                  Explore this use
                </Link000>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-sand bg-background py-14 md:py-20" aria-labelledby="coimbatore-plan-title">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            id="coimbatore-plan-title"
            eyebrow="Before your demo"
            title={
              <>
                Three things to <span className="accent-serif">bring along.</span>
              </>
            }
            size="2"
          />
          <ol data-reveal="" className="flex max-w-[58ch] flex-col gap-5 text-[1.02rem] leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">1. A few real products.</strong> Include a difficult one, such as a heavy border or a busy print.
            </li>
            <li>
              <strong className="text-foreground">2. Where it will be used.</strong> Shop floor, website, exhibition stall or a mix.
            </li>
            <li>
              <strong className="text-foreground">3. Your budget questions.</strong> Our guide to{' '}
              <Link000 href="/blog/virtual-try-on-software-price-in-india" className="font-medium text-foreground">
                virtual try on software price in India
              </Link000>{' '}
              lists what to ask, then{' '}
              <Link000 href="/book-a-demo/" className="font-medium text-foreground">
                book a demo
              </Link000>
              .
            </li>
          </ol>
        </div>
      </section>

      <FaqSection faqs={faqFor(PATH)} title="Virtual try on in Coimbatore, answered" />
      <ConversionCard />
    </>
  )
}
