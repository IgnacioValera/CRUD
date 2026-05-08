import { useEffect, useState } from "react";

const estadoInicial = {
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria: "",
};

function ProductoForm({ onGuardar, productoEditando, cancelarEdicion }) {
    const [form, setForm] = useState(estadoInicial);

    useEffect(() => {
        if (productoEditando) {
            setForm({
                nombre: productoEditando.nombre,
                descripcion: productoEditando.descripcion,
                precio: productoEditando.precio,
                stock: productoEditando.stock,
                categoria: productoEditando.categoria,
            });
        } else {
            setForm(estadoInicial);
        }
    }, [productoEditando]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const producto = {
            ...form,
            precio: Number(form.precio),
            stock: Number(form.stock),
        };

        onGuardar(producto);
        setForm(estadoInicial);
    };

    return (
        <div className="card shadow-sm mb-4">
            <div className="card-body">
                <h3 className="card-title mb-3">
                    {productoEditando ? "Editar producto" : "Registrar producto"}
                </h3>

                <form onSubmit={handleSubmit}>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Nombre</label>
                            <input
                                type="text"
                                name="nombre"
                                className="form-control"
                                value={form.nombre}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Categoría</label>
                            <input
                                type="text"
                                name="categoria"
                                className="form-control"
                                value={form.categoria}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Precio</label>
                            <input
                                type="number"
                                name="precio"
                                className="form-control"
                                value={form.precio}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Stock</label>
                            <input
                                type="number"
                                name="stock"
                                className="form-control"
                                value={form.stock}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>

                        <div className="col-12 mb-3">
                            <label className="form-label">Descripción</label>
                            <textarea
                                name="descripcion"
                                className="form-control"
                                value={form.descripcion}
                                onChange={handleChange}
                                rows="3"
                                required
                            />
                        </div>
                    </div>

                    <button className="btn btn-primary me-2" type="submit">
                        {productoEditando ? "Actualizar" : "Guardar"}
                    </button>

                    {productoEditando && (
                        <button
                            className="btn btn-secondary"
                            type="button"
                            onClick={cancelarEdicion}
                        >
                            Cancelar
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}

export default ProductoForm;