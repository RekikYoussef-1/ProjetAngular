import { CanDeactivateFn } from '@angular/router';

export interface CanDeactivateForm {
  canDeactivate(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<CanDeactivateForm> = component =>
  component.canDeactivate();
