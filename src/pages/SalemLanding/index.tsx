import { Gem, Glasses, Shirt, Store, Scissors, MonitorSmartphone, MessageCircle, Sparkles } from 'lucide-react'
import { ConversionCard } from '@/components/sections/ConversionCard'
import { FaqSection } from '@/components/sections/FaqSection'
import { IndustryHero } from '@/components/sections/IndustryHero'
import { Pillars } from '@/components/sections/Pillars'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Link000 } from '@/components/ui/skiper-ui/skiper40'
import { faqFor } from '@/data/faqs'

const PATH = '/virtual-try-on-salem/'

const SEGMENTS = [
  { icon: Shirt, title: 'Saree & textile showrooms', body: 'Preview colour, border and pallu on the shopper before a saree is unfolded.', to: '/for-businesses/saree-ethnic-stores/' },
  { icon: Gem, title: 'Jewellers', body: 'Let customers see necklaces and earrings on themselves before pieces come out of the case.', to: '/for-businesses/jewellery-stores/' },
  { icon: Store, title: 'Fashion stores', body: 'A digital fitting room for the shop floor and your online catalogue.', to: '/for-businesses/fashion-stores/' },
  { icon: Scissors, title: 'Boutiques & bridal', body: 'Support your stylists with a curated, explorable collection.', to: '/for-businesses/boutiques/' },
  { icon: Glasses, title: 'Optical shops', body: 'Compare frames on your own face at the counter or on your website.', to: '/for-businesses/eyewear-stores/' },
]

/** /virtual-try-on-salem/ — local landing page. Primary: "virtual try on in Salem". */
export default function SalemLanding() {
  return (
    <>
      <IndustryHero
        path={PATH}
        slug="saree-ethnic-stores"
        theme="dark"
        shape="tall"
        focal="object-[50%_50%]"
        eyebrow="Salem, Tamil Nadu"
        title={
          <>
            Virtual try on in Salem for showrooms that want customers to <span className="accent-serif">see it on them.</span>
          </>
        }
        intro="Virtual try on in Salem lets your customers preview a saree, outfit, jewellery piece or pair of frames on themselves, on a kiosk in your shop or on your website. Shoppers narrow down their choices first, so your team spends time on the pieces customers actually want to see."
        secondary={{ to: '/features/#ai-virtual-try-on', label: 'How try-on works' }}
      />

      <Pillars
        id="salem-values"
        eyebrow="Why Salem retailers"
        title={
          <>
            Big choice, busy floor, <span className="accent-serif">fewer unfoldings.</span>
          </>
        }
        lede="Salem shoppers are used to seeing a lot before they decide. Virtual try on helps them compare more, while your staff handle less."
        items={[
          { icon: Sparkles, title: 'Preview before you pull', body: 'Customers see the look on themselves first, so fewer sarees, outfits or pieces need to be brought out and put back.' },
          { icon: MessageCircle, title: 'Your advice still leads', body: 'The screen starts the conversation; your team still guides, measures and closes. It complements the trial room rather than replacing it.' },
          { icon: MonitorSmartphone, title: 'In the shop and online', body: 'One try-on for a showroom kiosk and your website, so customers get the same experience wherever they start.' },
        ]}
      />

      <section className="section" aria-labelledby="salem-who-title">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <SectionHeading
            id="salem-who-title"
            eyebrow="Who it is for"
            title={
              <>
                Virtual try on for every kind of <span className="accent-serif">Salem store.</span>
              </>
            }
            lede="Salem’s markets run from textile and saree showrooms to jewellers and fashion stores. Pick your business type to see the experience built for it."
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
                  See how it works
                </Link000>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="theme-sand bg-background py-14 md:py-20" aria-labelledby="salem-how-title">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionHeading
            id="salem-how-title"
            eyebrow="How it works"
            title={
              <>
                From demo to your <span className="accent-serif">shop floor.</span>
              </>
            }
            size="2"
          />
          <ol data-reveal="" className="flex max-w-[58ch] flex-col gap-5 text-[1.02rem] leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">1. Book a demo.</strong> We show virtual try on working with pieces like yours.
            </li>
            <li>
              <strong className="text-foreground">2. Choose a starting range.</strong> A focused collection or category is enough to begin; scope and placement are agreed with you.
            </li>
            <li>
              <strong className="text-foreground">3. Go live in store or online.</strong> A kiosk or screen on the shop floor, your website, or both. See the{' '}
              <Link000 href="/features/#kiosk-experience" className="font-medium text-foreground">
                kiosk experience
              </Link000>{' '}
              and{' '}
              <Link000 href="/use-cases/" className="font-medium text-foreground">
                virtual try on for ecommerce
              </Link000>
              .
            </li>
          </ol>
        </div>
      </section>

      <FaqSection faqs={faqFor(PATH)} title="Virtual try on in Salem, answered" />
      <ConversionCard />
    </>
  )
}
