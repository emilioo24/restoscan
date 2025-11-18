"use client"
import Categories from "./Categories"
import CategoriesHeader from "./CategoriesHeader"

interface FoodItem {
    id: string | number
    name: string
    description: string
    price: number
    category: string
}
interface MenuProps {
    food: FoodItem[]
}

export default ({ food }: MenuProps) => {

    const categories = [...new Set(food.map((f) => f.category))]

    const groupedFood = categories.reduce((acc, category) => {
        acc[category] = food.filter(f => f.category === category)
        return acc
    }, {} as Record<string, FoodItem[]>)

    const handleSelector = (selection: string) => {
        const target = document.querySelector(`.${selection}`)
        if (target) target.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <main className="mx-[25%]">
            <CategoriesHeader categories={categories} handleSelector={handleSelector} />            

            <br />

            {categories.map(category => (
                <Categories
                    key={category}
                    title={category}
                    food={groupedFood[category]}
                />
            ))}
        
            <div className="flex justify-between mt-10">
                <h1 className="text-xl">Total</h1>
            </div>
        </main>
    )
}