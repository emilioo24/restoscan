import { Suspense } from "react"

export default ({ children }: { children: React.ReactNode }) => {
    return (
        <Suspense fallback={<div>Cargando...</div>}>
            {children}
        </Suspense>
    )
}