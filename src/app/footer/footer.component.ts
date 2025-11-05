import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl:'./footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
 openPlayStore() {
    window.open('https://play.google.com/store', '_blank');
  }

  openYouTube() {
    window.open('https://www.youtube.com/channel/UCo8tEi6SrGFP8XG9O0ljFgA', '_blank');
  }
}
