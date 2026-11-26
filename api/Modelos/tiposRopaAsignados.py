from __future__ import annotations

from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, MappedColumn, relationship

from ..database import Base


class TiposRopaAsignados(Base):
    __tablename__ = "tiposRopaAsignados"

    id: Mapped[int] = MappedColumn(Integer, primary_key=True, autoincrement=True)
    tipoRopaId: Mapped[int] = MappedColumn(Integer, ForeignKey("tiposRopa.id"), nullable=False)
    ropaId: Mapped[int] = MappedColumn(Integer, ForeignKey("ropa.id"), nullable=False)

    tipo: Mapped["TiposRopa"] = relationship(back_populates="asignados")
    ropa: Mapped["Ropa"] = relationship(back_populates="asignados")

    CAMPOS_JSON = ("id", "tipoRopaId", "ropaId")

    @classmethod
    def from_json(cls, data: dict) -> "TiposRopaAsignados":
        item = cls()
        item.update_from_json(data)
        return item

    def update_from_json(self, data: dict) -> "TiposRopaAsignados":
        for campo in self.CAMPOS_JSON:
            if campo not in data or data[campo] is None:
                continue

            setattr(self, campo, data[campo])

        return self

    def to_json(self) -> dict:
        return {
            "id": self.id,
            "tipoRopaId": self.tipoRopaId,
            "ropaId": self.ropaId,
            "ropa": self.ropa.nombre,
            "tipo": self.tipo.tipo
        }
