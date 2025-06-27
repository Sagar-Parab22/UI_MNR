import { CommonModule } from "@angular/common";
import { Component, inject, OnInit, OnDestroy } from "@angular/core";
import { LoaderComponent } from "../loader/loader.component";
import { Subscription } from "rxjs";
import { LoaderService } from "../../../core/services/loader.service";

@Component({
  selector: "app-global-loader",
  standalone: true,
  imports: [CommonModule, LoaderComponent],
  template: `
    <app-loader [loading]="loading" loadingText="Loading..."> </app-loader>
  `,
  styles: [],
})
export class GlobalLoaderComponent implements OnInit, OnDestroy {
  private loaderService = inject(LoaderService);
  private subscription = new Subscription();
  loading = false;

  ngOnInit(): void {
    this.subscription.add(
      this.loaderService.loading$.subscribe((loading) => {
        this.loading = loading;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
