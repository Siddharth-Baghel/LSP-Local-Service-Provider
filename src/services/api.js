/**
 * Spring Boot REST API-ready service abstraction.
 *
 * Currently backed by localStorage for frontend demo persistence.
 * When integrating the Spring Boot + PostgreSQL backend, configure
 * `VITE_API_BASE_URL` and swap each handler body with `httpRequest(...)`
 * carrying the JWT Bearer token from AuthContext.
 */

import { readStorage, writeStorage } from '../utils/storage';

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  mode: import.meta.env.VITE_DATA_MODE || 'local',
};

export async function simulateLatency(ms = 140) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getStoredCollection(key, fallback) {
  return readStorage(key, fallback);
}

export function saveStoredCollection(key, data) {
  return writeStorage(key, data);
}

export async function httpRequest(endpoint, options = {}, token = null) {
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
    ...options,
    headers,
  });
  if (!response.ok) {
    const message = await response.text().catch(() => 'Request failed');
    throw new Error(message || `HTTP ${response.status}`);
  }
  return response.json();
}
