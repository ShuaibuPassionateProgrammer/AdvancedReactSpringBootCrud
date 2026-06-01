import type { FoodItem, FoodItemFormData } from '../types'

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL || '/api'}/foods`

export async function getAllFoodItems(): Promise<FoodItem[]> {
  const response = await fetch(BASE_URL)
  if (!response.ok) throw new Error('Failed to fetch food items')
  return response.json()
}

export async function getFoodItemById(id: number): Promise<FoodItem> {
  const response = await fetch(`${BASE_URL}/${id}`)
  if (!response.ok) throw new Error('Failed to fetch food item')
  const data = await response.json()
  if (!data) throw new Error('Food item not found')
  return data
}

export async function createFoodItem(data: FoodItemFormData): Promise<FoodItem> {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Failed to create food item')
  return response.json()
}

export async function updateFoodItem(id: number, data: FoodItemFormData): Promise<FoodItem> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error('Failed to update food item')
  const result = await response.json()
  if (!result) throw new Error('Food item not found')
  return result
}

export async function deleteFoodItem(id: number): Promise<void> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) throw new Error('Failed to delete food item')
}
