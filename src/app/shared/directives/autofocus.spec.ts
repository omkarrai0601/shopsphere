import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Autofocus } from './autofocus';

@Component({
  imports: [Autofocus],
  template: `<input id="first" /><input id="second" appAutofocus />`,
})
class TestHost {}

describe('Autofocus', () => {
  it('puts the cursor in the element that has appAutofocus', async () => {
    const fixture = TestBed.createComponent(TestHost);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();

    expect(document.activeElement?.id).toBe('second');
  });
});
