from ..database import Base
from .ingresosRopa import IngresosRopa
from .lotes import Lotes
from .numerosRopa import NumerosRopa
from .personal import Personal
from .personalRopaActiva import PersonalRopaActiva
from .personalRopaDesasignada import PersonalRopaDesasignada
from .proveedores import Proveedores
from .ropa import Ropa
from .ropaDescontinuada import RopaDescontinuada
from .tiposRopa import TiposRopa
from .tiposRopaAsignados import TiposRopaAsignados

__all__ = [
    "Base",
    "Lotes",
    "NumerosRopa",
    "TiposRopa",
    "TiposRopaAsignados",
    "Ropa",
    "Proveedores",
    "IngresosRopa",
    "Personal",
    "PersonalRopaActiva",
    "PersonalRopaDesasignada",
    "RopaDescontinuada",
]
