from flask import jsonify
from flask.views import MethodView
from sqlalchemy import select
from sqlalchemy.orm import joinedload

from ..database import db_session
from ..Modelos import NumerosRopa, PersonalRopaActiva, PersonalRopaDesasignada


class RopaVistaAPI(MethodView):
    """
    Vista que informa sobre la ropa:
    - asignada: ropa asignada a un personal.
    - desasignada: ropa que se desasigno.
    - noAsignada: ropa que todavia no se asigno.
    """

    def get(self):
        asignada = db_session.scalars(
            select(PersonalRopaActiva).options(
                joinedload(PersonalRopaActiva.numeroRopa),
                joinedload(PersonalRopaActiva.personal),
            )
        ).all()

        asignada_json = [item.to_json() for item in asignada]

        desasignada_json = [
            item.to_json()
            for item in db_session.scalars(select(PersonalRopaDesasignada)).all()
        ]

        ids_asignadas = {item.numeroRopaId for item in asignada}

        no_asignada_json = []

        for numero in db_session.scalars(select(NumerosRopa)).all():
            if numero.id in ids_asignadas:
                continue

            ropa = None
            if numero.ingreso is not None and numero.ingreso.ropa is not None:
                ropa = numero.ingreso.ropa.nombre

            no_asignada_json.append({
                "id": numero.id,
                "ingresoRopaId": numero.ingresoRopaId,
                "ropa": ropa,
            })

        return jsonify({
            "asignada": asignada_json,
            "desasignada": desasignada_json,
            "noAsignada": no_asignada_json,
        })
