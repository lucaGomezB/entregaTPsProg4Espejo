export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  stock_minimo: number;
  activo: boolean;
}

export interface ProductoFormData {
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  stock_minimo: number;
  activo: boolean;
}

export interface ProductoCategoriaRel {
  id: number;
  producto_id: number;
  categoria_id: number;
  activo: boolean;
}
