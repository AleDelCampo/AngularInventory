import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import Fuse from 'fuse.js';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-inventory',
  standalone: true,
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class InventoryComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  form: FormGroup;
  fuse!: Fuse<Product>;

  constructor(private ps: ProductService, private fb: FormBuilder) {
    this.form = this.fb.group({ name: '', qty: 0 });
  }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.ps.getProducts().subscribe(data => {
      this.products = data;
      this.filtered = data;
      this.fuse = new Fuse(data, { keys: ['name'], threshold: 0.3 });
    });
  }

  search(value: string) {
    if (!value) {
      this.filtered = this.products;
      return;
    }
    this.filtered = this.fuse.search(value).map(res => res.item);
  }

  add() {
    this.ps.addProduct(this.form.value).subscribe(() => this.load());
    this.form.reset({ name: '', qty: 0 });
  }

  increment(p: Product) {
    this.ps.updateProduct({ ...p, qty: p.qty + 1 }).subscribe(() => this.load());
  }

  decrement(p: Product) {
    if (p.qty > 0) {
      this.ps.updateProduct({ ...p, qty: p.qty - 1 }).subscribe(() => this.load());
    }
  }

  remove(p: Product) {
    this.ps.deleteProduct(p.id).subscribe(() => this.load());
  }
}
