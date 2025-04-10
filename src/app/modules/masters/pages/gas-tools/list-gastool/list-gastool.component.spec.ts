import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGastoolComponent } from './list-gastool.component';

describe('ListGastoolComponent', () => {
  let component: ListGastoolComponent;
  let fixture: ComponentFixture<ListGastoolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListGastoolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGastoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
