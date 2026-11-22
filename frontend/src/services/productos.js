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