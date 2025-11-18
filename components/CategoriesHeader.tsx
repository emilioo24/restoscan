interface CategoriesHeaderProps {
    categories: string[]
    handleSelector: (category: string) => void
}

export default ({ categories, handleSelector }: CategoriesHeaderProps) => {
    return (
        <div>
            <ul className="flex justify-between">
                {
                    categories.map((category) => (
                        <li key={category} className="uppercase cursor-pointer" onClick={() => handleSelector(category)}>
                            {category}
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}