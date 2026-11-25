from flask import Flask

from .Cruds.crudGenerico import register_api
from .Cruds.egresosRopa import EgresosRopaAPI
from .Cruds.ingresos import IngresosRopaAPI
from .Cruds.personalRopaActiva import PersonalRopaActivaAPI
from .Cruds.personalRopaInactiva import PersonalRopaInactivaAPI
from .Cruds.ropa import RopaAPI
from .database import init_db
from .Modelos import Personal, Proveedores, TiposRopa

def create_app(config=None):
    app = Flask(__name__)

    if config is not None:
        app.config.update(config)

    init_db(app)

    # Modelos sin relaciones: se registran con el CRUD genérico.
    register_api(app, Personal, "personal")
    register_api(app, Proveedores, "proveedores")
    register_api(app, TiposRopa, "tipos-ropa")

    # Ropa (modelo con relaciones: TiposRopa e IngresosRopa).
    app.add_url_rule(
        "/ropa/",
        view_func=RopaAPI.as_view("ropa-group"),
        methods=["GET", "POST"],
    )

    app.add_url_rule(
        "/ropa/<int:id>",
        view_func=RopaAPI.as_view("ropa-item"),
        methods=["GET", "PATCH", "DELETE"],
    )

    # IngresosRopa (modelo con relaciones: Ropa, Proveedores, EgresosRopa y PersonalRopaActiva).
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

    # EgresosRopa (modelo con relacion: IngresosRopa).
    app.add_url_rule(
        "/egresos/",
        view_func=EgresosRopaAPI.as_view("egresos-group"),
        methods=["GET", "POST"],
    )

    app.add_url_rule(
        "/egresos/<int:id>",
        view_func=EgresosRopaAPI.as_view("egresos-item"),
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

    # PersonalRopaInactiva (modelo con relacion: PersonalRopaActiva).
    app.add_url_rule(
        "/personal-ropa-inactivas/",
        view_func=PersonalRopaInactivaAPI.as_view("personal-ropa-inactivas-group"),
        methods=["GET", "POST"],
    )

    app.add_url_rule(
        "/personal-ropa-inactivas/<int:id>",
        view_func=PersonalRopaInactivaAPI.as_view("personal-ropa-inactivas-item"),
        methods=["GET", "PATCH", "DELETE"],
    )

    @app.after_request
    def _activar_cors(response):
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
        response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PATCH, DELETE, OPTIONS'

        return response

    return app
