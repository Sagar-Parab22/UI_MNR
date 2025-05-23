import { CommonModule } from '@angular/common';
import { Component, Injector, OnDestroy, OnInit } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { LoggerHolderMixin } from '../../../../../../shared/mixins/Logger.mixin';
import { Subject, takeUntil } from 'rxjs';
import { IndexDbServiceService } from '../service/index-db-service.service';

interface ContainerData {
  ID: number;
  ContainerNo: string;
  Code: string;
  ISOSzType: string;
  EstimateNo: string;
  ModeCode?: string;
  ModeDescription?: string;
  LocationCode?: string;
  CompCode?: string;
  RP1?: string;
  RP2?: string;
  Length?: number;
  Width?: number;
  Height?: number;
  Qty?: number;
  Max?: number;
  PartNo1?: string;
  PartNo2?: string;
  PartNo3?: string;
  PartNo4?: string;
  PartNo5?: string;
  Responsible?: string;
  MaterialRate?: number;
  LabourHrs?: number;
  MaterialCharges?: number;
  LabourCharges?: number;
  TotalCharges?: number;
}

@Component({
  selector: 'app-estimation-list',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './estimation-list.component.html',
  styleUrl: './estimation-list.component.css',
})
export class EstimationListComponent extends LoggerHolderMixin(class{constructor(public injector : Injector){}}) implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  estimationList: ContainerData[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    public inject: Injector,
    private indexDbService: IndexDbServiceService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.loadEstimations();
  }

  loadEstimations(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.indexDbService.getData("T_Container", "MNRKey")
      .then((res) => {
        if (res) {
          // Ensure we always have an array
          this.estimationList = Array.isArray(res) ? res : [res];
          console.log('Loaded estimation data:', this.estimationList);
        } else {
          this.estimationList = [];
        }
      })
      
      .catch((error) => {
        this.logger?.error(
          "Error loading estimations",
          error,
          this.constructor.name,
          "loadEstimations"
        );
        this.errorMessage = 'Failed to load estimations';
        this.estimationList = [];
      })
      .finally(() => {
        this.isLoading = false;
      });
  }

  removeItem(item: ContainerData): void {
    const index = this.estimationList.indexOf(item);
    if (index > -1) {
      this.estimationList.splice(index, 1);
      // Here you can add logic to persist the change to IndexDB if needed
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
