import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrinkdetailsComponent } from './drinkdetails.component';

describe('DrinkdetailsComponent', () => {
  let component: DrinkdetailsComponent;
  let fixture: ComponentFixture<DrinkdetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DrinkdetailsComponent]
    });
    fixture = TestBed.createComponent(DrinkdetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
