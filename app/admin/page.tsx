import Link from "next/link"
export default () => {
    return (
        <div>
            <h1 className="p-2 text-xl">Admin</h1>
            <Link href={"/admin/crud"}>Productos</Link>
            <Link href={"/admin/kitchen"}>Cocina</Link>
        </div>
    )
}