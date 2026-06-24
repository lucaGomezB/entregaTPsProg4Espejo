export interface ProductoRead {
  id: number;
  nombre: string;
  descripcion: string | null;
  receta: string | null;
  precio_base: number;
  precio_actual: number;
  imagenes_url: string[];
  stock_cantidad: number;
  tiempo_prep_min: number;
  disponible: boolean;
  es_insumo: boolean;
  tiene_ingredientes: boolean;
  unidad_medida_id: number | null;
  unidad_medida_simbolo: string | null;
}

export interface IngredienteAsignado {
  ingrediente_id: number;
  cantidad: number;
  es_removible: boolean;
  es_principal: boolean;
  orden: number;
  unidad_medida_id: number | null;
}

export interface ProductoCreate {
  nombre: string;
  descripcion?: string | null;
  receta?: string | null;
  precio_base?: number;
  precio_actual?: number | null;
  imagenes_url?: string[];
  stock_cantidad?: number;
  tiempo_prep_min?: number;
  disponible?: boolean;
  es_insumo?: boolean;
  categorias_ids: number[];
  categoria_principal_id?: number | null;
  ingredientes?: IngredienteAsignado[];
  unidad_medida_id?: number | null;
}

export interface ProductoUpdate {
  nombre?: string | null;
  descripcion?: string | null;
  receta?: string | null;
  precio_base?: number | null;
  precio_actual?: number | null;
  stock_cantidad?: number | null;
  tiempo_prep_min?: number | null;
  disponible?: boolean | null;
  es_insumo?: boolean | null;
  imagenes_url?: string[] | null;
  categorias_ids?: number[] | null;
  unidad_medida_id?: number | null;
  ingredientes?: IngredienteAsignado[] | null;
}

export interface ProductoIngredienteRead {
  ingrediente_id: number;
  ingrediente_nombre: string;
  cantidad: number;
  es_removible: boolean;
  es_principal: boolean;
  orden: number;
  es_alergeno: boolean;
  unidad_medida_id: number | null;
  unidad_medida_simbolo: string | null;
}

export interface ProductoCategoriaRead {
  categoria_id: number;
  categoria_nombre: string;
  es_principal: boolean;
}
