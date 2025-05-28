import { Injectable } from "@angular/core";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

@Injectable({
  providedIn: "root",
})
export class ExcelExportService {
  constructor() {}

  exportAsExcelFile(json: any[], excelFileName: string): void {
    json.map((obj) => {
      if (obj?.Status === true) {
        obj.Status = "Active";
      } else {
        obj.Status = "InActive";
      }
    });
    console.log("Exporting data to Excel:", json);
    if (!json || !json.length) {
      console.warn("No data available to export.");
      return;
    }

    // Convert JSON data to worksheet
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);

    // Create a workbook and add the worksheet
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // Generate Excel file buffer
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    // Save the file
    this.saveAsExcelFile(excelBuffer, excelFileName);
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: "application/octet-stream" });
    saveAs(data, `${fileName}_export_${new Date().getTime()}.xlsx`);
  }
}
