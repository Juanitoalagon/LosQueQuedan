# Los que quedan

Juego de supervivencia zombi en 3D de bloques para el móvil. Un grupo de supervivientes vive por su cuenta: tala, explora, construye y se defiende. Tú eliges dónde va la base, marcas prioridades y das órdenes cuando quieres.

Se juega en el navegador, sin instalar nada, y también se puede instalar en el móvil para jugar sin internet. Las partidas se guardan en el propio móvil.

## Ponerlo en marcha en GitHub

1. Sube a la raíz del repositorio todos los archivos de esta carpeta.
2. En el repositorio: Settings, Pages, rama `main`, carpeta `/ (root)`, Save.
3. A los dos minutos, abre en Chrome la dirección que sale en esa misma página.
4. Toca «Instalar en el móvil».

Para actualizarlo, sube los archivos nuevos encima de los viejos. El juego coge la versión nueva la segunda vez que lo abres.

## Cómo se juega

- Toca a una persona, una casa o un coche para ver qué puedes hacer.
- Deja el dedo puesto en el mapa para mandar ahí a alguien, construir o fundar una base.
- Al mandar a alguien eliges cuántos van y en qué vehículo. Si no hay bastantes libres, esperan; toca el encargo para ver en qué punto está.
- Para una muralla: deja el dedo puesto, «Construir aquí» y «Cerrar el paso», o trázala tú a mano punto a punto.
- Las bocas de metro y las alcantarillas se tocan para bajar.
- Con dos dedos acercas y alejas el mapa.
- En **Base** están la defensa, las obras, la despensa, la luz, el equipo y las bases.
- Los iconos de arriba son lo que tenéis: en rojo falta, en verde sobra. Tócalos para ver los números.
- Toca una casa ya registrada para vivir en ella o darle un uso: taller, escuela, enfermería…
- En **Mundo** están la crónica, lo que falta para crecer, la comarca (barrios, puestos, tren y vacuna) y los vecinos.
- En **Opciones** eliges cuántos avisos quieres, si se ven siempre las caras y si los tratos los hacen ellos solos.
- Se pueden tener tres partidas guardadas a la vez.

## Para cambiar el juego

El código va aparte, en `los-que-quedan-fuente.zip`:

```
npm install
node montar.mjs
```

La versión para GitHub sale en `dist/web/`. El estado del proyecto y lo pendiente están en `ESTADO.md`.
