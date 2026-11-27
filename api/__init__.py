from flask import Flask

from .Cruds.crudGenerico import register_api
from .Cruds.ingresos import IngresosRopaAPI
from .Cruds.personalRopaActiva import PersonalRopaActivaAPI
from .database import init_db
from .Modelos import (
    Lotes,
    NumerosRopa,
    Personal,
    PersonalRopaDesasignada,
    Proveedores,
    Ropa,
    RopaDescontinuada,
    TiposRopa,
    TiposRopaAsignados,
)

def create_app(config=None):
    app = Flask(__name__)

    if config is not None:
        app.config.update(config)

    init_db(app)

    # Modelos sin relaciones: se registran con el CRUD genérico.
    register_api(app, Personal, "personal")
    register_api(app, Proveedores, "proveedores")
    register_api(app, TiposRopa, "tipos-ropa")
    register_api(app, Lotes, "lotes")
    register_api(app, NumerosRopa, "numeros-ropa")
    register_api(app, PersonalRopaDesasignada, "personal-ropa-desasignadas")
    register_api(app, Ropa, "ropa")
    register_api(app, RopaDescontinuada, "ropa-descontinuadas")
    register_api(app, TiposRopaAsignados, "tipos-ropa-asignados")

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

    @app.after_request
    def _activar_cors(response):
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
        response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PATCH, DELETE, OPTIONS'

        return response

    return app
