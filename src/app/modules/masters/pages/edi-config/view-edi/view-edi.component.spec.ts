import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEdiComponent } from './view-edi.component';

describe('ViewEdiComponent', () => {
  let component: ViewEdiComponent;
  let fixture: ComponentFixture<ViewEdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewEdiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewEdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
