from __future__ import annotations

from sqlalchemy import Integer, String
from sqlalchemy.orm import Mapped, MappedColumn, relationship

from ..database import Base


class TiposRopa(Base):
    __tablename__ = "tiposRopa"

    id: Mapped[int] = MappedColumn(Integer, primary_key=True, autoincrement=True)
    tipo: Mapped[str] = MappedColumn(String(50), nullable=False)

    asignados: Mapped[list["TiposRopaAsignados"]] = relationship(back_populates="tipo")

    CAMPOS_JSON = ("id", "tipo")

    @classmethod
    def from_json(cls, data: dict) -> "TiposRopa":
        item = cls()
        item.update_from_json(data)
        return item

    def update_from_json(self, data: dict) -> "TiposRopa":
        for campo in self.CAMPOS_JSON:
            if campo in data and data[campo] is not None:
                setattr(self, campo, data[campo])

        return self

    def to_json(self) -> dict:
        return {
            "id": self.id,
            "tipo": self.tipo,
        }
