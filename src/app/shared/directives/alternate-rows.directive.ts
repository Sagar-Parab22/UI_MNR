import { Directive, ElementRef, inject, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAlternateRows]',
  standalone: true
})
export class AlternateRowsDirective implements OnInit {

  @Input() appAlternateRows!: number;
  el = inject(ElementRef);
  renderer = inject(Renderer2);

  constructor() { }
  ngOnInit(): void {
    if (this.appAlternateRows % 2 === 0) {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#DEFAFF');
    }
  }

}
