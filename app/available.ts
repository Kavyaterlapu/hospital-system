import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appAvailable]',
  standalone: true
})
export class Available {
  constructor(private el: ElementRef) {
    this.el.nativeElement.style.padding = '10px';
    this.el.nativeElement.style.margin = '5px';
    this.el.nativeElement.style.border = '2px solid #4caf50';
  }
}
