"use client"
import Categories from "./Categories"
import CategoriesHeader from "./CategoriesHeader"
import Total from "./Total"

interface Item {
    id: number
    name: string
    description: string
    price: number
    category: string
}
interface Props {
    food: Item[]
}

export default ({ food }: Props) => {

    const categories = [...new Set(food.map((f) => f.category))]

    const groupedFood = categories.reduce((acc, category) => {
        acc[category] = food.filter(f => f.category === category)
        return acc
    }, {} as Record<string, Item[]>)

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
        
            <Total />
        </main>
    )
}