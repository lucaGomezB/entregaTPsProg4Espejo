class AppError(Exception):
    def __init__(self, detail: str = "Application error"):
        self.detail = detail


class NotFoundError(AppError):
    def __init__(self, entity: str, entity_id: int | str):
        super().__init__(detail=f"{entity} con id={entity_id} no encontrado")


class DuplicateError(AppError):
    def __init__(self, entity: str, field: str, value: str):
        super().__init__(detail=f"Ya existe {entity} con {field}={value}")


class BusinessRuleError(AppError):
    def __init__(self, detail: str):
        super().__init__(detail=detail)
