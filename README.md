# 🎨 Museo Virtual

Aplicación móvil React Native que muestra 43 obras maestras de arte con diseño optimizado en memoria.

## 📋 Descripción

Museo Virtual es una galería de arte mobile que permite explorar y buscar 43 obras maestras de artistas como Van Gogh, Munch, da Vinci, Picasso y más. La aplicación está optimizada para bajo consumo de memoria con caching inteligente de imágenes.

## 🚀 Inicio Rápido

### Requisitos

- Node.js (v18+)
- npm
- Expo CLI

### Instalación

```bash
git clone <repository-url>
cd MuseoVirtual
npm install
npm start
```

Escanea el código QR con:
- **Android**: Expo Go
- **iOS**: Cámara del teléfono

## ✨ Características

- 🖼️ Galería con 43 obras de arte curadas
- 🔍 Búsqueda por título y artista
- 📱 Interfaz moderna con tema púrpura y oro
- ⚡ Caching optimizado en memoria
- ⚙️ Gestor de caché en Settings
- 📊 Información completa de cada obra

## 🛠️ Stack Tecnológico

- React Native 0.81.5
- Expo 54
- TypeScript
- Expo Router
- React Navigation

## 📂 Estructura

```
src/
├── components/    # Componentes UI
├── hooks/        # Custom hooks
├── screens/      # Pantallas
├── services/     # Servicios (API, caché)
├── data/         # Datos estáticos
└── constants/    # Colores y constantes
```

## 📱 Uso

1. **Gallery**: Visualiza las 43 obras de arte
2. **Search**: Busca por nombre de la obra o artista
3. **Detail**: Toca una obra para ver información completa
4. **Settings**: Gestiona el caché de imágenes

## 🎯 Características de Optimización

- Caché LRU en memoria (100 entradas máx)
- Renderizado virtual con FlatList
- Componentes memoizados
- Búsqueda debounceada (500ms)
