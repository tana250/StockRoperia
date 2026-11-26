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
    (ropa, proveedor, egresos y personal asignado).
    """

    def _get_stmt(self):
        return (
            select(IngresosRopa)
            .options(
                joinedload(IngresosRopa.ropa),
                joinedload(IngresosRopa.proveedor),
                selectinload(IngresosRopa.egresos),
                selectinload(IngresosRopa.activos),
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
            item = IngresosRopa.from_json(data)

            db_session.add(item)
            db_session.flush()

            # Crea el lote con la fecha del ingreso.
            lote = Lotes.from_json({"fecha": item.fecha})
            db_session.add(lote)
            db_session.flush()

            item.loteId = lote.id

            db_session.commit()
        except (KeyError, ValueError, SQLAlchemyError) as exc:
            return respuesta_error(exc)

        return jsonify(item.to_json()), 201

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
