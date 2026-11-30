[English](VERSIONING.en.md)

# Versionado de Vera Conecta

Vera Conecta usa [SemVer](https://semver.org/lang/es/) y parte en `0.1.0`.
**Cada avance integrado incrementa la versión**, aunque sólo modifique
documentación. El PR declara el incremento y actualiza en el mismo commit:

1. `package.json` y `package-lock.json`;
2. `src/version.ts`, que expone la versión en `/health` y en el landing;
3. `CHANGELOG.md`, primero en español y luego en inglés.

## Regla de incremento

- **PATCH** (`0.1.0 → 0.1.1`): documentación, traducción, operación o corrección
  compatible que no añade una capacidad pública.
- **MINOR** (`0.1.x → 0.2.0`): capacidad compatible, nuevo recorrido probado,
  idioma nuevo o ampliación observable del contrato. Mientras el producto esté
  bajo `1.0.0`, seguimos tratando la compatibilidad como obligación explícita.
- **MAJOR** (`1.x → 2.0.0`): ruptura deliberada de protocolo o contrato público.
  Antes de `1.0.0`, una ruptura exige al menos MINOR, guía de migración y ventana
  de compatibilidad; no se esconde en PATCH.

Un despliegue usa exactamente la versión integrada. Los hitos M0–M5 organizan
el trabajo; no reemplazan SemVer. Puede haber varios PATCH dentro de un hito.

## Puerta automática

`npm run check:version` comprueba coherencia local. En cada PR, CI compara la
versión con la rama base y falla si no avanzó. La versión no se deriva del
número de commits ni de la fecha: es una decisión revisable y auditable.
