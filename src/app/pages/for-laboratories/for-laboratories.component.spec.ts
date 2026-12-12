import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForLaboratoriesComponent } from './for-laboratories.component';

describe('ForLaboratoriesComponent', () => {
  let component: ForLaboratoriesComponent;
  let fixture: ComponentFixture<ForLaboratoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForLaboratoriesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForLaboratoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
