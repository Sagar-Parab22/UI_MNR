import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthtokenComponent } from './authtoken.component';

describe('AuthtokenComponent', () => {
  let component: AuthtokenComponent;
  let fixture: ComponentFixture<AuthtokenComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuthtokenComponent]
    });
    fixture = TestBed.createComponent(AuthtokenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
