import { Directive, HostListener, ElementRef } from "@angular/core";

@Directive({
  selector: "[appUppercase]",
  standalone: true,
})
export class UppercaseDirective {
  constructor(private el: ElementRef<HTMLInputElement>) {}

  @HostListener("input", ["$event"]) onInputChange(event: Event) {
    const input = this.el.nativeElement;
    const cursorPos = input.selectionStart ?? input.value.length;
    const upper = input.value.toUpperCase();
    debugger;
    if (input.value !== upper) {
      input.value = upper;
      input.setSelectionRange(cursorPos, cursorPos);
    }
  }
}
