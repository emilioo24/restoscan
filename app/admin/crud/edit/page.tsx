import { Button } from "@/components/ui/button"

export default () => {
    return (
        <div>
            <form className="pt-10 mx-[40%]" onSubmit={handleSubmit}>
            <h1>Agrega items a tu Menú</h1>
            <br />

            <label htmlFor="name">Nombre</label>
            <br />
            <input
                className="w-full p-2 rounded-xl" 
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <br />

            
            <label htmlFor="description">Descripción</label>
            <br />
            <textarea 
                className="w-full p-2 rounded-xl resize-none"
                id="description" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
            ></textarea>
            <br />
            
            <label htmlFor="price">Precio</label>
            <br />
            <input 
                className="w-full p-2 rounded-xl"
                id="price"
                value={price}
                type="number"
                step={0.01}
                min={0}
                onChange={(e) => setPrice(parseFloat(e.target.value))}
                required
            />
            <br />
            
            <label htmlFor="category">Categoría</label>
            <br />
            <input 
                className="w-full p-2 rounded-xl"
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                />
            <br />
            <br />
            <div className="text-center">
                <Button className="bg-gray-600" type="submit">Añadir item</Button>
            </div>
        </form>
        </div>
    )
}