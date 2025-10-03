import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.less'
})
export class SignalComponent {
  jakisSygnal = signal("Cos tam szkola");
}
