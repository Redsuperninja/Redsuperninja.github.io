import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../services/portfolio-data.service';

@Component({
  selector: 'app-screenshots',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './screenshots.component.html',
  styleUrl: './screenshots.component.scss'
})
export class ScreenshotsComponent {
  constructor(public data: PortfolioDataService) {}

  get shots() {
    return this.data.projects.filter((p) => p.image);
  }
}
