# 🤖 Guía de Configuración OpenRouter

Esta guía te ayudará a configurar **OpenRouter** para activar las funciones de IA en Pequeños Maestros.

## ¿Qué es OpenRouter?

OpenRouter es un servicio que te permite acceder a múltiples modelos de IA (incluidos muchos gratuitos) a través de una API única. Es como un "menú" donde puedes elegir diferentes modelos de IA.

## Modelos Gratuitos Disponibles

✅ **Google Gemini 2.0 Flash Lite** (Recomendado - Usado actualmente)
- Rápido y eficiente
- Excelente para ajedrez y educación
- Completamente gratuito en OpenRouter

✅ **Meta Llama 2 7B**
- Modelo de código abierto
- Bueno para análisis de posiciones

✅ **Mistral 7B Instruct**
- Rápido y preciso
- Bueno para sugerencias

## Configuración en 3 Pasos

### 1️⃣ Crear Cuenta en OpenRouter

1. Ve a [https://openrouter.ai](https://openrouter.ai)
2. Haz clic en "Sign Up" (Registrarse)
3. Puedes usar:
   - Email y contraseña
   - GitHub
   - Google

> No necesitas tarjeta de crédito para los modelos gratuitos.

### 2️⃣ Obtener tu API Key

1. Una vez registrado, ve a [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Haz clic en "Create New Key"
3. Dale un nombre descriptivo (ej: "Pequeños Maestros")
4. Copia la clave (comienza con `sk-or-v1-`)

**⚠️ IMPORTANTE:** Guarda tu clave en un lugar seguro. ¡No la compartas públicamente!

### 3️⃣ Configurar en tu Proyecto

1. Abre el archivo `.env.local` en la carpeta del proyecto
2. Reemplaza la línea:
   ```
   VITE_OPENROUTER_API_KEY="sk-or-v1-YOUR_OPENROUTER_KEY_HERE"
   ```
   
   Por tu clave real:
   ```
   VITE_OPENROUTER_API_KEY="sk-or-v1-TUCLAVEAQUI123456"
   ```

3. Guarda el archivo
4. ¡Listo! 🎉

## Probando la Integración

1. Abre la aplicación en [http://localhost:5173](http://localhost:5173)
2. Ve a la sección **"Jugar"** 
3. Juega un movimiento
4. En el panel derecho, en el "Rincón del Entrenador", verás el botón:
   
   **💡 Consejo de IA**

5. ¡Haz clic para obtener sugerencias de movimientos!

## ¿Qué Puede Hacer la IA?

Actualmente, la IA puede:

- 🎯 **Sugerir movimientos** - Recomendaciones de qué pieza mover
- 📊 **Analizar posiciones** - Explicar la situación actual del juego
- 🧩 **Explicar puzles** - Enseñar estrategia a través de puzles

## Cambiar el Modelo de IA

Si quieres usar un modelo diferente:

1. Abre `.env.local`
2. Cambia esta línea:
   ```
   VITE_OPENROUTER_MODEL="google/gemini-2.0-flash-lite-preview-02-05"
   ```

   Por uno de estos:
   ```
   # Meta Llama 2
   VITE_OPENROUTER_MODEL="meta-llama/llama-2-7b-chat"
   
   # Mistral
   VITE_OPENROUTER_MODEL="mistralai/mistral-7b-instruct"
   ```

3. Guarda el archivo y recarga la página

## Solución de Problemas

### ❌ "Error: OpenRouter API key not configured"

**Solución:**
- Revisa que `.env.local` exista en la carpeta del proyecto
- Verifica que `VITE_OPENROUTER_API_KEY` tenga tu clave (no "YOUR_OPENROUTER_KEY_HERE")
- Recarga la página del navegador

### ❌ "Error cuando clico en Consejo de IA"

**Soluciones:**
1. Verifica que tu clave sea correcta en `.env.local`
2. Revisa la consola del navegador (F12) para más detalles
3. Asegúrate de haber marcado algún movimiento primero
4. Intenta esperar unos segundos y vuelve a intentar

### ❌ La IA es muy lenta

- Los modelos gratuitos pueden ser más lentos
- Intenta cambiar a `google/gemini-2.0-flash-lite-preview-02-05` que es más rápido

## Límites de Uso

**Modelos Gratuitos:**
- Pueden tener límites de uso para cuentas nuevas
- Generalmente permiten ~100-1000 consultas por mes
- Si alcanzas el límite, solo espera o crea una nueva cuenta

## Costo

✨ **¡Los modelos que usamos son completamente GRATUITOS!**

No hay cargos por usar OpenRouter para estos modelos. Si en algún momento necesitas modelos más poderosos, puedes pagar por ellos directamente.

## API Key en Repositorio

**IMPORTANTE:** 
- ✅ `.env.local` está en `.gitignore` - **No se subirá a GitHub**
- ✅ Tu API key está segura localmente
- ⚠️ **NUNCA** compartas tu API key
- ⚠️ **NUNCA** la agregues a `.env.example`

## ¿Quieres Más Información?

- 📚 [Documentación de OpenRouter](https://openrouter.ai/docs)
- 🎓 [Modelos disponibles](https://openrouter.ai/models)
- 🆘 [Soporte de OpenRouter](https://openrouter.ai/support)

---

**¡Disfruta de las sugerencias de IA en tus lecciones de ajedrez!** 🏆♟️
