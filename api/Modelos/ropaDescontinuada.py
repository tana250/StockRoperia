from __future__ import annotations

from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, MappedColumn

from ..database import Base


class RopaDescontinuada(Base):
    __tablename__ = "ropaDescontinuada"

    id: Mapped[int] = MappedColumn(Integer, primary_key=True, autoincrement=True)
    numeroRopaId: Mapped[int] = MappedColumn(Integer, ForeignKey("numerosRopa.id"), nullable=False)

    CAMPOS_JSON = ("id", "numeroRopaId")

    @classmethod
    def from_json(cls, data: dict) -> "RopaDescontinuada":
        item = cls()
        item.update_from_json(data)
        return item

    def update_from_json(self, data: dict) -> "RopaDescontinuada":
        for campo in self.CAMPOS_JSON:
            if campo not in data or data[campo] is None:
                continue

            setattr(self, campo, data[campo])

        return self

    def to_json(self) -> dict:
        return {
            "id": self.id,
            "numeroRopaId": self.numeroRopaId,
        }
