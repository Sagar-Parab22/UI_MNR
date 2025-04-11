import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEdiComponent } from './list-edi.component';

describe('ListEdiComponent', () => {
  let component: ListEdiComponent;
  let fixture: ComponentFixture<ListEdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEdiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
