// preload.js

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    // Keep the existing API for loading default CSV data
    getFlashcardData: () => ipcRenderer.invoke('get-flashcard-data'),
    
    // ----------------------------------------------------------------------
    // ⭐ FIX 1: REPLACED BROKEN getImagePath with secure call to main.js
    // ----------------------------------------------------------------------
    // Calls the 'get-asset-path' handler we added to main.js
    getAssetPath: (filename) => ipcRenderer.invoke('get-asset-path', filename),

    // ----------------------------------------------------------------------
    // ⭐ FIX 2: Added API for saving/loading editable user data
    // ----------------------------------------------------------------------
    // Calls the 'handle-user-data' handler we added to main.js
    handleUserData: (action, data) => ipcRenderer.invoke('handle-user-data', action, data)
});

