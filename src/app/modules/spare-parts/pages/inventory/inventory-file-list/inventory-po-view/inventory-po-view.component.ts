import { Component, inject } from "@angular/core";
import { InventoryFileViewComponent } from "../inventory-file-view/inventory-file-view.component";
import { SparesService } from "../../../../services/spares.service";
import { ActivatedRoute, Router } from "@angular/router";
import { CommonModule } from "@angular/common";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-inventory-po-view",
  standalone: true,
  imports: [CommonModule, InventoryFileViewComponent],
  templateUrl: "./inventory-po-view.component.html",
  styleUrl: "./inventory-po-view.component.css",
})
export class InventoryPoViewComponent {
  fileData: any;
  fileId: any;
  fileList: any[] = [];
  partList: any[] = [];
  sharedService2 = inject(SharedDataService2);
  userName: string;
  constructor(
    private spare: SparesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.fileId = params["id"];

      if (this.fileId) {
        // First, try to get data for approved items
        this.spare.uploadSparePart(this.fileId, true).subscribe({
          next: (data: any) => {
            if (data && data.length > 0) {
              // This is an approved item - data contains both header and line items
              this.fileData = data[0]; // Header information
              this.partList = data; // Line items (same data contains both)
            } else {
              // Try to get data for uploaded items
              this.spare.uploadSparePart(this.fileId, false).subscribe({
                next: (uploadedData: any) => {
                  if (uploadedData && uploadedData.length > 0) {
                    // This is an uploaded item - data contains both header and line items
                    this.fileData = uploadedData[0]; // Header information
                    this.partList = uploadedData; // Line items (same data contains both)
                  } else {
                    // No data found for ID
                  }
                },
                error: (err) => {
                  // Error fetching uploaded item data - handled silently
                },
              });
            }
          },
          error: (error: any) => {
            // Error fetching approved item data - trying fallback
            // If approved item fails, try uploaded item
            this.spare.uploadSparePart(this.fileId, false).subscribe({
              next: (uploadedData: any) => {
                if (uploadedData && uploadedData.length > 0) {
                  this.fileData = uploadedData[0]; // Header information
                  this.partList = uploadedData; // Line items (same data contains both)
                }
              },
              error: (err) => {
                // Error fetching uploaded item data (fallback) - handled silently
              },
            });
          },
        });
      }
    });

    const userData = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.userName = userData.DisplayName;
  }

  handleClick(): void {
    this.router.navigate(["spares/inventory/file-view"], {
      queryParams: { id: Number(this.fileId) },
    });
  }

  onApprove(): void {
    if (!this.fileData?.UploadID) return;

    const payload = {
      ID: this.fileData.UploadID,
      IsApproval: true,
      Type: "A",
      Remark: this.fileData.Remark || "",
    };

    this.spare.inventoryStatusUpdate(payload).subscribe({
      next: (response: any) => {
        this.fileData.status = "Approved";
        const message =
          response?.description || "Inventory file approved successfully.";
        const type = response?.type === "ERROR" ? "error" : "success";
        this.sharedService2.setStatusMessage(message, type);
        this.router.navigate(["/spares/inventory"]);
      },
      error: (err) => {
        const message =
          err?.error?.description || "Failed to approve the inventory file.";
        this.sharedService2.setStatusMessage(message, "error");
        this.router.navigate(["/spares/inventory"]);
      },
    });
  }

  onReject(): void {
    if (!this.fileData?.UploadID) return;

    const payload = {
      ID: this.fileData.UploadID,
      IsApproval: false,
      Type: "R",
      Remark: this.fileData.Remark || "",
    };

    this.spare.inventoryStatusUpdate(payload).subscribe({
      next: (response: any) => {
        this.fileData.status = "Rejected";
        const message = response?.description || "Inventory file rejected.";
        const type = response?.type === "ERROR" ? "error" : "success";
        this.sharedService2.setStatusMessage(message, "error");
        this.router.navigate(["/spares/inventory"]);
      },
      error: (err) => {
        const message =
          err?.error?.description || "Failed to reject the inventory file.";
        this.sharedService2.setStatusMessage(message, "error");
        this.router.navigate(["/spares/inventory"]);
      },
    });
  }

  back(): void {
    this.router.navigate(["spares/inventory"]);
  }
}
