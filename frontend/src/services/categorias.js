import api from './axios'

// para obtener todas las categorías
export const obtenerCategorias = async () => {
    try {
        const { data } = await api.get("/categorias/")

        return data
    } catch (error) {
        console.log("error al obtener las categorías: ", error)
    }
}

// para obtener una categoría por su id
export const obtenerCategoriaPorId = async (id) => {
    try {
        const { data } = await api.get(`/categorias/${id}`)

        return data
    } catch (error) {
        console.log("error al obtener las categorías: ", error)
    }
}
