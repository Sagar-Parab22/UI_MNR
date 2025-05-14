import { CommonModule } from '@angular/common';
import { Component, OnInit,OnDestroy } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';
import { BaseApiService } from '../../../../../shared/service/base-api.service';
import { Subject, takeUntil } from 'rxjs';
import { EstimateCreationListService } from '../../../services/estimation_creation_list.service';

@Component({
  selector: 'app-view-container-list',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent],
  templateUrl: './view-container-list.component.html',
  styleUrl: './view-container-list.component.css',
})
export class ViewContainerListComponent implements OnInit,OnDestroy {
  containerList: any[] = [];
  private destroy$ = new Subject<void>();
  constructor(private baseApiService: BaseApiService,private estimateCreationService: EstimateCreationListService,private router: Router) {
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }


  ngOnInit(): void {
    this.fetchEstimationList();
  }

  fetchEstimationList(): void {
    debugger; 
    this.estimateCreationService.getEstimationList().pipe(takeUntil(this.destroy$)).subscribe((data: any) => {
      console.log(data);
      this.containerList = data;
    });
  }

  // containerList = [
  //   {
  //     containerNo: 'ATTU4939303',
  //     operator: 'MAERSK INDIA LTD.',
  //     isoSizeType: '2000',
  //     estimationId: '231232331',
  //     estimationStatus: 'Approved',
  //     conditionCode: 'DAMAGE',
  //     qualityCode: 'DAMAGE',
  //     wojoStatus: 'Pending',
  //   },
  //   {
  //     containerNo: 'ATTU4939303',
  //     operator: 'MAERSK INDIA LTD.',
  //     isoSizeType: '2000',
  //     estimationId: '231232331',
  //     estimationStatus: '-',
  //     conditionCode: 'DAMAGE',
  //     qualityCode: 'DAMAGE',
  //     wojoStatus: '-',
  //   },
  //   // ...more rows
  // ];

  addNewContainer() {
    this.router.navigate(['/container/add']);
  }

  handleLinkClick(row: any): void {
    this.router.navigate(['container/view/:id'], {
      queryParams: { id: row.ID }
    });
  }
}
