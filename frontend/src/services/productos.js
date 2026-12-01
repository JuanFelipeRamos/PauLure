import api from './axios'

export const obtenerProductos = async () => {
    try {
        const { data } = await api.get("/productos/", {
            params: {
                ordering: "-fecha_creacion"
            }
        })

        return data
    } catch (error) {
        console.log("error al obtener los productos por fecha de creación más reciente: ", error)
    }
}

export const obtenerProductosPorCategoria = async (categoria) => {
    try {
        const { data } = await api.get("/productos/", {
            params: {
                categoria: categoria
            }
        })

        return data
    } catch (error) {
        console.log("error al obtener los productos categoría: ", error)
    }
}
