from sqlmodel import SQLModel, Session, create_engine

SQLALCHEMY_DATABASE_URL = "postgresql://postgres:@localhost:5432/bd_tp4_backend"

engine = create_engine(SQLALCHEMY_DATABASE_URL, echo=False)


def get_session():
    with Session(engine) as session:
        yield session


def init_db():
    SQLModel.metadata.create_all(engine)
