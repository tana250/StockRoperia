from __future__ import annotations

from datetime import date

from sqlalchemy import Date, ForeignKey, Integer
from sqlalchemy.orm import Mapped, MappedColumn, relationship

from ..database import Base


class PersonalRopaActiva(Base):
    __tablename__ = "personalRopaActiva"

    id: Mapped[int] = MappedColumn(Integer, primary_key=True, autoincrement=True)
    ingresoRopaId: Mapped[int] = MappedColumn(Integer, ForeignKey("ingresosRopa.id"), nullable=False)
    personalId: Mapped[int] = MappedColumn(Integer, ForeignKey("personal.id"), nullable=False)
    fecha: Mapped[date] = MappedColumn(Date, nullable=False)

    ingreso: Mapped["IngresosRopa"] = relationship(back_populates="activos")
    personal: Mapped["Personal"] = relationship(back_populates="activos")
    inactiva: Mapped[list["PersonalRopaInactiva"]] = relationship(back_populates="activa")

    CAMPOS_JSON = ("id", "ingresoRopaId", "personalId", "fecha")

    @classmethod
    def from_json(cls, data: dict) -> "PersonalRopaActiva":
        item = cls()
        item.update_from_json(data)
        return item

    def update_from_json(self, data: dict) -> "PersonalRopaActiva":
        for campo in self.CAMPOS_JSON:
            if campo not in data or data[campo] is None:
                continue

            valor = data[campo]

            if campo == "fecha" and isinstance(valor, str):
                valor = date.fromisoformat(valor)

            setattr(self, campo, valor)

        return self

    def to_json(self) -> dict:
        return {
            "id": self.id,
            "ingresoRopaId": self.ingresoRopaId,
            "personalId": self.personalId,
            "fecha": self.fecha.isoformat() if self.fecha is not None else None,
        }
