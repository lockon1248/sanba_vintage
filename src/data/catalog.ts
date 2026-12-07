import product1 from '../assets/product1.webp'
import product2 from '../assets/product2.webp'
import product3 from '../assets/product3.webp'
import product4 from '../assets/product4.webp'
import product5 from '../assets/product5.webp'
import product6 from '../assets/product6.webp'
import featured1 from '../assets/featured1.webp'
import featured2 from '../assets/featured2.webp'

export const categories = {
  all: '全部商品',
  outfit: '古著穿搭',
  top: '上衣',
  accessory: '配件',
} as const

export type Category = keyof typeof categories

export interface Product {
  id: string
  name: string
  tags: string[]
  category: Exclude<Category, 'all'>
  price: number
  color?: string
  image: string
  specs: [label: string, value: string][]
}

export const catalog: Product[] = [
  {
    id: "P4484608904112", name: "綺夢少女情懷", tags: ["古著睡裙", "手作蕾絲背心"], category: "outfit", price: 900, image: product1,
    specs: [["古著睡裙", "肩不限・胸一面 60・長 101"], ["手作蕾絲背心", "肩不限・胸一面 45・長 59"]]
  },
  {
    id: "P4484608904132", name: "草莓牛奶綺夢", tags: ["古著睡裙", "手作蕾絲背心"], category: "outfit", price: 770, image: product2,
    specs: [["古著睡裙", "肩不限・胸一面 60・長 101"], ["手作蕾絲背心", "肩不限・胸一面 45・長 51"]]
  },
  {
    id: "P4484609690161", name: "蕾絲米毛衣", tags: ["毛衣"], category: "top", price: 870, image: product3,
    specs: [["平量尺寸", "肩不限・胸 51・長 58"]]
  },
  {
    id: "P4484610239045", name: "古著紫襯衫", tags: ["襯衫"], category: "top", price: 660, color: "紫", image: product4,
    specs: [["平量尺寸", "肩 35–39・胸 50・長 50"]]
  },
  {
    id: "P4484609077796", name: "小紅帽領巾", tags: ["領巾"], category: "accessory", price: 250, image: product5,
    specs: [["材質與產地", "棉麻・韓國製"], ["外型", "展開為正方形"]]
  },
  {
    id: "P4484609567574", name: "編織皮帶", tags: ["皮帶"], category: "accessory", price: 490, image: product6,
    specs: [["總長", "105 cm"]]
  }
]

const featuredPhotos = [
  { name: "穿搭示意一", image: featured1 },
  { name: "穿搭示意二", image: featured2 }
]

export function productPhotos(product: Product) {
  const cover = { name: '商品示意', image: product.image }
  return product.id === catalog[0]?.id ? [cover, ...featuredPhotos] : [cover]
}

const currency = new Intl.NumberFormat('zh-TW')

export function formatPrice(price: number) {
  return 'NT$ ' + currency.format(price)
}
