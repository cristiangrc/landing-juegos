import express from "express";
import cors from "cors";
import pg from "pg";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();
const app = express();
const port = 3000;

app.use(cors());
app.use(express.static("public"));
app.use(express.json());

const db = new pg.Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

db.connect()
  .then(() => console.log("Conectado a la base de datos"))
  .catch((error) => {
    console.error(" Error al conectarse ", error.message);
    process.exit(1);
  });



app.get("/api/juegos/sincronizar", async (req, res) => {
  try {
    console.log("Obteniendo juegos de RAWG...");
    
    // sincronizar con la api externa
    const response = await axios.get(
      `https://api.rawg.io/api/games?key=${process.env.RAWG_API_KEY}&page_size=20`
    );

    const juegosExternos = response.data.results;

    
    for (let juego of juegosExternos) {
      const { name, background_image, rating, genres, released } = juego;
      const categoria = genres[0]?.name || "General";
      const precio = (Math.random() * (60 - 15) + 15).toFixed(2); // Precio aleatorio

      // Usamos ON CONFLICT para que si el juego ya existe, no lo duplique
      await db.query(
        `INSERT INTO juegos (titulo, descripcion, precio, imagen_url, categoria) 
         VALUES ($1, $2, $3, $4, $5) 
         ON CONFLICT (titulo) DO NOTHING`, 
        [name, `Rating: ${rating}. Lanzado: ${released}`, precio, background_image, categoria]
      );
    }

    res.json({ message: "Base de datos sincronizada con éxito", total: juegosExternos.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al sincronizar con la API externa" });
  }
});




app.get("/api/juegos/buscar", async (req, res) => {
  try {
    const { nombre } = req.query;
    if (!nombre) {
      return res.status(400).json({ error: "Debes ingresar un nombre para buscar" });
    }
    const result = await db.query(
      "SELECT * FROM juegos WHERE titulo ILIKE $1",
      [`%${nombre}%`]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Error en el servidor durante la búsqueda" });
  }
});


app.get("/api/juegos/categorias", async (req, res) => {
  try {
    const result = await db.query("SELECT DISTINCT categoria FROM juegos WHERE categoria IS NOT NULL");
    const lista = result.rows.map((row) => row.categoria);
    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener las categorías" });
  }
});


// Muestra los 4 juegos con mejor rating o los más recientes para la landing
app.get("/api/juegos/destacados", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM juegos ORDER BY id DESC LIMIT 4");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los juegos destacados" });
  }
});


app.get("/api/juegos", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM juegos ORDER BY id ASC");
    if (result.rows.length === 0) {
      return res.status(200).json({ message: "No hay juegos registrados aún" });
    }
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener la lista de juegos" });
  }
});


app.get("/api/juegos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validación para evitar que choquen strings con IDs numéricos
    if (isNaN(id)) {
      return res.status(400).json({ error: "El ID debe ser un número" });
    }

    const result = await db.query("SELECT * FROM juegos WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Juego no encontrado" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/", (req, res) => {
  res.sendFile("index.html", { root: "public" });
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
