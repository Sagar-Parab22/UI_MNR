import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-cerfa-certificate',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './cerfa-certificate.component.html',
  styleUrl: './cerfa-certificate.component.css',
})
export class CerfaCertificateComponent {
  certificateList = Array(10).fill({
    cerfaNumber: '345243',
    containerNumber: '4534553453.',
    estimationNumber: '64574848943',
    completionDate: '16 Dec 20265',
    partCode: 'JK5555',
    partDescription: 'Machine Part',
    consumedQty: '100',
  });
}
