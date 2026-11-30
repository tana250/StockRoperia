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
| proveedorId | INT       | Clave foránea -> proveedores(id) |


## ingresosRopa
| Campo       | Tipo      | Descripción        |
|-------------|-----------|--------------------|
| id          | INT       | Clave primaria     |
| loteId      | INT       | Fk lote -> lotes(id)|
| ropaId      | INT       | Clave foránea -> ropa(id) |
| cantidad    | INT       | Número de ingreso  |
| vencimiento | DATE | vencimiento de prenda | 
| garantia | DATE | Garantia Hasta| 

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

## personalRopaDesasignada
| Campo               | Tipo      | Descripción        |
|---------------------|-----------|--------------------|
| id                  | INT       | Clave primaria     |
| personalRopaActivaId | INT      | Clave foránea -> personalRopaActiva(id) |
| fecha               | DATE      | Fecha de desactivación |

## ropaDescontinuada
| Campo | Tipo       | Descripción        |
|-------|------------|--------------------|
|id|INT|PK|
|numeroRopaId|INT|FK -> numerosRopa(id)|
