import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('should create the app', async () => {
    const fixture = await TestBed.configureTestingModule({
      imports: [App],
    }).createComponent(App);

    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should start with count 0', async () => {
    const fixture = await TestBed.configureTestingModule({
      imports: [App],
    }).createComponent(App);

    const app = fixture.componentInstance;
    expect(app.count()).toBe(0);
  });

  it('should increment the count', async () => {
    const fixture = await TestBed.configureTestingModule({
      imports: [App],
    }).createComponent(App);

    const app = fixture.componentInstance;
    app.increment();

    expect(app.count()).toBe(1);
  });
});