import { Directive, Input, HostBinding, OnChanges } from '@angular/core';
import { isOverdueDate } from '../utils/date.utils';

/**
 * OverdueDirective — visually flags a watchlist item whose dueDate has passed.
 *
 * Usage:
 *   <div appOverdue [dueDate]="film.dueDate" [done]="film.status !== 'watchlist'">
 *
 * Rules:
 *  - If `done` is true (film watched/dropped) → no classes added.
 *  - If `dueDate` is null/undefined → no classes added, no error.
 *  - If `done` is false AND dueDate < today → adds border-red-500 bg-red-50.
 */
@Directive({
  selector: '[appOverdue]',
  standalone: true,
})
export class OverdueDirective implements OnChanges {
  @Input() dueDate?: string | null;
  @Input() done = false;

  @HostBinding('class') hostClass = '';

  ngOnChanges(): void {
    this.hostClass = isOverdueDate(this.dueDate, this.done)
      ? 'border-red-500 bg-red-50'
      : '';
  }
}
