# Control Figus — Mundial 2026 (Android)

Versión Android de la app de escritorio, empaquetada con **Capacitor**. Reutiliza el **mismo** `index.html`, `app.css`, `renderer.js`, los escudos de `selecciones/`, los logos `fifa.png` / `coca.jpg` y el logo del Mundial — sin cambios de diseño ni de lógica.

El progreso se guarda automáticamente en el **`localStorage`** del WebView de Android (no requiere Internet ni cuenta).

---

## Requisitos (una sola vez)

1. **Node.js 18+** — https://nodejs.org/  
2. **JDK 17** (Temurin/Adoptium recomendado) — https://adoptium.net/  
3. **Android Studio** (incluye Android SDK y Platform-Tools) — https://developer.android.com/studio  
   - Abrí Android Studio una vez para que descargue el SDK (API 34+).  
   - Asegurate de que esté seteado `ANDROID_HOME` (suele ser `C:\Users\<vos>\AppData\Local\Android\Sdk`).

> Si solo querés **ejecutar** la app en tu teléfono sin compilar nada, mirá la sección "Atajo sin compilar" al final.

---

## Generar el APK (primera vez)

Desde PowerShell, parado en esta carpeta `android-app\`:

```powershell
cd "C:\Users\Usuario\Documents\Control figus\android-app"

npm install
npx cap add android
npx cap sync android
```

Eso crea la carpeta `android/` con el proyecto nativo de Android Studio.

### Opción A — APK debug por línea de comandos (rápido)

```powershell
cd android
.\gradlew.bat assembleDebug
```

Cuando termina, el APK queda en:

```
android-app\android\app\build\outputs\apk\debug\app-debug.apk
```

Copialo a tu teléfono y instalalo (tenés que habilitar "Instalar apps de orígenes desconocidos").

### Opción B — Android Studio (con emulador o cable USB)

```powershell
npx cap open android
```

Se abre Android Studio. Tocá el botón verde **Run** y elegí un dispositivo (emulador o teléfono conectado por USB con depuración activada).

---

## Re-compilar después de cambios

Cuando edites `index.html`, `renderer.js`, `app.css` o agregues escudos en `selecciones/`, **copialos a `www/`** y volvé a sincronizar:

```powershell
npx cap sync android
cd android
.\gradlew.bat assembleDebug
```

> Tip: si vas a iterar mucho, hacé `cd ..\android-app\www` y editá directo ahí, así te ahorrás copiar.

---

## Estructura

```
android-app\
├─ www\                       # Frontend idéntico al de Electron
│  ├─ index.html
│  ├─ renderer.js
│  ├─ app.css
│  ├─ fifa.png
│  ├─ coca.jpg
│  ├─ 2026_FIFA_World_Cup_Logo_2023-s2560.png
│  └─ selecciones\            # Escudos de los 48 países
├─ package.json
├─ capacitor.config.json
└─ android\                   # Se genera con "cap add android"
```

---

## Notas

- **Persistencia:** El `renderer.js` ya detecta que `window.figusApi` no existe (es de Electron) y usa `localStorage` como fallback. El progreso se guarda igual.
- **Toques en lugar de clic:** ya funciona porque los botones son `<button>`. Para borrar repetidas se mantiene el comportamiento "Mayús+clic" → en móvil, usá **clic derecho/long-press** (también ya está implementado en `renderer.js` vía `contextmenu`).
- **F5 para recargar:** en Android no hace falta. Cerrá y abrí la app, o tocá "Recargar" desde el menú de Android Studio si estás depurando.

---

## Atajo sin compilar (PWA / acceso directo)

Si no querés instalar Android Studio, podés:

1. Servir la carpeta `www\` con cualquier servidor local (por ejemplo: `npx serve android-app\www` o `python -m http.server 8080`).
2. Desde el navegador del teléfono (en la misma WiFi), abrir `http://<ip-de-tu-pc>:8080`.
3. En Chrome de Android: menú → **"Agregar a pantalla de inicio"**. Queda como ícono y se ve full-screen.

Es la opción más rápida si solo querés usarla, sin generar un APK.
