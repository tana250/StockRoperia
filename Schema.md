# Esquema de la Base de Datos

## tiposRopa

| Campo    | Tipo       | Descripción        |
|----------|------------|--------------------|
| id       | INT        | Clave primaria     |
| tipo     | VARCHAR(50)| Tipo de ropa       |


## tiposRopaAsignados
| Campo    | Tipo       | Descripción        |
|----------|------------|--------------------|
|id|int|PK|
|tipoRopaId|int|fk -> tiposRopa|
|ropaId|int|fk -> ropa|


## ropa

| Campo   | Tipo       | Descripción        |
|---------|------------|--------------------|
| id      | INT        | Clave primaria     |
| nombre  | VARCHAR(100)| Nombre de la prenda |

## proveedores

| Campo | Tipo       | Descripción        |
|-------|------------|--------------------|
| id    | INT        | Clave primaria     |
| nombre| VARCHAR(100)| Nombre del proveedor |

## lotes
| Campo       | Tipo      | Descripción        |
|-------------|-----------|--------------------|
|id|int|pk|
|fecha|date|fecha ingreso|


## ingresosRopa

| Campo       | Tipo      | Descripción        |
|-------------|-----------|--------------------|
| id          | INT       | Clave primaria     |
| loteId      | INT       | Fk lote -> lotes(id)|
| ropaId      | INT       | Clave foránea -> ropa(id) |
| proveedorId | INT       | Clave foránea -> proveedores(id) |
| cantidad      | INT       | Número de ingreso  |

## egresosRopa

| Campo          | Tipo      | Descripción        |
|----------------|-----------|--------------------|
| id             | INT       | Clave primaria     |
| ingresoRopaId | INT       | Clave foránea -> ingresosRopa(id) |
| fecha          | DATE      | Fecha del egreso   |

## personal

| Campo | Tipo       | Descripción        |
|-------|------------|--------------------|
| id    | INT        | Clave primaria     |
| nombre| VARCHAR(100)| Nombre del personal |

## numerosRopa
| Campo | Tipo       | Descripción        |
|-------|------------|--------------------|
|id|int|pk|
|ingresoRopaId|int|fk -> ingresoRopa(id)|

## personalRopaActiva

| Campo             | Tipo      | Descripción        |
|-------------------|-----------|--------------------|
| id                | INT       | Clave primaria     |
| numeroRopaId      | INT       | Clave foránea -> numerosRopa(id) |
| personalId        | INT       | Clave foránea -> personal(id) |
| fecha             | DATE      | Fecha de asignación |

## personalRopaInactiva

| Campo               | Tipo      | Descripción        |
|---------------------|-----------|--------------------|
| id                  | INT       | Clave primaria     |
| personalRopaActivaId | INT     | Clave foránea -> personalRopaActiva(id) |
| fecha               | DATE      | Fecha de desactivación |
