import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function isFieldOneEqualFieldTwo(field1: string, field2: string): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const field1Value = formGroup.get(field1)?.value;
    const field2Value = formGroup.get(field2)?.value;

    return field1Value === field2Value ? null : { passwordsNotEqual: true };
  };
}
