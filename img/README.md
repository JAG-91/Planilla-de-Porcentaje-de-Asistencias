# 📋 Planilla de Porcentaje de Inasistencias

Aplicación web desarrollada en **HTML5, CSS3 y JavaScript puro** para registrar inasistencias de alumnos y calcular automáticamente su porcentaje de asistencia, con soporte para múltiples planillas, almacenamiento local e impresión institucional.

---

## ✨ Características

- Registro de clases efectivas.
- Alta, edición y eliminación de alumnos.
- Cálculo automático del porcentaje de inasistencia.
- Redondeo de porcentajes a números enteros.
- Búsqueda instantánea de alumnos.
- Ordenamiento por columnas.
- Gestión de múltiples planillas.
- Estadísticas automáticas del curso.
- Almacenamiento automático mediante LocalStorage.
- Impresión institucional personalizada.
- Diseño responsive para PC, tablet y dispositivos móviles.

---

# 📸 Vista general

La aplicación permite administrar diferentes cursos o períodos desde una única interfaz, sin necesidad de instalar programas ni utilizar un servidor.

Toda la información permanece almacenada en el navegador del usuario mediante LocalStorage.

---

# 🚀 Funcionalidades

## Gestión de alumnos

- Agregar alumnos.
- Editar información existente.
- Eliminar alumnos.
- Búsqueda.
- Ordenamiento por cualquier columna.
- Recalculo automático de porcentajes.

---

## Gestión de planillas

Cada planilla funciona de manera independiente.

Permite:

- Crear nuevas planillas.
- Cambiar entre planillas.
- Eliminar planillas completas.
- Mantener un historial independiente de alumnos y clases.

---

## Estadísticas

La aplicación calcula automáticamente:

- Cantidad de alumnos.
- Promedio de inasistencias.
- Mayor porcentaje.
- Menor porcentaje.

Todas las estadísticas se actualizan ante cada cambio.

---

# 🖨️ Impresión institucional

La aplicación incorpora una impresión especialmente diseñada para instituciones educativas.

Antes de imprimir es posible completar información como:

- Nombre de la institución.
- Logo institucional (opcional).
- Curso.
- División.
- Ciclo lectivo.
- Período.
- Docente.
- Fecha.
- Observaciones.

La información institucional queda almacenada automáticamente para futuros usos.

La impresión genera una planilla limpia y profesional preparada para hojas A4 o exportación a PDF.

---

# 💾 Almacenamiento

La aplicación utiliza exclusivamente **LocalStorage**.

No requiere:

- Base de datos.
- Servidor.
- Internet.
- Registro de usuarios.

Todos los datos permanecen almacenados en el navegador del usuario.

---

# 🧮 Cálculo

El porcentaje de inasistencia se obtiene mediante:

```
(Inasistencias / Clases efectivas) × 100
```

Los valores mostrados se presentan redondeados al entero más cercano.

Ejemplo:

| Clases | Inasistencias | Resultado |
|---------|--------------:|----------:|
| 45 | 5 | 11 % |
| 82 | 13 | 16 % |
| 120 | 27 | 23 % |

---

# 📁 Estructura del proyecto

```
planilla-porcentaje/

│
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── img/
└── README.md
```

---

# 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript ES6
- LocalStorage API

No utiliza frameworks ni dependencias externas.

---

# 📱 Compatibilidad

Compatible con:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

También funciona correctamente en:

- Windows
- Linux
- macOS
- Android
- iOS

---

# ▶️ Cómo utilizar

1. Abrir `index.html`.
2. Crear o seleccionar una planilla.
3. Ingresar la cantidad de clases efectivas.
4. Agregar alumnos.
5. Registrar las inasistencias.
6. Consultar las estadísticas.
7. Imprimir la planilla cuando sea necesario.

No requiere instalación.

---

# 💡 Ventajas

- Muy rápida.
- Funciona completamente offline.
- No requiere conexión a Internet.
- No necesita instalación.
- No depende de servicios externos.
- Guarda automáticamente toda la información.
- Interfaz sencilla e intuitiva.

---

# 🔒 Privacidad

Toda la información se almacena únicamente en el navegador del usuario.

La aplicación:

- No envía datos a servidores.
- No recopila información personal.
- No utiliza cookies.
- No requiere cuentas de usuario.

---

# 🚀 Posibles mejoras futuras

- Copias de seguridad automáticas.
- Sincronización entre dispositivos.
- Exportación a PDF nativa.
- Estadísticas gráficas.
- Tema oscuro.
- Configuración de colores institucionales.
- Historial de modificaciones.
- Integración con sistemas escolares.

---

# Licencia

Proyecto de uso libre para fines educativos.

Puede modificarse y adaptarse según las necesidades de cada institución educativa.

---

## Autor

Julián Alejandro Gomez (GitHub: JAG-91)

---

**Versión:** 3.0
