import { Component, Input, Output, EventEmitter, OnInit } from "@angular/core";
import { JobOrderDetail, JobRepairItem } from "../../models/model.interface";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ConsumedIssuance } from "../../../closure/models/model.interface";
import { ActivatedRoute } from "@angular/router";
import { WorkJobOrderService } from "../../../../services/wojo.service";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-repair-items-table",
  standalone: true,
  imports: [CommonModule, FormsModule, NzIconModule, StatusMessageComponent],

  templateUrl: "./repair-items-table.component.html",
})
export class RepairItemsTableComponent implements OnInit {
  @Input() repairItemList: JobOrderDetail[] = [];
  @Input() filterIndex: number = 0;

  @Output() quantityChange = new EventEmitter<JobOrderDetail>();
  @Output() remarkChange = new EventEmitter<{
    item: JobOrderDetail;
    value: string;
  }>();
  @Output() toggleEditAction = new EventEmitter<JobOrderDetail>();
  EstimateID: any;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  consumedIssuance: ConsumedIssuance[] = [];

  constructor(
    private activatedRoute: ActivatedRoute,
    private orderService: WorkJobOrderService
  ) {}

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimateID = containerId;
    });
  }

  get filteredList() {
    if (!this.EstimateID || !this.repairItemList) {
      this.repairItemList = [];
      return [];
    }

    // if (this.filterIndex === null) return this.repairItemList;
    // return this.repairItemList.filter((_, idx) => idx === this.filterIndex);

    const grouped = this.repairItemList.reduce((acc, item) => {
      const key = item.EstimateDetailID;
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {} as Record<number, typeof this.repairItemList>);

    // convert to array of groups
    const groupedArray = Object.values(grouped);

    // if index not set, return all groups
    if (this.filterIndex === null) return groupedArray.flat();

    // else return only that group
    return groupedArray[this.filterIndex] || [];
  }
  onQuantityChange(item: JobOrderDetail) {
    this.quantityChange.emit(item);
  }
  onIssuanceQuantityChange(item: JobOrderDetail) {
    this.quantityChange.emit(item);
  }

  onRemarkChange(item: JobOrderDetail, value: string) {
    this.remarkChange.emit({ item, value });
  }

  toggleEdit(item: JobOrderDetail) {
    // this.toggleEditAction.emit(item);
    item.IsEditable = !item.IsEditable;

    if (!item.IsEditable) {
      if (!this.validateValue(item)) {
        return;
      }
      // Map the item to match ConsumedIssuance interface
      const consumedIssuanceItem: ConsumedIssuance = {
        mode: item.Mode,
        code: item.Code,
        repairDescription: item.Description,
        partDescription: item.PartDescription,
        partCode: item.PartCode,
        currency: item.Currency,
        mfgCode: item.MfgCode,
        maxQty: item.MaxQty,
        id: item.ID,
        issuanceQuantity: item.IssuanceQuantity, //this.WorkOrderForm.get('IssuanceQuantity')?.value,//item.IssuanceQuantity,
        consumedQuantity: item.ConsumedQuantity,
        unblockQuantity: item.UnblockQuantity,
        isRefrigerant: item.IsRefrigerant,
        issuanceRemark: item.IssuanceRemark,
        consumedRemark: item.IssuanceRemark,
        estimateId: this.EstimateID,
      };
      // Add to array if not already present, or update existing item

      const existingIndex = this.consumedIssuance.findIndex(
        (ci: ConsumedIssuance) => ci.id === item.ID
      );
      if (existingIndex !== -1) {
        this.consumedIssuance[existingIndex] = consumedIssuanceItem;
      } else {
        this.consumedIssuance.push(consumedIssuanceItem);
      }

      this.orderService.updateConsumedIssuance(consumedIssuanceItem).subscribe({
        next: (res) => {
          // Clear the array after successful update
          this.statusMessage = "Consumed issuance updated successfully";
          this.statusType = "success";
          this.consumedIssuance = [];
        },
        error: (error) => {
          console.error("Error updating consumed issuance:", error);
          // Remove the item from array on error
          const errorIndex = this.consumedIssuance.findIndex(
            (ci: ConsumedIssuance) => ci.id === item.ID
          );
          if (errorIndex !== -1) {
            this.consumedIssuance.splice(errorIndex, 1);
          }
        },
      });
    }
  }

  validateValue(item: JobOrderDetail): boolean {
    const consumedQty = Number(item.ConsumedQuantity) || 0;
    const issuanceQty = Number(item.IssuanceQuantity) || 0;
    const reservedQty = Number(item.MaxQty) || 0;

    if (issuanceQty > reservedQty) {
      this.statusMessage =
        "Issuance quantity cannot be greater than Reserved quantity.";
      this.statusType = "error";
      return false;
    }

    if (consumedQty > issuanceQty) {
      this.statusMessage =
        "Consumed quantity cannot be greater than Issuance quantity.";
      this.statusType = "error";
      return false;
    }

    // Clear any previous error messages if validation passes
    this.statusMessage = null;
    return true;
  }

  validateIssuanceQty(item: JobOrderDetail, event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    let currentValue = Number(inputElement.value);

    const reservedQty = Number(item.MaxQty) || 0;

    // Rule 1: Issuance Qty cannot be greater than Reserved Qty
    if (currentValue > reservedQty) {
      currentValue = reservedQty;
    }
    // Rule 2: Issuance Qty cannot be negative
    if (currentValue < 0) {
      currentValue = 0;
    }

    // Update the model and the input display value
    item.IssuanceQuantity = currentValue;
    inputElement.value = currentValue.toString();

    // IMPORTANT: Now, check if Consumed Qty is still valid
    if (item.ConsumedQuantity > item.IssuanceQuantity) {
      item.ConsumedQuantity = item.IssuanceQuantity;
    }
  }

  validateConsumedQty(item: JobOrderDetail, event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    let currentValue = Number(inputElement.value);

    const issuanceQty = Number(item.IssuanceQuantity) || 0;

    // Rule 1: Consumed Qty cannot be greater than Issuance Qty
    if (currentValue > issuanceQty) {
      currentValue = issuanceQty;
    }
    // Rule 2: Consumed Qty cannot be negative
    if (currentValue < 0) {
      currentValue = 0;
    }

    // Update the model and the input display value
    item.ConsumedQuantity = currentValue;
    inputElement.value = currentValue.toString();
  }
}
