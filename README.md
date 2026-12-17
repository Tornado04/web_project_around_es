# Around The U.S.

## 📌 Descripción del proyecto

**Around The U.S.** es una aplicación web interactiva que permite explorar diferentes lugares de Estados Unidos mediante tarjetas con fotografías y títulos descriptivos.

El proyecto permite personalizar un perfil, agregar nuevos lugares, marcar tarjetas favoritas y visualizar imágenes ampliadas. Además, implementa una arquitectura basada en **Programación Orientada a Objetos (POO)** y **TypeScript**, con el propósito de organizar el código en módulos reutilizables, facilitar su mantenimiento y mejorar la escalabilidad de la aplicación.

## ⚙️ Funcionalidades

La aplicación cuenta con las siguientes funcionalidades:

- **Editar perfil:** permite modificar el nombre y la descripción del usuario mediante una ventana emergente.
- **Agregar tarjetas:** permite crear nuevas tarjetas indicando un título y la URL de una imagen.
- **Dar "Me gusta":** permite marcar y desmarcar las tarjetas favoritas.
- **Eliminar tarjetas:** permite eliminar las tarjetas de la página.
- **Visualizar imágenes ampliadas:** permite abrir las fotografías en una ventana emergente.
- **Validación de formularios:** verifica los datos ingresados por el usuario antes de procesar los formularios.
- **Interactividad:** utiliza JavaScript y TypeScript para gestionar eventos y actualizar dinámicamente el contenido del DOM.

## 🏗️ Arquitectura y organización del proyecto

El proyecto utiliza **Programación Orientada a Objetos (POO)** para dividir las responsabilidades de la aplicación en clases independientes. Cada clase encapsula funcionalidades específicas, favoreciendo la reutilización y el mantenimiento del código.

### Clases implementadas

| Clase            | Responsabilidad                                                                        |
| ---------------- | -------------------------------------------------------------------------------------- |
| `FormValidator`  | Gestiona la validación de los formularios y el estado de los botones de envío.         |
| `Card`           | Representa cada tarjeta y administra sus acciones, como dar "Me gusta" y eliminarla.   |
| `Section`        | Gestiona la creación y representación de elementos dentro de una sección de la página. |
| `Popup`          | Implementa el comportamiento general de las ventanas emergentes.                       |
| `PopupWithImage` | Extiende `Popup` para mostrar imágenes ampliadas.                                      |
| `PopupWithForm`  | Extiende `Popup` para gestionar ventanas emergentes que contienen formularios.         |
| `UserInfo`       | Gestiona la información del perfil del usuario, como su nombre y descripción.          |

### Estructura de carpetas

El proyecto está organizado en dos carpetas principales:

```text
web_project_around_es/
│
├── public/
│   ├── index.html
│   ├── index.js
│   ├── blocks/
│   ├── components/
│   ├── images/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   └── vendor/
│
├── src/
    ├── components/
        │   ├── FormValidator.ts
        │   ├── Card.ts
        │   ├── Section.ts
        │   ├── Popup.ts
        │   ├── PopupWithForm.ts
        │   ├── PopupWithImage.ts
        │   └── UserInfo.js
    ├── types/
        │   ├── types.ts
    ├── utils/
        │   ├── constants.ts
        |   └── selectors.ts
        └── index.ts
├── tsconfig.json
└── README.md
```

**Descripción de las carpetas:**

- `public/`: contiene los archivos públicos de la aplicación, como HTML, CSS, imágenes, fuentes y los archivos JavaScript generados durante la compilación.
- `src/`: contiene el código fuente TypeScript y los scripts JavaScript del proyecto.
- `tsconfig.json`: establece las opciones de configuración del compilador de TypeScript.

## 🛠️ Tecnologías y herramientas utilizadas

- **HTML5:** estructura y organización del contenido.
- **CSS3:** diseño visual y adaptación de la interfaz.
- **Metodología BEM:** organización y nomenclatura de las clases CSS.
- **Flexbox:** distribución y alineación de los elementos.
- **JavaScript (ES6):** manipulación del DOM, gestión de eventos y funcionalidades interactivas.
- **TypeScript:** tipado estático, definición de clases, propiedades y métodos para mejorar la organización y seguridad del código.
- **Programación Orientada a Objetos (POO):** encapsulamiento, modularidad, reutilización de código y herencia.
- **Git y GitHub:** control de versiones y alojamiento del repositorio.
- **GitHub Pages:** publicación de la aplicación web.

## ⚙️ Configuración y compilación

El proyecto utiliza TypeScript para compilar los archivos fuente ubicados en `src/` y generar los archivos JavaScript correspondientes dentro de `public/`.

El archivo `tsconfig.json` contiene, entre otras, las siguientes configuraciones:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./public",
    "allowJs": true,
    "target": "ES6",
    "module": "ES6",
    "strict": true
  },
  "include": ["src/**/*"]
}
```

## 🌐 Enlace al proyecto publicado

Puedes visitar la aplicación a través de GitHub Pages:

[**Ver Around The U.S.**](https://tu-usuario.github.io/web_project_around_es/)

## 🌐 Enlace al proyecto publicado

Puedes visitar la versión publicada del proyecto a través de GitHub Pages:

[**Ver Around The U.S.**](https://tornado04.github.io/web_project_around_es/)
