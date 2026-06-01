import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import FoodList from './pages/FoodList'
import FoodForm from './pages/FoodForm'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/foods" element={<FoodList />} />
        <Route path="/foods/new" element={<FoodForm />} />
        <Route path="/foods/:id/edit" element={<FoodForm />} />
      </Route>
    </Routes>
  )
}
