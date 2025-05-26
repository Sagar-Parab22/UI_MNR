import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Routes } from "@angular/router";
import { AddContainerComponent } from "./pages/external-container/add-container/add-container.component";
import { ViewContainerListComponent } from "./pages/external-container/view-container-list/view-container-list.component";
import { ViewContainerComponent } from "./pages/external-container/view-container/view-container.component";
import { NotFoundComponent } from "../../shared/components/not-found/not-found.component";
import { DepotContainerComponent } from "./pages/depot-container/depot-container.component";
import { AddDepotContainerComponent } from "./pages/depot-container/add-depot-container/add-depot-container.component";
import { PendingEstimationComponent } from "./pages/pending-estimation/pending-estimation.component";
import { ContainerComponent } from "./container.component";
import { EditContainerComponent } from "./pages/depot-container/edit-depot-container/edit-container.component";
import { ViewDepotContainerComponent } from "./pages/depot-container/view-depot-continer/view-container.component";
import { JobOrderListComponent } from "./tabs/wojo-orders/job-order/job-order-list/job-order-list.component";
import { EmailApproveComponent } from "./tabs/approve-estimation/email-approve/email-approve.component";
//import { ExternalContainerComponent } from './pages/external-container/external-container.component';

const routes: Routes = [
  { path: "", component: ContainerComponent },
  { path: "add", component: AddContainerComponent },
  { path: "list", component: ViewContainerListComponent },
  { path: "edit/:id", component: AddContainerComponent },
  { path: "view", component: ViewContainerComponent },
  { path: "depot", component: DepotContainerComponent },
  { path: "depot/add", component: AddDepotContainerComponent },
  { path: "depot/edit", component: EditContainerComponent },
  { path: "depot/view", component: ViewDepotContainerComponent },
  { path: "pending-est", component: PendingEstimationComponent },
  { path: "job-order-list", component: JobOrderListComponent },
  { path: "email-approve", component: EmailApproveComponent },
  { path: "**", component: NotFoundComponent },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class ContainerRoutingModule {}
