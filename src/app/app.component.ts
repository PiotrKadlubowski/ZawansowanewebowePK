import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SignalComponent } from './signal/signal.component';
import { FormsModule} from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SignalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.less'
})
export class AppComponent {
  title = 'project_1';
}
