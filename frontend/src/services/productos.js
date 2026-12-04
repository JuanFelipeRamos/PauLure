import api from './axios'

export const obtenerProductos = async (params = {}) => {
    try {
        const { data } = await api.get("/productos/", { params })

        return data
    } catch (error) {
        console.log("error al obtener el/los productos: ", error)
    }
}
