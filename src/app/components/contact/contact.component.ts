import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';
  submitted = false;

  constructor(public data: PortfolioDataService) {}

  onSubmit(): void {
    // No backend: hand the message to the visitor's email app.
    const subject = encodeURIComponent(`Portfolio message from ${this.name}`);
    const body = encodeURIComponent(`${this.message}\n\n${this.name} (${this.email})`);
    window.location.href = `mailto:${this.data.profile.email}?subject=${subject}&body=${body}`;
    this.submitted = true;
  }
}
