import { Component, Injector, Input, OnDestroy, OnInit } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { LogClass } from '../../../../../../shared/utils/logger';
import { LoggerHolderMixin } from '../../../../../../shared/mixins/Logger.mixin';
import { Subject, takeUntil } from 'rxjs';
import { AddPartService } from '../service/Add-Part.service';


@LogClass()
@Component({
  selector: 'app-add-part',
  standalone: true,
  imports: [NzIconModule],
  templateUrl: './add-part.component.html',
  styleUrl: './add-part.component.css',
})
export class AddPartComponent extends LoggerHolderMixin(class{constructor(public injector : Injector){}}) implements OnInit,OnDestroy {
  @Input() partIndex!: number;
  private destroy$ = new Subject<void>();

  constructor(public inject : Injector,private addPartService : AddPartService){
    super(inject);
  }

  ngOnInit(): void {
  }

  // getLocationCode() {
  //   let siteID: number = 4;
  //   let LocationCode: string = "";

  //   this.addPartService
  //     .getPartCode(siteID, LocationCode)
  //     .pipe(takeUntil(this.destroy$))
  //     .subscribe({
  //       next: (data: any) => {
  //         // this.LocationCodeList = data;
  //       },
  //       error: (error) => {
  //         this.logger?.error(
  //           "Error Occured",
  //           error,
  //           this.constructor.name,
  //           "getLocationCode"
  //         );
  //       },
  //     });
  // }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
 
}
