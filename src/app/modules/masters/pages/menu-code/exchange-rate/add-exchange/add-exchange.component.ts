import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";

@Component({
  selector: "app-add-exchange",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule],
  templateUrl: "./add-exchange.component.html",
  styleUrl: "./add-exchange.component.css",
})
export class AddExchangeComponent {
  showForm: boolean = true;
  exchangeForm!: FormGroup;
  toggleForm(): void {
    this.showForm = !this.showForm;
  }
}
