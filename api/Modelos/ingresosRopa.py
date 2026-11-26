from __future__ import annotations

from datetime import date

from sqlalchemy import Date, ForeignKey, Integer
from sqlalchemy.orm import Mapped, MappedColumn, relationship

from ..database import Base


class IngresosRopa(Base):
    __tablename__ = "ingresosRopa"

    id: Mapped[int] = MappedColumn(Integer, primary_key=True, autoincrement=True)
    fecha: Mapped[date] = MappedColumn(Date, nullable=False)
    loteId: Mapped[int] = MappedColumn(Integer, ForeignKey("lotes.id"), nullable=False)
    ropaId: Mapped[int] = MappedColumn(Integer, ForeignKey("ropa.id"), nullable=False)
    proveedorId: Mapped[int] = MappedColumn(Integer, ForeignKey("proveedores.id"), nullable=False)
    cantidad: Mapped[int] = MappedColumn(Integer, nullable=False)

    ropa: Mapped["Ropa"] = relationship(back_populates="ingresos")
    proveedor: Mapped["Proveedores"] = relationship(back_populates="ingresos")
    lote: Mapped["Lotes"] = relationship(back_populates="ingresos")
    numeros: Mapped[list["NumerosRopa"]] = relationship(back_populates="ingreso")

    egresos: Mapped[list["EgresosRopa"]] = relationship(back_populates="ingreso")

    CAMPOS_JSON = ("id", "fecha", "loteId", "ropaId", "proveedorId", "cantidad")

    @classmethod
    def from_json(cls, data: dict) -> "IngresosRopa":
        item = cls()
        item.update_from_json(data)
        return item

    def update_from_json(self, data: dict) -> "IngresosRopa":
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
            "fecha": self.fecha.isoformat() if self.fecha is not None else None,
            "loteId": self.loteId,
            "ropaId": self.ropaId,
            "proveedorId": self.proveedorId,
            "cantidad": self.cantidad,
            "ropa": self.ropa.nombre,
            "proveedor": self.proveedor.nombre
        }
