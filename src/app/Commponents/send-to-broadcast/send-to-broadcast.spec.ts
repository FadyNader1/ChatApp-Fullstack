import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendToBroadcast } from './send-to-broadcast';

describe('SendToBroadcast', () => {
  let component: SendToBroadcast;
  let fixture: ComponentFixture<SendToBroadcast>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SendToBroadcast]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SendToBroadcast);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
