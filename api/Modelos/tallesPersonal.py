from __future__ import annotations

from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, MappedColumn, relationship

from ..database import Base


class TallesPersonal(Base):
    __tablename__ = "tallesPersonal"

    id: Mapped[int] = MappedColumn(Integer, primary_key=True, autoincrement=True)
    personalId: Mapped[int] = MappedColumn(Integer, ForeignKey("personal.id"), nullable=False)
    talleToraxId: Mapped[int | None] = MappedColumn(Integer, ForeignKey("talles.id"), nullable=True)
    tallePiernasId: Mapped[int | None] = MappedColumn(Integer, ForeignKey("talles.id"), nullable=True)
    talleCalzadoId: Mapped[int | None] = MappedColumn(Integer, ForeignKey("talles.id"), nullable=True)

    personal: Mapped["Personal"] = relationship()
    talleTorax: Mapped["Talles | None"] = relationship(foreign_keys=[talleToraxId])
    tallePiernas: Mapped["Talles | None"] = relationship(foreign_keys=[tallePiernasId])
    talleCalzado: Mapped["Talles | None"] = relationship(foreign_keys=[talleCalzadoId])

    CAMPOS_JSON = ("id", "personalId", "talleToraxId", "tallePiernasId", "talleCalzadoId")

    @classmethod
    def from_json(cls, data: dict) -> "TallesPersonal":
        item = cls()
        item.update_from_json(data)
        return item

    def update_from_json(self, data: dict) -> "TallesPersonal":
        for campo in self.CAMPOS_JSON:
            if campo not in data:
                continue

            valor = data[campo]
            if valor == "":
                valor = None

            setattr(self, campo, valor)

        return self

    def to_json(self) -> dict:
        personal = self.personal
        nombre_personal = None
        if personal is not None:
            nombre_personal = personal.nombre
            if personal.apellido:
                nombre_personal = f"{personal.nombre} {personal.apellido}"

        return {
            "id": self.id,
            "personalId": self.personalId,
            "talleToraxId": self.talleToraxId,
            "tallePiernasId": self.tallePiernasId,
            "talleCalzadoId": self.talleCalzadoId,
            "personal": nombre_personal,
            "talleTorax": self.talleTorax.talle if self.talleTorax is not None else None,
            "tallePiernas": self.tallePiernas.talle if self.tallePiernas is not None else None,
            "talleCalzado": self.talleCalzado.talle if self.talleCalzado is not None else None,
        }
