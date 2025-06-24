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
        // Get file metadata
        this.spare.getInventoryLists().subscribe({
          next: (data: any) => {
            const matched = data.find(
              (item: any) => item.id === Number(this.fileId)
            );
            if (matched) {
              this.fileData = matched;
            }
          },
          error: (error: any) => {
            console.error("Error fetching inventory file list:", error);
          },
        });

        // Get the uploaded spare part data
        this.spare.uploadSparePart(this.fileId).subscribe({
          next: (response: any) => {
            if (Array.isArray(response)) {
              this.partList = response;
            } else if (response && typeof response === "object") {
              this.partList = [response];
            }
          },
          error: (err) => {
            console.error("Error fetching spare part data:", err);
          },
        });
      }
    });

    const userData = JSON.parse(localStorage.getItem('UserDetails') || '{}');
    this.userName = userData.DisplayName;
  }

  handleClick(): void {
    this.router.navigate(["spares/inventory/file-view"], {
      queryParams: { id: Number(this.fileId) },
    });
  }

  onApprove(): void {
    if (!this.fileData?.id) return;

    const payload = {
      ID: this.fileData.id,
      IsApproval: true,
      Type: "A",
      Remark: this.fileData.remark || "",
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
    if (!this.fileData?.id) return;

    const payload = {
      ID: this.fileData.id,
      IsApproval: false,
      Type: "R",
      Remark: this.fileData.remark || "",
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
