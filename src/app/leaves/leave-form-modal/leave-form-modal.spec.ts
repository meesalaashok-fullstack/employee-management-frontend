import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LeaveFormModal } from './leave-form-modal';

describe('LeaveFormModal', () => {
  let component: LeaveFormModal;
  let fixture: ComponentFixture<LeaveFormModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveFormModal],
    }).compileComponents();

    fixture = TestBed.createComponent(LeaveFormModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
