import { Injectable, signal } from '@angular/core';
import { init } from '@instantdb/core';
import { HistoryItem } from '../app/models';

@Injectable({
  providedIn: 'root'
})
export class InstantdbService {
  private db: any = null; // Τώρα είναι null στην αρχή
  historySignal = signal<HistoryItem[]>([]);

  // Δεν έχουμε constructor logic πλέον. Περιμένουμε το Login.

  initialize(appId: string) {
    // 1. Σύνδεση με το δυναμικό ID
    this.db = init({ appId });
    
    // 2. Ξεκινάμε το subscription
    this.subscribeToHistory();
  }

  private subscribeToHistory() {
    if (!this.db) return;

    this.db.subscribeQuery({ history: {} }, (resp: any) => {
      if (resp.error) {
        console.error('InstantDB Error:', resp.error);
        return;
      }
      if (resp.data && resp.data.history) {
        const items = resp.data.history as unknown as HistoryItem[];
        this.historySignal.set(items);
      }
    });
  }

  addHistoryItem(item: HistoryItem) {
    if (!this.db) return;
    this.db.transact(this.db.tx.history[item.id].update(item));
  }
}