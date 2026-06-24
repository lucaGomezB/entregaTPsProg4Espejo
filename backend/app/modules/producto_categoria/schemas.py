from pydantic import BaseModel


class ProductoCategoriaBase(BaseModel):
    producto_id: int
    categoria_id: int
    activo: bool = True


class ProductoCategoriaCreate(ProductoCategoriaBase):
    pass


class ProductoCategoriaRead(ProductoCategoriaBase):
    id: int
