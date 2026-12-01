import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { getValidToken } from './helper.js';

const store = new Map();
globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, String(val)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
};

describe('getValidToken', () => {
    beforeEach(() => {
        store.clear();
    });

    it('returns null when token is missing, "undefined", or "null"', () => {
        assert.equal(getValidToken(), null);

        store.set('token', 'undefined');
        assert.equal(getValidToken(), null);

        store.set('token', 'null');
        assert.equal(getValidToken(), null);
    });

    it('returns the token string when valid', () => {
        store.set('token', 'jwt-abc-123');
        assert.equal(getValidToken(), 'jwt-abc-123');
    });
});
