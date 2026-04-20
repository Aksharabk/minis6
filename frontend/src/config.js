import { Capacitor } from '@capacitor/core';

export const API_URL = Capacitor.getPlatform() === 'android' ? 'http://10.0.2.2:5001' : 'http://127.0.0.1:5001';
