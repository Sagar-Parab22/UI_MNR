import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-debit-credit',
  standalone: true,
  imports: [],
  templateUrl: './debit-credit.component.html',
  styleUrl: './debit-credit.component.css'
})
export class DebitCreditComponent {

  constructor(private route:ActivatedRoute) { 
    console.log(this.route.snapshot.url)
  }

}
