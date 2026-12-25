import api from './axios'

export const obtenerProductos = async (params = {}) => {
    try {
        const { data } = await api.get("/productos/", { params })

        return data
    } catch (error) {
        console.log("error al obtener el/los productos: ", error)
    }
}

export const obtenerProductoId = async (id) => {
    try {
        const { data } = await api.get(`/productos/${id}/`)

        return data
    } catch (error) {
        console.log("error al obtener el producto por id: ", error)
    }
}
