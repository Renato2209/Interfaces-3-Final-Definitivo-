import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';

@NgModule({
  declarations: [DashboardLayoutComponent],
  imports: [SharedModule],
  exports: [DashboardLayoutComponent]
})
export class LayoutModule {}
