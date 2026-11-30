from pydantic import BaseModel, Field


class LoginEntrada(BaseModel):
    email: str
    password: str


class RegistroEntrada(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(max_length=160)
    password: str = Field(min_length=8, max_length=128)
    program: str = Field(default="", max_length=120)


class UsuarioSalida(BaseModel):
    id: str
    name: str
    email: str
    role: str
    program: str = ""
