import { Directive, ElementRef, HostListener } from '@angular/core';


@Directive({
selector: '[appHighlight]',
standalone: true
})
export class Directives {
constructor(private el: ElementRef) {}


@HostListener('mouseenter') onEnter(){
this.el.nativeElement.style.backgroundColor = '#e3f2fd';
}


@HostListener('mouseleave') onLeave(){
this.el.nativeElement.style.backgroundColor = 'white';
}
}