import { Component, signal, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { TrazabilidadItem } from '../../models/trazabilidad.model';
import { TRAZABILIDAD_MOCK } from '../../data/trazabilidad.mock';

@Component({
  selector: 'alm-trazabilidad-table',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './trazabilidad-table.component.html',
  styleUrl: './trazabilidad-table.component.scss',
})
export class TrazabilidadTableComponent {
  allItems = signal<TrazabilidadItem[]>([]);
  pageSize = signal(10);
  currentPage = signal(1);

  pageSizeOptions = [5, 10, 20, 50];

  displayedItems = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.allItems().slice(start, start + this.pageSize());
  });

  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.allItems().length / this.pageSize()))
  );

  rangeLabel = computed(() => {
    const total = this.allItems().length;
    if (total === 0) return '0 - 0 de 0';
    const start = (this.currentPage() - 1) * this.pageSize() + 1;
    const end = Math.min(this.currentPage() * this.pageSize(), total);
    return `${start} - ${end} de ${total}`;
  });

  consultar(): void {
    this.allItems.set([...TRAZABILIDAD_MOCK]);
    this.currentPage.set(1);
  }

  onPageSizeChange(event: Event): void {
    this.pageSize.set(Number((event.target as HTMLSelectElement).value));
    this.currentPage.set(1);
  }

  prevPage(): void {
    if (this.currentPage() > 1) this.currentPage.update((p) => p - 1);
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) this.currentPage.update((p) => p + 1);
  }

  generarReporte(item: TrazabilidadItem): void {
    console.log('Generar reporte para:', item);
  }
}
