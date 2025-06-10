import { Injectable } from '@angular/core';
import { DBSchema, IDBPDatabase, openDB } from 'idb';

interface MNR_DB extends DBSchema {
  'T_state': {
    key: string;
    value: any;
  };
  'T_Container': {
    key: string;
    value: any;
  };
}

@Injectable({
  providedIn: 'root'
})
export class IndexDbServiceService {
  private db!: IDBPDatabase<MNR_DB>;
  private readonly DB_NAME = 'MNR_App_DB';
  private readonly DB_VERSION = 1;
  SECRET_KEY: any = 'MNR';

  constructor() {
    this.initializeDB();
  }

  private async initializeDB() {
    try {
      this.db = await openDB<MNR_DB>(this.DB_NAME, this.DB_VERSION, {
        upgrade(db) {
          if (!db.objectStoreNames.contains('T_state')) {
            db.createObjectStore('T_state');
          }
          if (!db.objectStoreNames.contains('T_Container')) {
            db.createObjectStore('T_Container');
          }
        },
      });
    } catch (error) {
      console.error('Error initializing IndexDB:', error);
    }
  }

  async addData(tableName: 'T_state' | 'T_Container', key: string, data: any) {
    try {
      if (!this.db) {
        await this.initializeDB();
      }
      
      const tx = this.db.transaction(tableName, 'readwrite');
      const store = tx.objectStore(tableName);
      await store.put(data, key);
      await tx.done;
      return { status: 1 };
    } catch (error) {
      console.error('Error adding data to IndexDB:', error);
      return { status: 0, error };
    }
  }

  async getData(tableName: 'T_state' | 'T_Container', key: string): Promise<any> {
    try {
      if (!this.db) {
        await this.initializeDB();
      }
      
      const tx = this.db.transaction(tableName, 'readonly');
      const store = tx.objectStore(tableName);
      const data = await store.get(key);
      await tx.done;
      return data;
    } catch (error) {
      console.error('Error getting data from IndexDB:', error);
      return null;
    }
  }


}
