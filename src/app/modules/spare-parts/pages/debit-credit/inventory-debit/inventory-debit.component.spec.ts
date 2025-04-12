import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryDebitComponent } from './inventory-debit.component';

describe('InventoryDebitComponent', () => {
  let component: InventoryDebitComponent;
  let fixture: ComponentFixture<InventoryDebitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryDebitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventoryDebitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
