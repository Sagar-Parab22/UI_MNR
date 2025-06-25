import { FormBuilder } from "@angular/forms";
import { UserUtil } from "./userDetails.utils";

export function getAuditFields(fb: FormBuilder, mode: "create" | "edit") {
  const userDetailID = UserUtil.getUserDetailID();
  if (mode === "create") {
    return fb.group({
      crtByTokenID: [userDetailID],
    });
  } else {
    return fb.group({
      mdByTokenID: [userDetailID],
      mdDate: [new Date().toISOString()],
    });
  }
}
