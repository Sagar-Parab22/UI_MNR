import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { JobOrderDetail, JobRepairItem } from '../../models/model.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from "ng-zorro-antd/icon";
import { ConsumedIssuance } from '../../../closure/models/model.interface';
import { ActivatedRoute } from '@angular/router';
import { WorkJobOrderService } from '../../../../services/wojo.service';
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";


@Component({
  selector: 'app-repair-items-table',
  standalone: true,
  imports: [CommonModule, FormsModule, NzIconModule, StatusMessageComponent],

  templateUrl: './repair-items-table.component.html',
})
export class RepairItemsTableComponent implements OnInit {

  @Input() repairItemList: JobOrderDetail[] = [];
  @Input() filterIndex: number = 0;

  @Output() quantityChange = new EventEmitter<JobOrderDetail>();
  @Output() remarkChange = new EventEmitter<{ item: JobOrderDetail; value: string }>();
  @Output() toggleEditAction = new EventEmitter<JobOrderDetail>();
  EstimateID: any;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  consumedIssuance: ConsumedIssuance[] = [];

  constructor(private activatedRoute: ActivatedRoute, private orderService: WorkJobOrderService) { }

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
        return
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

      this.orderService
        .updateConsumedIssuance(consumedIssuanceItem)
        .subscribe({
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
    if (!item) return false;
    // Ensure IssuanceQuantity is a number
    const consumedQty = Number(item.ConsumedQuantity) || 0;

    const issuanceQty = Number(item.IssuanceQuantity) || 0;
    const reservedQty = Number(item.MaxQty) || 0;

    if (issuanceQty >= consumedQty) {
      item.ConsumedQuantity = consumedQty;
    } else {
      item.IssuanceQuantity = item.MaxQty;
      item.ConsumedQuantity= item.IssuanceQuantity
      this.statusMessage = "Consumed quantity cannot be greater than Issuance quantity";
      this.statusType = "error";
      return false;
    }

    if (reservedQty >= issuanceQty) {
      item.IssuanceQuantity = issuanceQty;
    } else {
      item.IssuanceQuantity = item.MaxQty;
      item.ConsumedQuantity= item.IssuanceQuantity
      this.statusMessage = "Issuance quantity cannot be greater than Reserved quantity";
      this.statusType = "error";
      return false;

    }

    if (consumedQty < 0) {
      this.statusMessage = "Consumed quantity cannot be less than 0";
      this.statusType = "error";
      return false;

    }
    return true;

  }
}
