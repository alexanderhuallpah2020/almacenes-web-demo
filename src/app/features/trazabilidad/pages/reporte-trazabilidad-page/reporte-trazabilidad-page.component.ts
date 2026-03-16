import { Component } from '@angular/core';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { TopbarComponent } from '../../components/topbar/topbar.component';
import { TrazabilidadTableComponent } from '../../components/trazabilidad-table/trazabilidad-table.component';

@Component({
  selector: 'alm-reporte-trazabilidad-page',
  standalone: true,
  imports: [SidebarComponent, TopbarComponent, TrazabilidadTableComponent],
  templateUrl: './reporte-trazabilidad-page.component.html',
  styleUrl: './reporte-trazabilidad-page.component.scss',
})
export class ReporteTrazabilidadPageComponent {}
