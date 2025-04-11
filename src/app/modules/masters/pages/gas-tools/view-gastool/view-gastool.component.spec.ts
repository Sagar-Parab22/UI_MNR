import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewGastoolComponent } from './view-gastool.component';

describe('ViewGastoolComponent', () => {
  let component: ViewGastoolComponent;
  let fixture: ComponentFixture<ViewGastoolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewGastoolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewGastoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
