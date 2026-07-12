import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataBuinding } from './data-buinding';

describe('DataBuinding', () => {
  let component: DataBuinding;
  let fixture: ComponentFixture<DataBuinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataBuinding],
    }).compileComponents();

    fixture = TestBed.createComponent(DataBuinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
