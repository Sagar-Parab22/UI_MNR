import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepairContractComponent } from './repair-contract.component';

describe('RepairContractComponent', () => {
  let component: RepairContractComponent;
  let fixture: ComponentFixture<RepairContractComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepairContractComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RepairContractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
