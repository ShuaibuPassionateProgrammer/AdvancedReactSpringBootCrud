import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useFoodItem, useCreateFoodItem, useUpdateFoodItem } from '../hooks/useFoodItems'
import { useToast } from '../components/Toast'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorDisplay from '../components/ErrorDisplay'
import type { FoodItemFormData } from '../types'

export default function FoodForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = id != null

  const {
    data: foodItem,
    isLoading: isLoadingItem,
    error: loadError,
  } = useFoodItem(isEdit ? Number(id) : undefined)
  const { showToast } = useToast()
  const createMutation = useCreateFoodItem()
  const updateMutation = useUpdateFoodItem()

  const [formData, setFormData] = useState<FoodItemFormData>({ name: '', price: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof FoodItemFormData, string>>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (foodItem && !initialized.current) {
      setFormData({ name: foodItem.name, price: foodItem.price })
      initialized.current = true
    }
  }, [foodItem])

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FoodItemFormData, string>> = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Name must be 100 characters or less'
    }
    if (!formData.price.trim()) {
      newErrors.price = 'Price is required'
    } else if (isNaN(Number(formData.price))) {
      newErrors.price = 'Price must be a valid number'
    } else if (Number(formData.price) < 0) {
      newErrors.price = 'Price must be a positive number'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!validate()) return

    try {
      if (isEdit && id) {
        await updateMutation.mutateAsync({ id: Number(id), data: formData })
        showToast(`"${formData.name}" has been updated`)
      } else {
        await createMutation.mutateAsync(formData)
        showToast(`"${formData.name}" has been created`)
      }
      navigate('/foods')
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'An unexpected error occurred')
      showToast(
        isEdit ? 'Failed to update item' : 'Failed to create item',
        'error',
      )
    }
  }

  const isPending = createMutation.isPending || updateMutation.isPending

  if (isEdit && isLoadingItem) return <LoadingSpinner />
  if (isEdit && loadError) return <ErrorDisplay message={loadError.message} />

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEdit ? 'Edit Food Item' : 'Add Food Item'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {isEdit
            ? 'Update the details of your food item.'
            : 'Enter the details of your new food item.'}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-sm border border-gray-200 rounded-xl p-6 max-w-lg"
        noValidate
      >
        <div className="mb-5">
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Name
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            className={`block w-full rounded-lg shadow-sm text-sm px-4 py-2.5 border outline-none transition-colors focus:ring-1 ${
              errors.name
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
            }`}
            placeholder="e.g. Margherita Pizza"
          />
          {errors.name && (
            <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1.5">
            Price
          </label>
          <input
            id="price"
            type="text"
            value={formData.price}
            onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
            className={`block w-full rounded-lg shadow-sm text-sm px-4 py-2.5 border outline-none transition-colors focus:ring-1 ${
              errors.price
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
            }`}
            placeholder="e.g. 12.99"
          />
          {errors.price && (
            <p className="mt-1.5 text-sm text-red-600">{errors.price}</p>
          )}
        </div>

        {submitError && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">{submitError}</p>
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isPending ? 'Saving...' : isEdit ? 'Update Item' : 'Create Item'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/foods')}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
