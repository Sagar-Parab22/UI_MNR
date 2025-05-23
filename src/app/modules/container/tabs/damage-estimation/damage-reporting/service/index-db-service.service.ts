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

  // getDBData(tableName: any, key: any) {


  //   return new Promise((resolve, reject) => {


  //     // let encrKey = this.simpleCrypto.encrypt(key, this.SECRET_KEY)
  //     this.openDBSMRT().then((smartdb: any) => {
  //       smartdb.onsuccess = function (event: any) {

  //         this.result.transaction([tableName], 'readonly')
  //           .objectStore(tableName).get(encrKey).onsuccess = function (event: any) {
  //             if (event.target.result != undefined) {
  //               //console.log("AKSHATA==========================", event);


  //               const result = event.target.result;
  //               //console.log("result------", result)
  //               let decr = CryptoJS.AES.decrypt(result, 'SBIL')
  //               let original_data = decr.toString(CryptoJS.enc.Utf8)
  //               let final_result = JSON.parse(original_data)
  //               // if (typeof result !== 'undefined') {
  //               //   var decr =CryptoJS.AES.decrypt(result, this.SECRET_KEY);
  //               //   var final_result = JSON.parse(decr.toString(CryptoJS.enc.Utf8));
  //               //console.log("final Data after getting data from database------", final_result);
  //               // 

  //               // }
  //               //  return final_result;
  //               // console.log(final_result);

  //               if (final_result) {
  //                 resolve(final_result)
  //               }
  //               else {
  //                 console.log('else db ');

  //                 resolve('')
  //               }
  //               // }

  //             }
  //             else { resolve('') }

  //           }
  //         smartdb.onerror = function (err0: any) {
  //           //console.log(err0)
  //           reject(err0)
  //         }
  //       }
  //     }).catch((error) => {
  //       //console.log("ERROR------->" + error)
  //     })
  //   });

  // }

  // //update  value
  // updateDBData(tableName: any, key: any, updateData: any, saveDataOnline: any = false) {

  //   // return new Promise((resolve, reject) => {
  //   //   this.getDBData(tableName, key).then(
  //   //     async (data: any) => {
  //   //       //console.log(data)
  //   //       if (data) {

  //   //         for (let element of Object.keys(updateData)) {
  //   //           //console.log(element);
  //   //           //console.log(updateData[element]);
  //   //           if (updateData[element]) {
  //   //             data[element] = updateData[element];
  //   //           }
  //   //         }


  //   //         // obj.forEach((element: any) => {
  //   //         //   data[element.key] = element.value;

  //   //         // });
  //   //         await this.addData(tableName, data).then(event => {
  //   //           resolve('1')
  //   //         }, (error) => {
  //   //           //console.log(error);
  //   //           resolve('0')
  //   //         });
  //   //       } else {
  //   //         //console.log('data empty');
  //   //         await this.addData(tableName, updateData).then(event => {
  //   //           resolve('1')
  //   //         }, (error) => {
  //   //           //console.log(error);
  //   //           resolve('0')
  //   //         });
  //   //       }
  //   //     },
  //   //     (error) => {
  //   //       //console.log(error);
  //   //       reject(error)
  //   //     });
  //   // });

  //   return new Promise((resolve, reject) => {
  //     this.getDBData(tableName, key).then(
  //       async (data: any) => {
  //         //console.log(" updated data", updateData);

  //         //console.log(data)
  //         if (data != "") {


  //           for (let element of Object.keys(updateData)) {
  //             //console.log(element);
  //             //console.log(updateData[element]);
  //             let updatedValue = updateData[element]
  //             if (Array.isArray(updatedValue) && updatedValue.length > 0) {
  //               data[element] = structuredClone(updateData[element]);
  //             } else if (typeof (updatedValue) === 'object' && Object.keys(updatedValue).length > 0) {
  //               data[element] = structuredClone(updateData[element]);
  //             } else if (!Array.isArray(updatedValue) && typeof (updatedValue) !== 'object' && updateData[element]==AppStrings.EMPTY_STRING) {
  //               data[element] = "";        
  //             } else if (!Array.isArray(updatedValue) && typeof (updatedValue) !== 'object' && updateData[element]) {
  //               data[element] = updateData[element];
  //             }

  //           }
  //           // obj.forEach((element: any) => {
  //           //   data[element.key] = element.value;

  //           // });
  //           await this.addData(tableName, data, key, saveDataOnline).then(event => {
  //             //console.log("updated data riya-----------", event);

  //             resolve({ status: '1', data: data })

  //           }, (error) => {
  //             //console.log(error);
  //             resolve({ status: '0' })
  //           });
  //         } else {

  //           for (let element of Object.keys(updateData)) {
  //             let updatedValue = updateData[element]
  //            if (!Array.isArray(updatedValue) && typeof (updatedValue) !== 'object' && updateData[element]==AppStrings.EMPTY_STRING) {
  //             updateData[element] = "";        
  //             } 
  //           }
  //           //console.log('data empty');
  //           await this.addData(tableName, updateData, key, saveDataOnline).then(event => {
  //             resolve({ status: '1', data: updateData })
  //           }, (error) => {
  //             //console.log(error);
  //             resolve({ status: '0' })
  //           });
  //         }
  //       },
  //       (error) => {
  //         //console.log(error);
  //         reject(error)
  //       });
  //   });

  //     openDBSMRT() {

  //   return new Promise((resolve, reject) => {

  //     //console.log('Db Opened');

  //     resolve(window.indexedDB.open('MNR_db'));

  //   });
  // }
  // }

}
