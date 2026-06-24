export interface CategoriaRead {
  id: number;
  nombre: string;
  descripcion: string | null;
  parent_id: number | null;
  imagen_url: string[];
  orden_display: number;
}

export interface CategoriaTree extends CategoriaRead {
  subcategorias: CategoriaTree[];
}

export interface CategoriaCreate {
  nombre: string;
  descripcion?: string | null;
  parent_id?: number | null;
  imagen_url?: string[];
  orden_display?: number;
}

export interface CategoriaUpdate {
  nombre?: string | null;
  descripcion?: string | null;
  parent_id?: number | null;
  imagen_url?: string[] | null;
  orden_display?: number | null;
}
