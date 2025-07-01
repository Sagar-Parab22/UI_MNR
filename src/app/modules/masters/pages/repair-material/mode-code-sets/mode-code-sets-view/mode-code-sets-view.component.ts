import { Component, inject, Input } from "@angular/core";
import { AddModeCodeComponent } from "../add-mode-code/add-mode-code.component";
import { ModeCodeListComponent } from "../mode-code-list/mode-code-list.component";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { MastersService } from "../../../../services/masters.service";
import { CommonModule } from "@angular/common";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  Validators,
} from "@angular/forms";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { RepairSet } from "../../../../models/mode-code-set/modeCodeSet.interface";
import { DataSharingService } from "../services/modecode.service";
import { UserUtil } from "../../../../../../shared/utils/userDetails.utils";

@Component({
  selector: "app-mode-code-sets-view",
  standalone: true,
  imports: [
    AddModeCodeComponent,
    ModeCodeListComponent,
    RouterModule,
    CommonModule,
    FormsModule,
  ],
  templateUrl: "./mode-code-sets-view.component.html",
  styleUrl: "./mode-code-sets-view.component.css",
})
export class ModeCodeSetsViewComponent {
  modeCodeSetData: any;
  modeCodeSetId: number | string;
  form: FormGroup;
  route = inject(ActivatedRoute);
  router = inject(Router);
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  isEditMode = false;
  isSubmitting = false;
  Name: string;
  Code: string;
  IsActive: boolean;
  userName: string;
  editedModeName: string = "";
  editedStatus: boolean = false;
  constructor(
    private fb: FormBuilder,
    private dataService: DataSharingService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      Code: ["", Validators.required],
      Name: ["", Validators.required],
      IsActive: [true],
    });

    this.route.queryParams.subscribe((params) => {
      this.modeCodeSetId = params["id"];
    });

    this.masterService.viewModeCodeSetById(this.modeCodeSetId).subscribe(
      (data: any) => {
        this.modeCodeSetData = data[0];
        this.Code = this.modeCodeSetData?.Code;
        // Bind values after data is loaded
        this.editedModeName = this.modeCodeSetData?.Name || "";
        // this.Name = this.modeCodeSetData?.Name;
        this.editedStatus = this.modeCodeSetData?.IsActive ?? true;
        this.sendData();
      },
      (error: any) => {
        console.error("Error fetching component data:", error);
      }
    );
    const userData = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.userName = userData.DisplayName;
  }

  sendData() {
    this.dataService.updateData({ Code: this.Code });
  }

  // editModeCodeSet() {
  //   this.router.navigate(["masters/repair-material/mode-code-sets/view"], {
  //     queryParams: { id: this.modeCodeSetId },
  //   });
  // }

  editModeCodeSet() {
    this.isEditMode = true;
    this.editedModeName = this.modeCodeSetData?.Name || "";
    this.editedStatus = this.modeCodeSetData?.IsActive || false;
  }

  saveModeCodeSet() {
    //debugger;
    const repairset: RepairSet = {
      ID: this.modeCodeSetData?.ID,
      Code: this.modeCodeSetData?.Code,
      Name: this.editedModeName,
      IsActive: this.editedStatus,
      CrtBy: UserUtil.getUserDetailID(),
      mdByTokenID: UserUtil.getUserDetailID(),
    };

    this.masterService.updateModeCodeSet(repairset).subscribe({
      next: (response) => {
        this.sharedService.triggerRefresh();
        this.isSubmitting = false;
        this.form.reset();
        this.sharedService.setSuccessMessage(
          "Mode Code Set updated successfully."
        );
        this.router.navigate([
          "masters/repair-material/mode-code-sets/add-component",
        ]);
      },
    });
    this.Name = this.editedModeName;
    this.IsActive = this.editedStatus;
    this.modeCodeSetData.Name = this.editedModeName;
    this.modeCodeSetData.IsActive = this.editedStatus;
    this.isEditMode = false;
  }

  onNameChange(event: any) {
    this.Name = event.target.value.trim();
  }

  onStatusChange(event: any) {
    const selectedValue = event.target.value;
    if (selectedValue === "0: true") {
      this.IsActive = true;
    } else if (selectedValue === "false") {
      this.IsActive = false;
    }
  }

  cancelEdit() {
    this.isEditMode = false;
  }

  onReset() {
    this.editedModeName = "";
    this.editedStatus = true;
  }
}
