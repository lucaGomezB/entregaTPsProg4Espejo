export interface Categoria {
  id: number;
  codigo: string;
  descripcion: string;
  activo: boolean;
}

export interface CategoriaFormData {
  codigo: string;
  descripcion: string;
  activo: boolean;
}
