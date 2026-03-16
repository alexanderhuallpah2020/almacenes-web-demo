import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'alm-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  almacenesExpanded = signal(true);
  mantenimientoExpanded = signal(false);

  toggleAlmacenes(): void {
    this.almacenesExpanded.update((v) => !v);
  }

  toggleMantenimiento(): void {
    this.mantenimientoExpanded.update((v) => !v);
  }
}
