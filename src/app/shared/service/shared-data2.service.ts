import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({ providedIn: "root" })
export class SharedDataService2 {
  private refreshTrigger = new BehaviorSubject<boolean>(false);
  refresh$ = this.refreshTrigger.asObservable();

  private statusMessageSubject = new BehaviorSubject<string | null>(null);
  private statusTypeSubject = new BehaviorSubject<"success" | "error">(
    "success"
  );

  statusMessage$ = this.statusMessageSubject.asObservable();
  statusType$ = this.statusTypeSubject.asObservable();

  triggerRefresh() {
    this.refreshTrigger.next(true);
  }

  setStatusMessage(
    message: string | null,
    type: "success" | "error" = "success"
  ) {
    this.statusMessageSubject.next(message);
    this.statusTypeSubject.next(type);
  }

  setStatusType(type: "success" | "error") {
    this.statusTypeSubject.next(type);
  }

  clearStatusMessage() {
    this.statusMessageSubject.next(null);
  }
}
