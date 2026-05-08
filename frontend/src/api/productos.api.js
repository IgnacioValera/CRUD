import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/productos/";

export const obtenerProductos = () => {
    return axios.get(API_URL);
};

export const crearProducto = (producto) => {
    return axios.post(API_URL, producto);
};

export const actualizarProducto = (id, producto) => {
    return axios.put(`${API_URL}${id}/`, producto);
};

export const eliminarProducto = (id) => {
    return axios.delete(`${API_URL}${id}/`);
};