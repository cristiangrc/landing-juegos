Aplicación web para  mostrar un catálogo de videojuegos, sincronizada con la API externa de RAWG. Permite buscar juegos, filtrar por categorías y visualizar detalles de cada título.


## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web para Node.js
- **PostgreSQL** - Base de datos relacional
- **pg** - Cliente PostgreSQL para Node.js
- **Axios** - Cliente HTTP para consumir API externa
- **dotenv** - Manejo de variables de entorno

### Frontend
- **React.js** - Biblioteca para construir interfaces de usuario
- **React-Bootstrap** - Componentes Bootstrap para React
- **React Router DOM** - Navegación entre páginas
- **Axios** - Consumo de API propia

base de datos en postgres
CREATE TABLE juegos (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(50) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) DEFAULT 0.00,
    imagen_url TEXT,
    categoria VARCHAR(50)
);

