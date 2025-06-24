import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { MastersService } from "../../../../services/masters.service";

@Component({
  selector: "app-view-component",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./view-component.component.html",
  styleUrl: "./view-component.component.css",
})
export class ViewComponentComponent implements OnInit {
  componentData: any;

  componentId: string;
  userName: string;

  route = inject(ActivatedRoute);
  master = inject(MastersService);
  router = inject(Router);

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.componentId = params["id"];
    });

    this.master.viewComponentById(this.componentId).subscribe(
      (data: any) => {
        this.componentData = data[0];
      },
      (error: any) => {
        console.error("Error fetching component data:", error);
      }
    );
    const userData = JSON.parse(localStorage.getItem('UserDetails') || '{}');
    this.userName = userData.DisplayName;
  }

  editComponent() {
    this.router.navigate(["/masters/component/add-component"], {
      queryParams: { id: this.componentId },
    });
  }
}
