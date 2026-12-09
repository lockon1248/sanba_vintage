import product1 from '../assets/product1.webp'
import product2 from '../assets/product2.webp'
import product3 from '../assets/product3.webp'
import product4 from '../assets/product4.webp'
import product5 from '../assets/product5.webp'
import product6 from '../assets/product6.webp'
import featured1 from '../assets/featured1.webp'
import featured2 from '../assets/featured2.webp'

export const categories = {
  all: 'allProducts',
  outfit: 'vintageOutfits',
  top: 'tops',
  accessory: 'accessories',
} as const

export type Category = keyof typeof categories

export interface ProductTerm {
  name: string
  english?: string
}

type Specification = [label: string, value: string]

export interface Product {
  id: string
  name: string
  description?: string
  tags: ProductTerm[]
  category: Exclude<Category, 'all'>
  price: number
  color?: ProductTerm
  image: string
  specs: Specification[]
  english?: {
    name?: string
    description?: string
    specs?: Specification[]
  }
}

export const catalog: Product[] = [
  {
    id: "P4484608904112", name: "綺夢少女情懷", category: "outfit", price: 900, image: product1,
    tags: [{ name: "古著睡裙", english: "Vintage nightdress" }, { name: "手作蕾絲背心", english: "Handmade lace vest" }],
    specs: [["古著睡裙", "肩不限・胸一面 60・長 101"], ["手作蕾絲背心", "肩不限・胸一面 45・長 59"]],
    english: {
      name: "Daydream Reverie",
      specs: [["Vintage nightdress", "Flexible shoulder fit · Flat bust 60 · Length 101"], ["Handmade lace vest", "Flexible shoulder fit · Flat bust 45 · Length 59"]],
    },
  },
  {
    id: "P4484608904132", name: "草莓牛奶綺夢", category: "outfit", price: 770, image: product2,
    tags: [{ name: "古著睡裙", english: "Vintage nightdress" }, { name: "手作蕾絲背心", english: "Handmade lace vest" }],
    specs: [["古著睡裙", "肩不限・胸一面 60・長 101"], ["手作蕾絲背心", "肩不限・胸一面 45・長 51"]],
    english: {
      name: "Strawberry Milk Reverie",
      specs: [["Vintage nightdress", "Flexible shoulder fit · Flat bust 60 · Length 101"], ["Handmade lace vest", "Flexible shoulder fit · Flat bust 45 · Length 51"]],
    },
  },
  {
    id: "P4484609690161", name: "蕾絲米毛衣", tags: [{ name: "毛衣", english: "Sweater" }], category: "top", price: 870, image: product3,
    specs: [["平量尺寸", "肩不限・胸 51・長 58"]],
    english: { name: "Beige Lace Sweater", specs: [["Flat measurements", "Flexible shoulder fit · Bust 51 · Length 58"]] },
  },
  {
    id: "P4484610239045", name: "古著紫襯衫", tags: [{ name: "襯衫", english: "Shirt" }], category: "top", price: 660, image: product4,
    color: { name: "紫", english: "Purple" },
    specs: [["平量尺寸", "肩 35–39・胸 50・長 50"]],
    english: { name: "Vintage Purple Shirt", specs: [["Flat measurements", "Shoulder 35–39 · Bust 50 · Length 50"]] },
  },
  {
    id: "P4484609077796", name: "小紅帽領巾", tags: [{ name: "領巾", english: "Scarf" }], category: "accessory", price: 250, image: product5,
    specs: [["材質與產地", "棉麻・韓國製"], ["外型", "展開為正方形"]],
    english: { name: "Little Red Riding Hood Scarf", specs: [["Material and origin", "Cotton-linen · Made in Korea"], ["Shape", "Square when unfolded"]] },
  },
  {
    id: "P4484609567574", name: "編織皮帶", tags: [{ name: "皮帶", english: "Belt" }], category: "accessory", price: 490, image: product6,
    specs: [["總長", "105 cm"]],
    english: { name: "Braided Leather Belt", specs: [["Total length", "105 cm"]] },
  }
]

export function productName(product: Product, locale: string) {
  return (locale === 'en' && product.english?.name?.trim()) || product.name
}

export function productTerm(term: ProductTerm, locale: string) {
  return (locale === 'en' && term.english?.trim()) || term.name
}

export function productDetails(product: Product, locale: string) {
  const english = locale === 'en' ? product.english : undefined
  return {
    description: english?.description?.trim() || product.description,
    specs: english?.specs ?? product.specs,
  }
}

const featuredPhotos = [
  { label: 'outfitIllustrationOne', image: featured1 },
  { label: 'outfitIllustrationTwo', image: featured2 },
] as const

export function productPhotos(product: Product) {
  const cover = { label: 'productIllustration', image: product.image } as const
  return product.id === catalog[0]?.id ? [cover, ...featuredPhotos] : [cover]
}

const currency = new Intl.NumberFormat('zh-TW')

export function formatPrice(price: number) {
  return 'NT$ ' + currency.format(price)
}
