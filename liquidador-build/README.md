# Liquidador (MetroredEC/liquidador)

## Deploy en GitHub Pages (recomendado)
1. Sube todo este repo a **MetroredEC/liquidador**.
2. En GitHub: Settings → Pages → Source = **GitHub Actions**.
3. Haz push a `main`. El workflow compila `dist/` y publica en: https://MetroredEC.github.io/liquidador/

## Desarrollo
```bash
npm ci
npm run dev
```

## Build local
```bash
npm run build
```
