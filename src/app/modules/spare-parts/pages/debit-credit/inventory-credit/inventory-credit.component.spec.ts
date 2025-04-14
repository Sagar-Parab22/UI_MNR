import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryCreditComponent } from './inventory-credit.component';

describe('InventoryCreditComponent', () => {
  let component: InventoryCreditComponent;
  let fixture: ComponentFixture<InventoryCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryCreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventoryCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
