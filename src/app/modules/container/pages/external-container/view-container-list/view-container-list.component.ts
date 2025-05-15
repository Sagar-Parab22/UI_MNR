import { CommonModule } from '@angular/common';
import { Component, OnInit,OnDestroy, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';
import { BaseApiService } from '../../../../../shared/service/base-api.service';
import { Observable, Subject, takeUntil } from 'rxjs';
import { EstimateCreationListService } from '../../../services/estimation_creation_list.service';
import { ContainerService } from '../../../services/container.service';
import { LIST_EXTERNAL_CONTAINERS_COLUMNS } from '../../../table-configs/external-containers.columns';
import { TableColumnSort } from '../../../../masters/models/table-col-sort';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';

@Component({
  selector: 'app-view-container-list',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent, SortableTableComponent],
  templateUrl: './view-container-list.component.html',
  styleUrl: './view-container-list.component.css',
})
export class ViewContainerListComponent implements OnInit,OnDestroy {
  containerList: any[] = [];
  private destroy$ = new Subject<void>();
  ContainerListData$ = new Observable<any>();
  private containerService = inject(ContainerService);
  columns: TableColumnSort[] = LIST_EXTERNAL_CONTAINERS_COLUMNS;


  constructor(private baseApiService: BaseApiService,
    private router: Router) {
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


  ngOnInit(): void {
    this.fetchEstimationList();
  }

  fetchEstimationList(): void {
    // this.containerService.getEstimationList().pipe(takeUntil(this.destroy$)).subscribe((data: any) => {
    //   console.log(data);
    //   this.containerList = data;
      this.ContainerListData$ = this.containerService.getEstimationList().pipe(
        // map(locations => {
        //   if (status === 'Active') {
        //     return locations.filter(loc => loc.IsActive === true);
        //   } else if (status === 'Inactive') {
        //     return locations.filter(loc => loc.IsActive === false);
        //   }
        //   return locations;
        // })
      );
  }


  addNewContainer() {
    this.router.navigate(['/container/add']);
  }

  handleLinkClick(row: any): void {
    this.router.navigate(['container/view'], {
      queryParams: { id: row.ID }
    });
  }
}
