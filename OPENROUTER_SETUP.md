# Configuración de la IA (OpenRouter)

El botón **"💡 Consejo de IA"** de la vista *Jugar* pide sugerencias a un modelo gratuito de [OpenRouter](https://openrouter.ai).

## Cómo funciona

El navegador **no** habla con OpenRouter: llama a `/api/advice` (archivo `api/advice.ts`), una función de servidor que guarda la clave. Así la clave nunca aparece en el JavaScript público.

- En producción (Vercel) `api/advice.ts` se ejecuta como Vercel Function.
- En local, `npm run dev` sirve la misma función mediante un middleware de Vite (`vite.config.ts`).

## 1. Conseguir la clave (gratis)

1. Crea una cuenta en https://openrouter.ai
2. Ve a https://openrouter.ai/keys y crea una clave (empieza por `sk-or-v1-`).

## 2a. Local

Edita `.env.local` (no se sube a GitHub):

```env
OPENROUTER_API_KEY="sk-or-v1-tu-clave"
OPENROUTER_MODEL="google/gemma-4-31b-it:free"   # opcional
```

Reinicia `npm run dev`.

> Importante: **no** uses el prefijo `VITE_`. Todo lo que empieza por `VITE_` se incrusta en el bundle público.

## 2b. Vercel

```bash
npx vercel env add OPENROUTER_API_KEY production
npx vercel deploy --prod
```

O en el panel: *Project → Settings → Environment Variables*, y después vuelve a desplegar.

## Modelos

Por defecto: `google/gemma-4-31b-it:free`. Si ese modelo está saturado o desaparece, la función usa `openrouter/free` como respaldo automático (enruta a cualquier modelo gratuito disponible).

La lista de modelos gratuitos cambia con frecuencia: https://openrouter.ai/models?max_price=0

## Errores habituales

| Mensaje | Causa |
|---|---|
| `La IA no está configurada: falta OPENROUTER_API_KEY` | No hay clave en `.env.local` (local) o en las variables de Vercel |
| `OpenRouter respondió 401` | Clave incorrecta o revocada |
| `OpenRouter respondió 429` | Límite de uso de los modelos gratuitos; espera un rato |
