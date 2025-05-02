import { FormBuilder } from '@angular/forms';

export function getAuditFields(fb: FormBuilder, mode: 'create' | 'edit') {
    if (mode === 'create') {
      return fb.group({
        crtByTokenID: [Number(sessionStorage.getItem('userTokenID'))]
      });
    } else {
      return fb.group({
        mdByTokenID: [Number(sessionStorage.getItem('userTokenID'))],
        mdDate: [new Date().toISOString()]
      });
    }
  }