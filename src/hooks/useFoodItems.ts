import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { FoodItem, FoodItemFormData } from '../types'
import {
  getAllFoodItems,
  getFoodItemById,
  createFoodItem,
  updateFoodItem,
  deleteFoodItem,
} from '../services/api'

export function useFoodItems() {
  return useQuery<FoodItem[], Error>({
    queryKey: ['foodItems'],
    queryFn: getAllFoodItems,
  })
}

export function useFoodItem(id: number | undefined) {
  return useQuery<FoodItem, Error>({
    queryKey: ['foodItem', id],
    queryFn: () => getFoodItemById(id!),
    enabled: id != null,
  })
}

export function useCreateFoodItem() {
  const queryClient = useQueryClient()
  return useMutation<FoodItem, Error, FoodItemFormData>({
    mutationFn: createFoodItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foodItems'] })
    },
  })
}

export function useUpdateFoodItem() {
  const queryClient = useQueryClient()
  return useMutation<FoodItem, Error, { id: number; data: FoodItemFormData }>({
    mutationFn: ({ id, data }) => updateFoodItem(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foodItems'] })
    },
  })
}

export function useDeleteFoodItem() {
  const queryClient = useQueryClient()
  return useMutation<void, Error, number>({
    mutationFn: deleteFoodItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foodItems'] })
    },
  })
}
