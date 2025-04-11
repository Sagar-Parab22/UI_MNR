import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEdiComponent } from './edit-edi.component';

describe('EditEdiComponent', () => {
  let component: EditEdiComponent;
  let fixture: ComponentFixture<EditEdiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditEdiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEdiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
