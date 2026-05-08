# Nombre del proyecto

CRUD de Productos con Django y React

# Descripción

Este proyecto es una aplicación web tipo CRUD que permite gestionar productos.  
El sistema permite registrar, consultar, editar y eliminar productos desde una interfaz web sencilla y funcional.

El backend fue desarrollado con Django y Django REST Framework, utilizando SQLite como base de datos.  
El frontend fue desarrollado con React y se comunica con el backend mediante peticiones HTTP usando Axios.

El objetivo del proyecto es demostrar el funcionamiento básico de una aplicación web con operaciones CRUD: crear, consultar, editar y eliminar registros.

# Tecnologías utilizadas

## Backend

- Python
- Django
- Django REST Framework
- SQLite
- django-cors-headers

## Frontend

- React
- Vite
- JavaScript
- Axios
- Bootstrap
- React Hot Toast

## Herramientas

- Visual Studio Code
- Git
- GitHub

# Funcionalidades

La aplicación permite realizar las siguientes acciones:

- Registrar nuevos productos.
- Consultar la lista de productos registrados.
- Editar productos existentes.
- Eliminar productos.
- Mostrar los productos en una tabla.
- Mostrar mensajes de confirmación cuando se registra, actualiza o elimina un producto.

La entidad principal del sistema es **Producto**.

Cada producto contiene los siguientes campos:

- Nombre
- Descripción
- Precio
- Stock
- Categoría

# Instrucciones para ejecutar el proyecto

## 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd crud-productos-django-react
```

Reemplazar `URL_DEL_REPOSITORIO` por la liga real del repositorio en GitHub.

---

## 2. Ejecutar el backend

Entrar a la carpeta del backend:

```bash
cd backend
```

Crear un entorno virtual:

```bash
python -m venv venv
```

Activar el entorno virtual en Windows:

```bash
venv\Scripts\activate
```

Instalar las dependencias:

```bash
pip install -r requirements.txt
```

En caso de no tener el archivo `requirements.txt`, instalar manualmente:

```bash
pip install django djangorestframework django-cors-headers
```

Aplicar migraciones:

```bash
python manage.py makemigrations
python manage.py migrate
```

Ejecutar el servidor de Django:

```bash
python manage.py runserver
```

El backend estará disponible en:

```txt
http://127.0.0.1:8000/
```

La API de productos estará disponible en:

```txt
http://127.0.0.1:8000/api/productos/
```

---

## 3. Ejecutar el frontend

Abrir otra terminal y entrar a la carpeta del frontend:

```bash
cd frontend
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el servidor de React:

```bash
npm run dev
```

El frontend estará disponible en:

```txt
http://localhost:5173/
```

# Evidencias o capturas de pantalla

## Pantalla principal

![Pantalla principal](screenshots/screenshot1.png)

## Registro de producto

![Pantalla principal](screenshots/screenshot2.png)

## Lista de productos

![Pantalla principal](screenshots/screenshot3.png)

## Edición de producto

![Pantalla principal](screenshots/screenshot4.png)

## Eliminación de producto

![Pantalla principal](screenshots/screenshot5.png)

# Indicación de si se usó IA y para qué

Sí se utilizó inteligencia artificial como apoyo para el desarrollo del proyecto.

La IA fue utilizada para:

- Definir la estructura general del proyecto.
- Generar una guía base para configurar Django y React.
- Apoyar en la creación del modelo, serializer, vistas y rutas del backend.
- Apoyar en la creación de la interfaz del frontend.
- Apoyar en la conexión entre React y Django mediante Axios.
- Redactar y organizar el archivo README.md.

El código fue revisado y adaptado para cumplir con los requisitos solicitados en la actividad.  
El estudiante debe poder explicar el funcionamiento general del proyecto, incluyendo la separación entre backend y frontend, el uso de la API REST y las operaciones CRUD sobre la entidad Producto.