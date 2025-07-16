import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class QuantityValidationService {

  constructor() { }

  /**
   * Validates that issuance quantity doesn't exceed maximum quantity
   * @param issuanceQty The issuance quantity to validate
   * @param maxQty The maximum allowed quantity
   * @returns Object with validation result and corrected value
   */
  validateIssuanceQuantity(issuanceQty: number, maxQty: number): { isValid: boolean; correctedValue: number; errorMessage?: string } {
    const issuance = Number(issuanceQty) || 0;
    const max = Number(maxQty) || 0;

    // Check for negative values
    if (issuance < 0) {
      return {
        isValid: false,
        correctedValue: 0,
        errorMessage: "Issuance Quantity cannot be negative"
      };
    }

    // Check if issuance exceeds maximum
    if (issuance > max) {
      return {
        isValid: false,
        correctedValue: max,
        errorMessage: `Issuance Quantity cannot exceed Maximum Quantity (${max})`
      };
    }

    return {
      isValid: true,
      correctedValue: issuance
    };
  }

  /**
   * Validates multiple items to check if any have invalid issuance quantities
   * @param items Array of items with IssuanceQuantity and MaxQty properties
   * @returns Object with validation result and list of invalid items
   */
  validateMultipleItems(items: any[]): { isValid: boolean; invalidItems: any[] } {
    const invalidItems = items.filter(item => {
      const issuanceQty = Number(item.IssuanceQuantity) || 0;
      const maxQty = Number(item.MaxQty) || 0;
      return issuanceQty > maxQty || issuanceQty < 0;
    });

    return {
      isValid: invalidItems.length === 0,
      invalidItems
    };
  }

  /**
   * Gets a user-friendly error message for quantity validation
   * @param issuanceQty The issuance quantity
   * @param maxQty The maximum quantity
   * @returns Error message string
   */
  getErrorMessage(issuanceQty: number, maxQty: number): string {
    const issuance = Number(issuanceQty) || 0;
    const max = Number(maxQty) || 0;

    if (issuance < 0) {
      return "Issuance Quantity cannot be negative";
    }

    if (issuance > max) {
      return `Issuance Quantity cannot exceed Maximum Quantity (${max})`;
    }

    return "";
  }
} 