# Sumar el planner a la app Mis Cuentas

`planner.js` es el planner completo como módulo. Va aislado en un shadow root y no cambia nada de las cuentas.
Está probado sobre la versión publicada de la app en modo `?demo`, y las reglas con el emulador de Firestore.
**Falta integrarlo en el código fuente**, que está en la compu de la dueña.

## Antes de tocar nada

1. Guardar una copia del código (commit o carpeta aparte).
2. Pedirle a la dueña que baje la copia desde **Ajustes → Descargar copia de seguridad**, y esperar que confirme.
3. No publicar (`firebase deploy`, ni hosting ni reglas) hasta que vea cómo queda y dé el OK.

## Integración

1. Copiar `planner.js` a `src/`.
2. En el módulo de ingreso, después de `app.conectar({...})`, montarlo **solo para la dueña** (la app ya calcula `esAdmin`):

   ```js
   import * as fs from 'firebase/firestore';
   const { montarPlanner, plannerDb } = await import('./planner.js');
   const planner = montarPlanner({
     db: plannerDb(fs, firestore, user.uid),
     nombre: perfil.nombre,
     empezarEnCuentas: !!cargaRapida || recienUnido,
   });
   ```

   `import * as fs` puede agrandar el paquete: alcanza con pasar un objeto con `doc, collection, setDoc, deleteDoc, onSnapshot, getDocs, writeBatch`.
3. En la rama `?demo`, usar `plannerDbPrueba()` en lugar de `plannerDb(...)`.
4. En "Borrar mi cuenta", llamar a `plannerDb(...).borrarTodo()` antes de borrar `usuarios/{uid}`.
5. No sumar el planner a la copia de seguridad de las cuentas, porque esa copia es del espacio compartido. El planner tiene la suya.
6. Cuentas, movimientos, presupuesto e inversiones no se tocan.

## Reglas de Firestore

Los datos van en `planner/{uid}/{coleccion}/{id}`, fuera de `hogares/`.

1. Sumar el bloque de `firestore-planner.rules`.
2. Revisar **todas** las reglas existentes: si alguna con comodín (`{document=**}` o `{path=**}`) alcanza a `planner/`, lo deja abierto aunque este bloque esté bien.
3. Probar con el emulador y las reglas completas: otro miembro del mismo hogar y alguien sin sesión no tienen que poder leer, escribir ni borrar en `planner/{uid}/...`.
4. Revisar que ninguna Cloud Function lea o copie `planner/`.
5. Publicar las reglas antes que la web.

## Pasar los datos

La dueña tiene el archivo `mis-datos-planner-2027.json`. Con la app ya publicada, entra a **Copia del planner → Elegir archivo**.
Suma lo que falta y no pisa lo que ya está, así que se puede repetir. No trae las cuentas viejas del planner.

- El archivo es una foto del 25/12/2026. Si siguió usando el planner anterior, hay que volver a exportarlo justo antes de pasar.
- Tiene datos personales: no va a ningún repositorio ni a la carpeta que se publica.
