import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartsContractComponent } from './parts-contract.component';

describe('PartsContractComponent', () => {
  let component: PartsContractComponent;
  let fixture: ComponentFixture<PartsContractComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartsContractComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartsContractComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
