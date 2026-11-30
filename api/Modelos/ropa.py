from __future__ import annotations

from sqlalchemy import Integer, String
from sqlalchemy.orm import Mapped, MappedColumn, relationship

from ..database import Base


class Ropa(Base):
    __tablename__ = "ropa"

    id: Mapped[int] = MappedColumn(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = MappedColumn(String(100), nullable=False)

    ingresos: Mapped[list["IngresosRopa"]] = relationship(back_populates="ropa")
    asignados: Mapped[list["TiposRopaAsignados"]] = relationship(back_populates="ropa")

    CAMPOS_JSON = ("id", "nombre")

    @classmethod
    def from_json(cls, data: dict) -> "Ropa":
        item = cls()
        item.update_from_json(data)
        return item

    def update_from_json(self, data: dict) -> "Ropa":
        for campo in self.CAMPOS_JSON:
            if campo in data and data[campo] is not None:
                setattr(self, campo, data[campo])

        return self

    def to_json(self) -> dict:
        return {
            "id": self.id,
            "nombre": self.nombre,
            "tiposAsignados": [
                {
                    # "id": asignado.id,
                    # "tipoRopaId": asignado.tipoRopaId,
                    "tipo": asignado.tipo.tipo if asignado.tipo is not None else None,
                }
                for asignado in (self.asignados or [])
            ],
        }
