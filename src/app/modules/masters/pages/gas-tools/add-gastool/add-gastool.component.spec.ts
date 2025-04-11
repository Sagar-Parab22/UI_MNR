import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGastoolComponent } from './add-gastool.component';

describe('AddGastoolComponent', () => {
  let component: AddGastoolComponent;
  let fixture: ComponentFixture<AddGastoolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddGastoolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddGastoolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
