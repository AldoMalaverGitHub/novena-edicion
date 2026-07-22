# spec.md

# Especificación Funcional y Técnica
## Aplicación de Gestión de Notas

---

# 1. Resumen

## Objetivo

Desarrollar una aplicación web donde los usuarios autenticados puedan crear, administrar y compartir notas utilizando un editor de texto enriquecido.

Cada nota será almacenada como contenido JSON generado por TipTap dentro de una base de datos SQLite.

La aplicación priorizará simplicidad, rapidez y rendimiento utilizando Bun como runtime.

---

# 2. Stack Tecnológico

| Componente | Tecnología |
|------------|------------|
| Framework | Next.js |
| Runtime | Bun |
| Lenguaje | TypeScript |
| Estilos | TailwindCSS |
| Autenticación | better-auth |
| Editor Rich Text | TipTap |
| Base de datos | SQLite |
| Cliente BD | Bun SQLite |
| Acceso a datos | Raw SQL |
| Formato de almacenamiento | JSON |

---

# 3. Objetivos Funcionales

Los usuarios autenticados podrán:

- Registrarse
- Iniciar sesión
- Cerrar sesión
- Crear notas
- Editar notas
- Eliminar notas
- Visualizar todas sus notas
- Visualizar una nota específica
- Compartir una nota públicamente
- Dejar de compartir una nota

Los usuarios no autenticados únicamente podrán visualizar notas públicas mediante un enlace compartido.

---

# 4. Funcionalidades

## 4.1 Autenticación

La autenticación será implementada utilizando **better-auth**.

Debe soportar:

- Registro de usuario
- Inicio de sesión
- Cierre de sesión
- Gestión de sesión
- Protección de rutas privadas

---

## 4.2 Gestión de Notas

Cada usuario únicamente podrá administrar sus propias notas.

Operaciones disponibles:

### Crear nota

El usuario podrá crear una nueva nota utilizando TipTap.

Una nota nueva contendrá:

- título (opcional)
- contenido
- fecha de creación
- fecha de actualización
- estado de publicación

---

### Visualizar notas

El usuario visualizará un listado de todas sus notas.

Cada tarjeta mostrará:

- título
- fecha de actualización
- estado

Estados:

- Privada
- Pública

---

### Actualizar nota

El usuario podrá editar:

- título
- contenido
- estado público

La fecha de actualización deberá modificarse automáticamente.

---

### Eliminar nota

El usuario podrá eliminar permanentemente una nota.

Se solicitará confirmación antes de eliminar.

---

## 4.3 Compartir notas

Cada nota podrá ser:

- privada
- pública

Cuando una nota sea pública:

- será accesible mediante una URL pública
- no requerirá autenticación

Ejemplo:

```
/share/{publicId}
```

El usuario podrá dejar de compartir una nota en cualquier momento.

---

# 5. Editor de Texto

Se utilizará **TipTap**.

Debe incluir las siguientes herramientas.

## Texto

- Párrafo normal

## Encabezados

- Heading 1
- Heading 2
- Heading 3

## Formato

- Negrita
- Cursiva

## Código

- Código inline
- Bloques de código

## Listas

- Lista con viñetas

## Separadores

- Línea horizontal

---

# 6. Modelo de Datos

## Tabla users

| Campo | Tipo |
|--------|------|
| id | TEXT |
| email | TEXT |
| password_hash | TEXT |
| created_at | DATETIME |

---

## Tabla notes

| Campo | Tipo |
|--------|------|
| id | TEXT |
| user_id | TEXT |
| title | TEXT |
| content_json | TEXT |
| is_public | INTEGER |
| public_id | TEXT |
| created_at | DATETIME |
| updated_at | DATETIME |

---

# 7. Almacenamiento

El contenido del editor será almacenado exactamente como el JSON generado por TipTap.

Ejemplo:

```json
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Hola mundo"
        }
      ]
    }
  ]
}
```

El JSON será almacenado como texto dentro de SQLite.

---

# 8. Acceso a Datos

No se utilizará ORM.

Se utilizará exclusivamente:

- Bun SQLite
- Raw SQL

Ejemplo:

```sql
SELECT *
FROM notes
WHERE user_id = ?;
```

---

# 9. Estructura de Carpetas

```
app/
components/
features/
    notes/
    auth/
lib/
db/
styles/
public/
```

---

# 10. Rutas

## Públicas

```
/
```

Página principal.

```
/login
```

Inicio de sesión.

```
/register
```

Registro.

```
/share/[publicId]
```

Visualización pública de una nota.

---

## Privadas

```
/dashboard
```

Listado de notas.

```
/notes/new
```

Crear nota.

```
/notes/[id]
```

Editar nota.

---

# 11. Flujo de Usuario

```
Registro

↓

Login

↓

Dashboard

↓

Crear nota

↓

Editar contenido

↓

Guardar

↓

Compartir (opcional)

↓

Acceso público mediante URL
```

---

# 12. Reglas de Negocio

- Un usuario únicamente puede modificar sus propias notas.
- Solo el propietario puede eliminar una nota.
- Solo el propietario puede compartir una nota.
- Una nota privada nunca será accesible públicamente.
- El contenido siempre será almacenado como JSON.
- El contenido nunca será convertido a HTML para persistencia.
- El HTML será generado únicamente para renderizado cuando sea necesario.

---

# 13. Requisitos No Funcionales

## Rendimiento

- Respuesta inferior a 200 ms para operaciones CRUD.
- Renderizado rápido del editor.

## Seguridad

- Rutas protegidas mediante better-auth.
- Validación de autorización en todas las operaciones.
- Protección contra acceso a notas de otros usuarios.

## Mantenibilidad

- Código escrito completamente en TypeScript.
- Separación clara entre lógica de negocio, acceso a datos y componentes UI.
- Uso de componentes reutilizables.

---

# 14. Futuras Mejoras (Fuera de Alcance)

- Etiquetas (tags)
- Carpetas
- Favoritos
- Historial de versiones
- Colaboración en tiempo real
- Búsqueda de texto completo
- Exportación a Markdown
- Exportación a PDF
- Modo oscuro
- Soporte para imágenes
- Tablas
- Atajos de teclado
- Sincronización en la nube

---

# 15. Criterios de Aceptación

- El usuario puede registrarse e iniciar sesión.
- El usuario puede crear una nota utilizando TipTap.
- El contenido se almacena como JSON en SQLite.
- El usuario puede editar una nota existente.
- El usuario puede eliminar una nota.
- El usuario puede compartir una nota mediante una URL pública.
- Una nota pública puede visualizarse sin autenticación.
- Una nota privada no puede visualizarse mediante URL pública.
- Todas las operaciones utilizan Bun SQLite con sentencias SQL en crudo.
- La interfaz está construida con Next.js, TypeScript y TailwindCSS.
- La autenticación funciona mediante better-auth.