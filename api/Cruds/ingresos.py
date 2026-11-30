from datetime import date

from flask import jsonify
from flask.views import MethodView
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import joinedload, selectinload

from ..database import db_session
from ..Modelos import IngresosRopa, Lotes
from .crudGenerico import datos_json, respuesta_error


class IngresosRopaAPI(MethodView):
    """
    CRUD propio para IngresosRopa, que tiene relaciones
    (ropa y lote, y a través del lote el proveedor).
    """

    def _get_stmt(self):
        return (
            select(IngresosRopa)
            .options(
                joinedload(IngresosRopa.ropa),
                joinedload(IngresosRopa.lote).joinedload(Lotes.proveedor),
                selectinload(IngresosRopa.numeros),
            )
        )

    def get(self, id=None):
        stmt = self._get_stmt()

        if id is not None:
            item = db_session.scalar(stmt.where(IngresosRopa.id == id))

            if item is None:
                return jsonify({"error": "No encontrado"}), 404

            return jsonify(item.to_json())

        items = db_session.scalars(stmt).all()

        return jsonify([item.to_json() for item in items])

    def post(self):
        data = datos_json()

        try:
            fecha = data.get("fecha")
            if not fecha:
                raise KeyError("fecha")
            if isinstance(fecha, str):
                fecha = date.fromisoformat(fecha)

            proveedor_id = data.get("proveedorId")
            if proveedor_id in (None, ""):
                raise KeyError("proveedorId")
            proveedor_id = int(proveedor_id)

            numeros = data.get("numeros")

            # Compatibilidad con el formato plano anterior
            # ({ ropaId, cantidad } sueltos).
            if not numeros and data.get("ropaId"):
                numeros = [{
                    "ropaId": data.get("ropaId"),
                    "cantidad": data.get("cantidad"),
                }]

            if not numeros:
                raise ValueError("Debe indicar al menos una ropa (numeros)")

            lote = Lotes.from_json({
                "fecha": fecha,
                "proveedorId": proveedor_id,
            })

            db_session.add(lote)
            db_session.flush()

            ingresos = []

            for numero in numeros:
                ropa_id = numero.get("ropaId")
                cantidad = numero.get("cantidad")

                if ropa_id in (None, ""):
                    raise KeyError("ropaId")
                if cantidad in (None, ""):
                    raise KeyError("cantidad")

                ingreso = IngresosRopa.from_json({
                    "loteId": lote.id,
                    "ropaId": int(ropa_id),
                    "cantidad": int(cantidad),
                    "vencimiento": numero.get("vencimiento"),
                    "garantia": numero.get("garantia"),
                })
                db_session.add(ingreso)
                ingresos.append(ingreso)

            db_session.flush()

            lote_id = lote.id
            ingresos_json = [
                {
                    "id": ingreso.id,
                    "ropaId": ingreso.ropaId,
                    "cantidad": ingreso.cantidad,
                    "vencimiento": (
                        ingreso.vencimiento.isoformat()
                        if ingreso.vencimiento is not None
                        else None
                    ),
                    "garantia": (
                        ingreso.garantia.isoformat() if ingreso.garantia is not None else None
                    ),
                }
                for ingreso in ingresos
            ]

            db_session.commit()
        except (KeyError, TypeError, ValueError, SQLAlchemyError) as exc:
            return respuesta_error(exc)

        return jsonify({
            "id": lote_id,
            "fecha": fecha.isoformat() if fecha is not None else None,
            "proveedorId": proveedor_id,
            "ingresos": ingresos_json,
        }), 201

    def patch(self, id):
        item = self._get(id)

        if item is None:
            return jsonify({"error": "No encontrado"}), 404

        data = datos_json()

        try:
            item.update_from_json(data)
            db_session.commit()
        except (KeyError, ValueError, SQLAlchemyError) as exc:
            return respuesta_error(exc)

        return jsonify(item.to_json())

    def delete(self, id):
        item = self._get(id)

        if item is None:
            return jsonify({"error": "No encontrado"}), 404

        try:
            db_session.delete(item)
            db_session.commit()
        except (KeyError, ValueError, SQLAlchemyError) as exc:
            return respuesta_error(exc)

        return "", 204

    def _get(self, id):
        return db_session.get(IngresosRopa, id)
