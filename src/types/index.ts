export interface FoodItem {
  id: number
  name: string
  price: string
}

export type FoodItemFormData = Omit<FoodItem, 'id'>
