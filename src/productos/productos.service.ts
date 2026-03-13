import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductosService {
  
  private productos: Producto[] = [];

  
  create(createProductoDto: CreateProductoDto) {
    const nuevoProducto: Producto = {
      ...createProductoDto,
    };
    this.productos.push(nuevoProducto);
    return nuevoProducto;
  }

  
  findAll() {
    return this.productos;
  }

  
  findOne(id: number) {
    const producto = this.productos.find(p => p.id === id);
    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    return producto;
  }

  
  update(id: number, updateProductoDto: UpdateProductoDto) {
    const index = this.productos.findIndex(p => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    this.productos[index] = {
      ...this.productos[index],
      ...updateProductoDto,
    };
    return this.productos[index];
  }

  
  remove(id: number) {
    const index = this.productos.findIndex(p => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }
    
    const eliminado = this.productos.splice(index, 1);
    return eliminado[0];
  }
}

//"C:\Users\aleja\OneDrive\Desktop\examen_pin\backend-productos\src\productos\productos.service.ts"