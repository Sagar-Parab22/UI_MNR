import { Component, Injector, Input, OnDestroy, OnInit } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { LogClass } from '../../../../../../shared/utils/logger';
import { LoggerHolderMixin } from '../../../../../../shared/mixins/Logger.mixin';
import { Subject } from 'rxjs';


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


  constructor(public inject : Injector){
    super(inject);

  }

 

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  ngOnInit(): void {
  }
}
