import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyRequestssComponent } from './my-requestss.component';

describe('MyRequestssComponent', () => {
  let component: MyRequestssComponent;
  let fixture: ComponentFixture<MyRequestssComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyRequestssComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyRequestssComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
