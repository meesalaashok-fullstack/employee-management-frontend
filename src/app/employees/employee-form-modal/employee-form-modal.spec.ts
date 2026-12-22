import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeFormModal } from './employee-form-modal';

describe('EmployeeFormModal', () => {
  let component: EmployeeFormModal;
  let fixture: ComponentFixture<EmployeeFormModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeFormModal],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeFormModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
