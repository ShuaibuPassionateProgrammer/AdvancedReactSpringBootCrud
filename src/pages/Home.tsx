import { Link } from 'react-router-dom'
import { useFoodItems } from '../hooks/useFoodItems'

export default function Home() {
  const { data: foodItems, isLoading } = useFoodItems()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your food inventory</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Total Items</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {isLoading ? (
              <span className="inline-block w-12 h-8 bg-gray-200 rounded animate-pulse" />
            ) : (
              foodItems?.length ?? 0
            )}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Status</h3>
          {isLoading ? (
            <p className="mt-2 text-sm text-gray-400">Loading...</p>
          ) : (
            <p className="mt-2 text-sm text-gray-600">
              {foodItems && foodItems.length > 0
                ? `${foodItems.length} item${foodItems.length === 1 ? '' : 's'} in inventory`
                : 'No items yet'}
            </p>
          )}
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Quick Action</h3>
          <Link
            to="/foods/new"
            className="mt-3 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Add new item &rarr;
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/foods"
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          View Food Items
        </Link>
        <Link
          to="/foods/new"
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          Add New Item
        </Link>
      </div>
    </div>
  )
}
