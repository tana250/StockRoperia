from flask import jsonify, request
from flask.views import MethodView
from sqlalchemy import select
from sqlalchemy.orm import joinedload

from ..database import db_session
from ..Modelos import NumerosRopa, PersonalRopaActiva, PersonalRopaDesasignada


class RopaVistaAPI(MethodView):
    """
    Vista que informa sobre la ropa:
    - asignada: ropa asignada a un personal (activa en este momento).
    - noAsignada: ropa disponible para asignar (no asignada / desasignada).
    """

    def get(self):
        desasignadas = db_session.scalars(select(PersonalRopaDesasignada)).all()

        idsDesasignadas = {item.personalRopaActivaId for item in desasignadas}

        activas = db_session.scalars(
            select(PersonalRopaActiva).options(
                joinedload(PersonalRopaActiva.numeroRopa),
                joinedload(PersonalRopaActiva.personal),
            )
        ).all()

        # Solo las activas que no fueron desasignadas son ropa asignada activa.
        asignada = [item for item in activas if item.id not in idsDesasignadas]

        asignada_json = [item.to_json() for item in asignada]

        idsAsignadas = {item.numeroRopaId for item in asignada}

        no_asignada_json = []

        for numero in db_session.scalars(select(NumerosRopa)).all():
            if numero.id in idsAsignadas:
                continue

            ropa = None
            if numero.ingreso is not None and numero.ingreso.ropa is not None:
                ropa = numero.ingreso.ropa.nombre

            no_asignada_json.append({
                "id": numero.id,
                "ingresoRopaId": numero.ingresoRopaId,
                "ropa": ropa,
                "numeroRopa": numero.id
            })

        if request.args.get("tipo") == "asignada":
            return jsonify({"asignada": asignada_json})

        if request.args.get("tipo") == "noAsignada":
            return jsonify({"noAsignada": no_asignada_json})

        return jsonify({
            "asignada": asignada_json,
            "noAsignada": no_asignada_json,
        })
