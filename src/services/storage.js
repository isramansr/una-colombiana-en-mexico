import localforage from 'localforage';

export const db = localforage.createInstance({
  name: 'MexColApp',
  storeName: 'gameState'
});

export const mediaDb = localforage.createInstance({
  name: 'MexColApp',
  storeName: 'mediaFiles'
});

export const saveGameState = async (state) => {
  try {
    await db.setItem('state', state);
  } catch (error) {
    console.error('Error saving state:', error);
  }
};

export const loadGameState = async () => {
  try {
    return await db.getItem('state');
  } catch (error) {
    console.error('Error loading state:', error);
    return null;
  }
};

export const saveMedia = async (key, fileBlob) => {
  try {
    await mediaDb.setItem(key, fileBlob);
  } catch (error) {
    console.error('Error saving media:', error);
  }
};

export const loadMedia = async (key) => {
  try {
    return await mediaDb.getItem(key);
  } catch (error) {
    console.error('Error loading media:', error);
    return null;
  }
};
