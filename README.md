# Professional Blog API

Un API REST completo para gestión de blog con interfaz web responsiva construido con Node.js y Express.js.

## 🚀 Características

- **API REST completa** para gestión de posts de blog (CRUD)
- **Interfaz web responsiva** con EJS templates
- **Arquitectura limpia** con separación de responsabilidades
- **Validación de datos** de entrada
- **Manejo profesional de errores**
- **Diseño moderno** y responsive

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Frontend**: EJS Templates, HTML5, CSS3
- **HTTP Client**: Axios
- **Parsing**: Body-parser

## 📋 Prerrequisitos

- Node.js (versión 14.0.0 o superior)
- npm o yarn

## 🔧 Instalación

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/Santiago-Rivera/Blog-Api-Proyect.git
   cd Blog-Api-Proyect
   ```

2. **Instala las dependencias**

   ```bash
   npm install
   ```

## 🚀 Uso

### Ejecutar el proyecto completo

1. **Iniciar el servidor API** (Puerto 4000):

   ```bash
   npm run api
   ```

2. **En otra terminal, iniciar el servidor web** (Puerto 3000):

   ```bash
   npm start
   ```

3. **Abrir el navegador** en: `http://localhost:3000`

### Scripts disponibles

- `npm start` - Inicia el servidor web frontend
- `npm run api` - Inicia el servidor API backend
- `npm run dev` - Inicia el servidor web en modo desarrollo
- `npm run dev:api` - Inicia el servidor API en modo desarrollo

## 📚 API Endpoints

### Posts

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/posts` | Obtener todos los posts |
| GET | `/posts/:id` | Obtener un post por ID |
| POST | `/posts` | Crear un nuevo post |
| PATCH | `/posts/:id` | Actualizar un post parcialmente |
| DELETE | `/posts/:id` | Eliminar un post |

### Ejemplo de uso

```javascript
// Obtener todos los posts
GET http://localhost:4000/posts

// Crear un nuevo post
POST http://localhost:4000/posts
Content-Type: application/json

{
  "title": "Mi nuevo post",
  "content": "Contenido del post...",
  "author": "Santiago Rivera"
}
```

## 🏗️ Estructura del Proyecto

Blog-Api-Proyect/
├── public/
│   └── styles/
│       └── main.css          # Estilos CSS
├── views/
│   ├── index.ejs            # Página principal
│   └── modify.ejs           # Página de edición/creación
├── index.js                 # Servidor API (puerto 4000)
├── server.js                # Servidor web (puerto 3000)
├── package.json
└── README.md

## 🎨 Características de la Interfaz

- **Diseño responsive** que se adapta a diferentes dispositivos
- **Interfaz limpia y moderna** con colores profesionales
- **Formularios intuitivos** para crear y editar posts
- **Navegación fluida** entre páginas
- **Botones de acción claramente identificados**

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: Amazing Feature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está licenciado bajo la licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👤 Autor

***Santiago Rivera***

- GitHub: [@Santiago-Rivera](https://github.com/Santiago-Rivera)

- Email: (mailto:santiago.rivera@example.com)

## 🙏 Agradecimientos

- Express.js por el excelente framework web
- EJS por el sistema de templates
- Axios por el cliente HTTP

---

⭐ ¡Dale una estrella al proyecto si te ha sido útil!
