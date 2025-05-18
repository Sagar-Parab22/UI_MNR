import { CommonModule } from '@angular/common';
import { Component, Injector, OnDestroy, OnInit } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { LoggerHolderMixin } from '../../../../../../shared/mixins/Logger.mixin';
import { Subject, takeUntil } from 'rxjs';
import { LocationCode } from '../damage-reporting.interface';

@Component({
  selector: 'app-estimation-list',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './estimation-list.component.html',
  styleUrl: './estimation-list.component.css',
})
export class EstimationListComponent extends LoggerHolderMixin(class{constructor(public injector : Injector){}}) implements OnInit,OnDestroy  {
  
  private destroy$ = new Subject<void>();
  // private LocationCodeList : LocationCode[];

  constructor(public inject : Injector){
    super(inject);
    debugger
  }

  ngOnInit(): void {
    // this.getLocationCode();
  }

  estimationList = [
    {
      modeCode: '03-5121',
      modeDescription: `Door Panel - Replace –\n1954x943x2.0 mm (For 8'6" containers)`,
      locationCode: 'LT5N',
      compCode: 'Roof bow holder',
      damageType: 'BU – Bulged',
      repairType: 'AC - Air clean',
      length: '0.00',
      width: '0.00',
      height: '0.00',
    },
  ];


  removeItem(item: any) {
    this.estimationList = this.estimationList.filter((est) => est !== item);
  }

  // getLocationCode(){
  //   let siteID : number  = 4;
  //   let LocationCode : string  = "";

  //   this.estimation_list.getLocationCode(siteID,LocationCode).pipe(takeUntil(this.destroy$)).subscribe({
  //     next: (data) => {
  //       debugger
  //       this.LocationCodeList = data
  //     },
  //     error: (error) => {
  //       this.logger?.error("Error Occured",error,this.constructor.name,"getLocationCode");
  //     },
  //   })
  // }




  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
