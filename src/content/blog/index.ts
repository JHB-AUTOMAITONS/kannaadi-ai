import type { BlogPost } from './types'
import { post as smartRetailSolutionsForFashionStores } from './smart-retail-solutions-for-fashion-stores'
import { post as aiFashionModelGeneratorForEcommerce } from './ai-fashion-model-generator-for-ecommerce'
import { post as aiShoppingAssistantFashionEcommerce } from './ai-shopping-assistant-fashion-ecommerce'
import { post as aiOutfitGeneratorForFashionStores } from './ai-outfit-generator-for-fashion-stores'
import { post as virtualFittingRoomTechnology } from './virtual-fitting-room-technology'
import { post as virtualFittingRoomSoftware } from './virtual-fitting-room-software'
import { post as aiVirtualTryOnKioskFashionRetailStores } from './ai-virtual-try-on-kiosk-fashion-retail-stores'
import { post as aiVirtualTryOnSoftwareVsTraditionalFittingRooms } from './ai-virtual-try-on-software-vs-traditional-fitting-rooms'
import { post as modernizeFashionStoreWithAiTechnology } from './modernize-fashion-store-with-ai-technology'
import { post as virtualTryOnClothesIndia } from './virtual-try-on-clothes-india'
import { post as chooseBestAiVirtualTryOnSoftware } from './choose-best-ai-virtual-try-on-software'
import { post as eyewearVirtualTryOn } from './eyewear-virtual-try-on'
import { post as tryOnClothingVirtually } from './try-on-clothing-virtually'
import { post as aiOutfitGenerator } from './ai-outfit-generator'
import { post as spectaclesVirtualTryOn } from './spectacles-virtual-try-on'
import { post as aiTransformingInStoreShoppingExperience } from './ai-transforming-in-store-shopping-experience'
import { post as virtualTryOnKiosksInStoreCustomerExperience } from './virtual-try-on-kiosks-in-store-customer-experience'
import { post as aiVirtualTryOnSolutionsForBoutiques } from './ai-virtual-try-on-solutions-for-boutiques'
import { post as bestAiVirtualTryOnSoftwareForClothingStores } from './best-ai-virtual-try-on-software-for-clothing-stores'
import { post as aiPoweredFashionExperiences } from './ai-powered-fashion-experiences'
import { post as benefitsAiVirtualTryOnTechnologyFashionRetailers } from './benefits-ai-virtual-try-on-technology-fashion-retailers'
import { post as aiProductPhotographyForClothingBrands } from './ai-product-photography-for-clothing-brands'
import { post as aiPhotoBoothForRetailStores } from './ai-photo-booth-for-retail-stores'
import { post as textileShowroomTechnology } from './textile-showroom-technology'
import { post as interactiveKioskSoftwareForRetailStores } from './interactive-kiosk-software-for-retail-stores'

import { post as aiFashionStylist } from './ai-fashion-stylist'
import { post as aiCustomerExperienceSolutionsFashionRetailers } from './ai-customer-experience-solutions-fashion-retailers'
import { post as digitalJewelleryVisualisation } from './digital-jewellery-visualisation'
import { post as virtualTryOnShoppingMallsInteractiveRetail } from './virtual-try-on-shopping-malls-interactive-retail'
import { post as aiVirtualTryOnFashionEventsExhibitions } from './ai-virtual-try-on-fashion-events-exhibitions'

import { post as virtualTryOnSareeShowrooms } from './virtual-try-on-saree-showrooms'
import { post as virtualTrialRoom } from './virtual-trial-room'
import { post as aiSareeDrapingSoftware } from './ai-saree-draping-software'
import { post as virtualMirrorForClothingStores } from './virtual-mirror-for-clothing-stores'
import { post as virtualTryOnSoftwarePriceInIndia } from './virtual-try-on-software-price-in-india'
import { post as virtualTryOnCompaniesInIndia } from './virtual-try-on-companies-in-india'

export type { BlogPost, Block } from './types'

/**
 * Register new articles here. Order does not matter: the list is sorted newest first.
 * Drafts are exposed only by the dev server; production builds contain published articles exclusively.
 */
const ALL: BlogPost[] = [virtualTryOnCompaniesInIndia, virtualTryOnSoftwarePriceInIndia, virtualMirrorForClothingStores, aiSareeDrapingSoftware, virtualTrialRoom, virtualTryOnSareeShowrooms, aiVirtualTryOnFashionEventsExhibitions, virtualTryOnShoppingMallsInteractiveRetail, digitalJewelleryVisualisation, aiFashionStylist, aiCustomerExperienceSolutionsFashionRetailers, interactiveKioskSoftwareForRetailStores, textileShowroomTechnology, aiPhotoBoothForRetailStores, aiProductPhotographyForClothingBrands, bestAiVirtualTryOnSoftwareForClothingStores, aiVirtualTryOnSolutionsForBoutiques, aiPoweredFashionExperiences, benefitsAiVirtualTryOnTechnologyFashionRetailers, virtualTryOnKiosksInStoreCustomerExperience, spectaclesVirtualTryOn, aiTransformingInStoreShoppingExperience, aiOutfitGenerator, tryOnClothingVirtually, eyewearVirtualTryOn, chooseBestAiVirtualTryOnSoftware, modernizeFashionStoreWithAiTechnology, aiVirtualTryOnSoftwareVsTraditionalFittingRooms, aiVirtualTryOnKioskFashionRetailStores, virtualFittingRoomSoftware, virtualTryOnClothesIndia, virtualFittingRoomTechnology, aiOutfitGeneratorForFashionStores, aiShoppingAssistantFashionEcommerce, aiFashionModelGeneratorForEcommerce, smartRetailSolutionsForFashionStores]

export const BLOG_BASE = '/blog'
export const PAGE_SIZE = 9
const INCLUDE_DRAFTS = import.meta.env.DEV

export const POSTS: BlogPost[] = ALL.filter((p) => p.status === 'published' || INCLUDE_DRAFTS).sort((a, b) =>
  a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : 0,
)

export const postPath = (slug: string) => `${BLOG_BASE}/${slug}`
export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug)
export const postByPath = (path: string) => POSTS.find((p) => postPath(p.slug) === path)

/** Number of listing pages (always ≥ 1; page 1 is /blog, later pages are /blog/page/N). */
export const pageCount = () => Math.max(1, Math.ceil(POSTS.length / PAGE_SIZE))
export const listingPath = (n: number) => (n <= 1 ? BLOG_BASE : `${BLOG_BASE}/page/${n}`)

export const wordCount = (p: BlogPost) =>
  p.blocks
    .flatMap((b) => ('items' in b ? b.items : b.type === 'table' ? b.rows.flat() : b.type === 'image' ? [] : [b.type === 'callout' ? `${b.title} ${b.text}` : b.text]))
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .split(/\s+/)
    .filter(Boolean).length

export const readingMinutes = (p: BlogPost) => Math.max(1, Math.round(wordCount(p) / 200))

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
