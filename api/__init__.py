from flask import Flask
from sqlalchemy.orm import joinedload, selectinload

from .Cruds.crudGenerico import register_api
from .Cruds.ingresos import IngresosRopaAPI
from .Cruds.ingresosDisponibles import IngresosDisponiblesAPI
from .Cruds.personalRopaActiva import PersonalRopaActivaAPI
from .Cruds.ropaVista import RopaVistaAPI
from .database import db_session, init_db
from .Modelos import (
    Categorias,
    Lotes,
    NumerosRopa,
    Personal,
    PersonalRopaDesasignada,
    Proveedores,
    Ropa,
    RopaDescontinuada,
)

def create_app(config=None):
    app = Flask(__name__)

    if config is not None:
        app.config.update(config)

    init_db(app)

    # Modelos sin relaciones: se registran con el CRUD genérico.
    register_api(app, Personal, "personal")
    register_api(app, Proveedores, "proveedores")
    register_api(app, Categorias, "categorias")
    register_api(app, Lotes, "lotes")
    register_api(app, NumerosRopa, "numeros-ropa")
    register_api(app, PersonalRopaDesasignada, "personal-ropa-desasignadas")
    register_api(
        app,
        Ropa,
        "ropa",
        load=[joinedload(Ropa.categoria)],
    )
    register_api(app, RopaDescontinuada, "ropa-descontinuadas")

    # IngresosRopa (modelo con relaciones: Ropa, Proveedores y PersonalRopaActiva).
    app.add_url_rule(
        "/ingresos/",
        view_func=IngresosRopaAPI.as_view("ingresos-group"),
        methods=["GET", "POST"],
    )

    app.add_url_rule(
        "/ingresos/<int:id>",
        view_func=IngresosRopaAPI.as_view("ingresos-item"),
        methods=["GET", "PATCH", "DELETE"],
    )

    # PersonalRopaActiva (modelo con relaciones: IngresosRopa, Personal e Inactivas).
    app.add_url_rule(
        "/personal-ropa-activas/",
        view_func=PersonalRopaActivaAPI.as_view("personal-ropa-activas-group"),
        methods=["GET", "POST"],
    )

    app.add_url_rule(
        "/personal-ropa-activas/<int:id>",
        view_func=PersonalRopaActivaAPI.as_view("personal-ropa-activas-item"),
        methods=["GET", "PATCH", "DELETE"],
    )

    # RopaVista (informe de ropa: asignada / desasignada / no asignada).
    app.add_url_rule(
        "/ropa-vista/",
        view_func=RopaVistaAPI.as_view("ropa-vistas"),
        methods=["GET"],
    )

    # IngresosDisponibles (ingresos con cantidad disponible).
    app.add_url_rule(
        "/ingresos-disponibles/",
        view_func=IngresosDisponiblesAPI.as_view("ingresos-disponibles"),
        methods=["GET"],
    )

    @app.after_request
    def _activar_cors(response):
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
        response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PATCH, DELETE, OPTIONS'

        return response

    @app.teardown_appcontext
    def _cerrar_sesion(exception=None):
        db_session.remove()

        return None

    return app
