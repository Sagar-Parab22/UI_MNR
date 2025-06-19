import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";

@Component({
  selector: "app-dump-report",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./dump-report.component.html",
  styleUrl: "./dump-report.component.css",
})
export class DumpReportComponent {
  dumpReportForm: FormGroup;
  private readonly fb = inject(FormBuilder);

  ngOnInit() {
    this.dumpReportForm = this.fb.group({
      ValidFrom: ["", [Validators.required]],
      ValidUntil: ["", [Validators.required]],
      dumpReportCode: ["", [Validators.required]],
      reportName: ["", [Validators.required]],
      parentBusinessPartyCode: ["", [Validators.required]],
      depotCode: ["", [Validators.required]],
    });
  }
  depotList = [
    { name: "ALL", value: "ALL" },
    { name: "Mumbai", value: "MUM" },
    { name: "Chennai", value: "CHE" },
    // ... other depots
  ];
}
