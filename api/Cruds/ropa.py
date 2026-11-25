from flask import jsonify
from flask.views import MethodView
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import joinedload, selectinload

from ..database import db_session
from ..Modelos import Ropa
from .crudGenerico import datos_json, respuesta_error


class RopaAPI(MethodView):
    """
    CRUD para Ropa, modelo con relaciones (TipoRopa e IngresosRopa).
    """

    def _get_stmt(self):
        return (
            select(Ropa)
            .options(
                joinedload(Ropa.tipo),
                selectinload(Ropa.ingresos),
            )
        )

    def get(self, id=None):
        stmt = self._get_stmt()

        if id is not None:
            item = db_session.scalar(stmt.where(Ropa.id == id))

            if item is None:
                return jsonify({"error": "No encontrado"}), 404

            return jsonify(item.to_json())

        items = db_session.scalars(stmt).all()

        return jsonify([item.to_json() for item in items])

    def post(self):
        data = datos_json()

        try:
            item = Ropa.from_json(data)

            db_session.add(item)
            db_session.flush()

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
        return db_session.get(Ropa, id)
