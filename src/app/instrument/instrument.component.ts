import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-instrument',
  imports: [],
  templateUrl: './instrument.component.html',
  styleUrl: './instrument.component.css',
})
export class InstrumentComponent {
  constructor(private router: Router) {}

  addInstrument(name: string, type: string, sku: string, price: string, category: string) {
    if (!name || !name.trim()) return;
    const instrument = {
      name: name.trim(),
      type: (type || '').trim(),
      sku: (sku || '').trim(),
      price: Number(price) || 0,
      category: (category || '').trim()
    };
    console.log('Új hangszer:', instrument);
    const list = JSON.parse(localStorage.getItem('instruments') || '[]');
    list.push(instrument);
    localStorage.setItem('instruments', JSON.stringify(list));
    this.router.navigate(['/note']);
  }

}
