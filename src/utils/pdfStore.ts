const DB_NAME = 'opoauxiliar_pdfs_v1';
const STORE_NAME = 'pdfs';

function openPdfDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function savePdfBlobsToIndexedDB(
  entries: Record<string, Blob>
): Promise<number> {
  const keys = Object.keys(entries);
  if (keys.length === 0) return 0;
  const db = await openPdfDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    keys.forEach((topicId) => {
      store.put(entries[topicId], topicId);
    });
    tx.oncomplete = () => {
      db.close();
      resolve(keys.length);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function loadAllPdfUrlsFromIndexedDB(): Promise<Record<string, string>> {
  try {
    const db = await openPdfDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const result: Record<string, string> = {};
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          const blob = cursor.value as Blob;
          if (blob instanceof Blob) {
            result[String(cursor.key)] = URL.createObjectURL(blob);
          }
          cursor.continue();
        } else {
          db.close();
          resolve(result);
        }
      };
      cursorReq.onerror = () => {
        db.close();
        reject(cursorReq.error);
      };
    });
  } catch {
    return {};
  }
}
