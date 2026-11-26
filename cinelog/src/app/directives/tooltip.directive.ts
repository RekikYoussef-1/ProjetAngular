import {
  Directive,
  Input,
  HostListener,
  ElementRef,
  Renderer2,
  OnDestroy,
} from '@angular/core';

/**
 * TooltipDirective — shows a floating tooltip on mouseenter.
 *
 * Usage: <span [appTooltip]="film.description">truncated text…</span>
 *
 * - Creates a <span> tooltip element via Renderer2 (no innerHTML).
 * - Positions it below and slightly right of the host element.
 * - Removes it on mouseleave.
 */
@Directive({
  selector: '[appTooltip]',
  standalone: true,
})
export class TooltipDirective implements OnDestroy {
  @Input('appTooltip') tooltipText = '';

  private tooltipEl: HTMLElement | null = null;

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2,
  ) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (!this.tooltipText) return;
    this.createTooltip();
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.destroyTooltip();
  }

  private createTooltip(): void {
    if (this.tooltipEl) return;

    // Create <span> container
    const tooltip: HTMLElement = this.renderer.createElement('span');

    // Create text node — no innerHTML!
    const text = this.renderer.createText(this.tooltipText);
    this.renderer.appendChild(tooltip, text);

    // Apply classes
    const classes = [
      'absolute', 'z-50', 'left-0', 'top-full', 'mt-1',
      'w-72', 'max-w-xs',
      'rounded-xl', 'shadow-lg',
      'bg-teal-900', 'text-white', 'text-xs',
      'px-3', 'py-2',
      'pointer-events-none',
      'whitespace-normal', 'leading-relaxed',
    ];
    classes.forEach(c => this.renderer.addClass(tooltip, c));

    // Make host relatively positioned
    this.renderer.addClass(this.el.nativeElement, 'relative');

    this.renderer.appendChild(this.el.nativeElement, tooltip);
    this.tooltipEl = tooltip;
  }

  private destroyTooltip(): void {
    if (this.tooltipEl) {
      this.renderer.removeChild(this.el.nativeElement, this.tooltipEl);
      this.tooltipEl = null;
    }
  }

  ngOnDestroy(): void {
    this.destroyTooltip();
  }
}

