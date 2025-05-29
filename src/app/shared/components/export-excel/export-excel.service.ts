import { Injectable } from "@angular/core";
import * as ExcelJS from "exceljs";
import { saveAs } from "file-saver";

@Injectable({
  providedIn: "root",
})
export class ExcelExportService {
  constructor() {}

  async exportAsExcelFile(json: any[], excelFileName: string): Promise<void> {
    json.map((obj) => {
      if (obj?.Status === true) {
        obj.Status = "Active";
      } else {
        obj.Status = "InActive";
      }
    });

    if (!json || !json.length) {
      console.warn("No data available to export.");
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet1");

    // Set header columns from keys
    const headerKeys = Object.keys(json[0]);
    worksheet.columns = headerKeys.map((key) => ({
      header: key,
      key: key,
      width: 20,
    }));

    // Add rows
    json.forEach((item) => {
      worksheet.addRow(item);
    });

    // Style header row
    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFD9D9D9" }, // Light grey background
      };
      cell.font = {
        bold: true,
        color: { argb: "FF000000" }, // Black text
      };
      cell.alignment = { vertical: "middle", horizontal: "center" };
    });

    // Save the file
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(blob, `${excelFileName}_export_${new Date().getTime()}.xlsx`);
  }
}
