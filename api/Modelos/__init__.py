from ..database import Base
from .egresosRopa import EgresosRopa
from .ingresosRopa import IngresosRopa
from .personal import Personal
from .personalRopaActiva import PersonalRopaActiva
from .personalRopaInactiva import PersonalRopaInactiva
from .proveedores import Proveedores
from .ropa import Ropa
from .tiposRopa import TiposRopa

__all__ = [
    "Base",
    "TiposRopa",
    "Ropa",
    "Proveedores",
    "IngresosRopa",
    "EgresosRopa",
    "Personal",
    "PersonalRopaActiva",
    "PersonalRopaInactiva",
]
