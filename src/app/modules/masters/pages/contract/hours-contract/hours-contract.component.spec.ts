import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HoursContractComponent } from './hours-contract.component';

describe('HoursContractComponent', () => {
  let component: HoursContractComponent;
  let fixture: ComponentFixture<HoursContractComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HoursContractComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HoursContractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
