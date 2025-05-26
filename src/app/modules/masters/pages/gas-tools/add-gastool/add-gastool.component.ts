import { Component, inject, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NzButtonModule } from "ng-zorro-antd/button";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { GasTools } from "../../../models/gas-tools/add-gastools.interface";
import { MastersService } from "../../../services/masters.service";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { ActivatedRoute, Router } from "@angular/router";
import { getAuditFields } from "../../../../../shared/utils/form.utils";

@Component({
  selector: "app-add-gastool",
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    NzIconModule,
    ReactiveFormsModule,
  ],
  templateUrl: "./add-gastool.component.html",
  styleUrl: "./add-gastool.component.css",
})
export class AddGastoolComponent {
  gasToolForm: FormGroup;
  showForm: boolean = true;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  route = inject(ActivatedRoute);
  gasToolId: string;
  operationType: string;
  gasToolData: any;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.initForm();
  }

  // Initialize the form group
  initForm(): void {
    const isEditMode = this.route.snapshot.params["id"] ? true : false;

    this.gasToolForm = this.fb.group({
      ID: [0],
      Description: ["", Validators.required],
      Nsseries: ["", Validators.required],
      NPiece: ["", Validators.required],
      RoleModel: ["", Validators.required],
      Loud: ["", Validators.required],
      ControlDate: ["", Validators.required],
      DateOfPurchase: ["", Validators.required],
      IsActive: [true],
      CrtByTokenID: [0],
      MdByTokenID: [null],
      MdDate: [null],
      ...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });

    this.route.queryParams.subscribe((params) => {
      this.gasToolId = params["id"];
      if (Number(this.gasToolId) > 0) {
        this.operationType = "Edit";

        this.masterService.viewGasToolById(this.gasToolId).subscribe(
          (data: any) => {
            this.gasToolData = data[0];
            this.gasToolForm.patchValue(data[0]);
            console.log(this.gasToolData);
          },
          (error) => {
            console.error("Error fetching component data:", error);
          }
        );
      } else {
        this.operationType = "Add";
      }
    });
  }

  // Toggle the form visibility
  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  // // Handle form submission
  // onSubmit(): void {
  //   if (this.gasToolForm.valid) {
  //     //console.log('Form Submitted:', this.gasToolForm.value);
  //     this.masterService.addGasTools(this.gasToolForm.value).subscribe({
  //       next: (res: any) => {
  //         console.log(res);
  //       },
  //       error: (err: any) => {
  //         console.log(err);
  //       },
  //     });
  //   } else {
  //     console.log('Form is invalid');
  //   }
  // }

  onSubmit(): void {
    if (this.gasToolForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    console.log("Form Data:", this.gasToolForm.value);
    if (this.operationType == "Add") {
      this.masterService.addGasTools(this.gasToolForm.value).subscribe({
        next: (response) => {
          console.log("Component added successfully:", response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.gasToolForm.reset();
          this.sharedService.setSuccessMessage("Gas Tool added successfully.");
          this.masterService.viewGasTools();
        },
        error: (error) => {
          console.error("Error adding component:", error);
          this.isSubmitting = false;
        },
      });
    } else {
      this.masterService.updateGasTools(this.gasToolForm.value).subscribe({
        next: (response) => {
          console.log("Gas Tool updated successfully:", response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.gasToolForm.reset();
          this.masterService.viewGasTools();
          this.sharedService.setSuccessMessage(
            "Gas Tool updated successfully."
          );
          this.router.navigate(["masters/gas-tools"]);
        },
      });
    }
  }

  onReset(): void {
    this.gasToolForm.reset({ IsActive: true });
  }

  // Reset form fields
  onCancel(): void {
    this.router.navigate(["masters/gas-tools"]);
  }
}
