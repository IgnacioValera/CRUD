import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import ProductoForm from "./components/ProductoForm";
import ProductoList from "./components/ProductoList";

import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "./api/productos.api";

import "./App.css";

function App() {
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);

  const cargarProductos = async () => {
    try {
      const respuesta = await obtenerProductos();
      setProductos(respuesta.data);
    } catch (error) {
      console.error(error);
      toast.error("Error al cargar los productos");
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const guardarProducto = async (producto) => {
    try {
      if (productoEditando) {
        await actualizarProducto(productoEditando.id, producto);
        toast.success("Producto actualizado correctamente");
      } else {
        await crearProducto(producto);
        toast.success("Producto registrado correctamente");
      }

      setProductoEditando(null);
      cargarProductos();
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el producto");
    }
  };

  const editarProducto = (producto) => {
    setProductoEditando(producto);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const borrarProducto = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este producto?"
    );

    if (!confirmar) return;

    try {
      await eliminarProducto(id);
      toast.success("Producto eliminado correctamente");
      cargarProductos();
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el producto");
    }
  };

  const cancelarEdicion = () => {
    setProductoEditando(null);
  };

  return (
    <div className="app">
      <Toaster position="top-right" />

      <div className="container py-5">
        <div className="text-center mb-4">
          <h1>CRUD de Productos</h1>
          <p className="text-muted">
            Aplicación web desarrollada con Django, React y SQLite
          </p>
        </div>

        <ProductoForm
          onGuardar={guardarProducto}
          productoEditando={productoEditando}
          cancelarEdicion={cancelarEdicion}
        />

        <ProductoList
          productos={productos}
          onEditar={editarProducto}
          onEliminar={borrarProducto}
        />
      </div>
    </div>
  );
}

export default App;