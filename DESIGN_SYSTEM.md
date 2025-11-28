# 🎨 Paleta de Colores - Museo Virtual

## Resumen de Cambios

Se ha implementado una paleta de colores **moderna y profesional** inspirada en la estética de galerías de arte, combinando la elegancia del púrpura profundo con acentos dorados.

---

## 📊 Colores Primarios

| Color | Valor | Uso |
|-------|-------|-----|
| **Púrpura Profundo** | `#6C5B7B` | Color principal (títulos, botones, navegación) |
| **Púrpura Claro** | `#8B7BA8` | Hover states y variantes |
| **Púrpura Oscuro** | `#4A3C56` | Estados activos y énfasis |

### Razón: 
El púrpura es históricamente asociado con **arte, lujo y creatividad**. Perfecto para una galería virtual.

---

## ✨ Color Acentuado (Secundario)

| Color | Valor | Uso |
|-------|-------|-----|
| **Oro** | `#D4AF37` | Acentos especiales (próximamente) |
| **Oro Claro** | `#E5C158` | Variantes claras |
| **Oro Oscuro** | `#B89E2A` | Variantes oscuras |

### Razón:
El **oro complementa el púrpura**, creando una sensación lujosa tipo galería de arte de alta gama.

---

## 🎭 Paleta Neutral

| Elemento | Valor | Uso |
|----------|-------|-----|
| Blanco | `#FFFFFF` | Fondos claros, tarjetas |
| Negro | `#1A1A1A` | Texto principal |
| Grises | `#F5F5F5` → `#212121` | Gradación desde claro a oscuro |

### Razón:
Proporciona **flexibilidad y legibilidad** óptima con suficiente contraste.

---

## 🎯 Aplicación en Componentes

### **ArtworkCard**
- Fondo: Blanco (`#FFFFFF`)
- Sombra mejorada: Más profunda y elegante
- Texto: Púrpura para títulos

### **SearchBar**
- Fondo: Gris claro (`#F5F5F5`)
- Borde: Púrpura suave
- Entrada: Enfoque en púrpura

### **ArtworkDetail**
- Título: Púrpura oscuro, fuente más grande (28px)
- Etiqueta "Description": Púrpura con mayúsculas
- Espaciado mejorado para mejor lectura

### **Navigation Tabs**
- Color activo: Púrpura (`#6C5B7B`)
- Color inactivo: Gris oscuro (`#757575`)
- Bordes y sombras sutiles

### **Settings**
- Títulos: Púrpura
- Valores: Púrpura más oscuro
- Botones: Rojo para "Clear Cache"

---

## 📱 Mejoras de UX/UI

✅ **Mejor jerarquía visual** - Los púrpuras se usan estratégicamente para guiar la atención
✅ **Contraste mejorado** - Textos más legibles  
✅ **Sombras refinadas** - Elevación y profundidad visual
✅ **Espaciado consistente** - Mejor padding y márgenes
✅ **Tipografía mejorada** - Fuentes más grandes y boldness consistente
✅ **Bordes sutiles** - Separación clara entre elementos

---

## 🎨 Especificaciones de Diseño

| Propiedad | Valor |
|-----------|-------|
| Border Radius | 12px (redondeado moderno) |
| Shadow Blur | 6-8px |
| Shadow Opacity | 0.05 - 0.15 (sutil) |
| Line Height | 1.5x - 1.7x (legibilidad) |
| Font Weight | 700-800 para títulos, 500-600 para labels |
| Letter Spacing | 0.3-0.5px (elegancia) |

---

## 💡 Archivos Actualizados

- ✅ `src/constants/colors.ts` - Nueva paleta centralizada
- ✅ `src/components/ArtworkCard.tsx` - Estilos actualizados
- ✅ `src/components/ArtworkDetail.tsx` - Nueva tipografía y colores
- ✅ `src/components/SearchBar.tsx` - Input mejorado
- ✅ `src/screens/HomeScreen.tsx` - Fondo y textos
- ✅ `src/screens/DetailScreen.tsx` - Encabezado y navegación
- ✅ `src/screens/SettingsScreen.tsx` - Tarjetas y botones
- ✅ `app/(tabs)/_layout.tsx` - Navegación con nuevos colores

---

## 🚀 Próximas Mejoras Opcionales

1. **Gradientes**: Agregar gradientes púrpura → oro en secciones especiales
2. **Animaciones**: Transiciones suaves entre colores en interacciones
3. **Modo Oscuro**: Invertir paleta para dark mode
4. **Acentos Dorados**: Usar oro para elementos premium/destacados

