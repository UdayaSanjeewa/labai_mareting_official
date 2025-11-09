// types/deal.ts or directly in the component file

export interface DealPack {
  size: number
  price: number
}

export interface Deal {
  id: number
  name: string
  description: string
  image: string[] // or string if only one image
  sold: number
  ingredients: string
  medicalValues: string
  rating: number
  category: string
  packs: DealPack[]
}
