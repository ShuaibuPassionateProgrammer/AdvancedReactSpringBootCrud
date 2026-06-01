import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFoodItems, useDeleteFoodItem } from '../hooks/useFoodItems'
import { useToast } from '../components/Toast'
import { TableSkeleton } from '../components/LoadingSpinner'
import ErrorDisplay from '../components/ErrorDisplay'
import EmptyState from '../components/EmptyState'

export default function FoodList() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [search, setSearch] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const { data: foodItems, isLoading, error, refetch } = useFoodItems()
  const deleteMutation = useDeleteFoodItem()

  const filtered = foodItems?.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = async (id: number, name: string) => {
    setDeletingId(id)
    try {
      await deleteMutation.mutateAsync(id)
      showToast(`"${name}" has been deleted`, 'success')
    } catch {
      showToast('Failed to delete item', 'error')
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) return <TableSkeleton />
  if (error) return <ErrorDisplay message={error.message} onRetry={refetch} />

  if (!foodItems || foodItems.length === 0) {
    return (
      <EmptyState
        title="No food items"
        description="Get started by adding your first food item to the inventory."
        actionLabel="Add Food Item"
        onAction={() => navigate('/foods/new')}
      />
    )
  }

  return (
    <div>
      <div className="sm:flex sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Food Items</h1>
          <p className="mt-1 text-sm text-gray-500">
            A list of all food items in your inventory.
          </p>
        </div>
        <Link
          to="/foods/new"
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Add Food Item
        </Link>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search food items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="block w-full sm:w-72 rounded-lg border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm px-4 py-2.5 outline-none transition-colors"
        />
      </div>

      <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtered?.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {item.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {item.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link
                      to={`/foods/${item.id}/edit`}
                      className="text-indigo-600 hover:text-indigo-900 mr-4 transition-colors"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id, item.name)}
                      disabled={deletingId === item.id}
                      className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      {deletingId === item.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered != null && filtered.length === 0 && (
          <div className="text-center py-10 text-gray-500 text-sm">
            No items match your search.
          </div>
        )}
      </div>
    </div>
  )
}
