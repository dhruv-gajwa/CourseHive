import { Component } from '@angular/core';
import { buildId } from '../pendo-build';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'CourseHive';

  constructor() {
    pendo.initialize({
      buildId,
      visitor: {
        id: ''
      }
    });
  }
}
