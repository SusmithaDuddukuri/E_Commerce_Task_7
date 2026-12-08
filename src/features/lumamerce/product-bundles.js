/**
 * Product Bundle Management
 * Manage grouped products, bundle pricing, and component availability.
 *
 * Independent commerce workflow module for LumaMerce.
 * This module does not perform network requests or mutate application data.
 */

export const FEATURE = Object.freeze({"summary":"Manage grouped products, bundle pricing, and component availability.","title":"Product Bundle Management","capabilities":["Bundle composition","Component availability","Bundle pricing"],"id":"product-bundles","area":"Catalog"});

export function createWorkspace(initialItems = []) {
  const items = new Map();

  for (const item of initialItems) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new TypeError("Workspace items must be objects.");
    }
    if (item.id === undefined || item.id === null || String(item.id).trim() === "") {
      throw new TypeError("Every workspace item must have a non-empty id.");
    }
    items.set(String(item.id), { ...item, id: String(item.id) });
  }

  function list() {
    return Array.from(items.values(), item => ({ ...item }));
  }

  function add(item) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new TypeError("A workspace item must be an object.");
    }
    if (item.id === undefined || item.id === null || String(item.id).trim() === "") {
      throw new TypeError("A workspace item must have a non-empty id.");
    }

    const id = String(item.id);
    if (items.has(id)) {
      throw new Error(`An item with id "${id}" already exists.`);
    }

    const saved = { ...item, id };
    items.set(id, saved);
    return { ...saved };
  }

  function update(id, changes) {
    const key = String(id);
    if (!items.has(key)) {
      throw new Error(`Workspace item "${key}" was not found.`);
    }
    if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
      throw new TypeError("Changes must be an object.");
    }

    const current = items.get(key);
    const updated = { ...current, ...changes, id: key };
    items.set(key, updated);
    return { ...updated };
  }

  function remove(id) {
    return items.delete(String(id));
  }

  function search(query = "") {
    const term = String(query).trim().toLowerCase();
    if (!term) return list();

    return list().filter(item =>
      Object.values(item).some(value =>
        String(value ?? "").toLowerCase().includes(term)
      )
    );
  }

  function summarize() {
    const records = list();
    return Object.freeze({
      feature: FEATURE.id,
      total: records.length,
      active: records.filter(item => item.active === true).length,
      completed: records.filter(item => item.completed === true).length
    });
  }

  return Object.freeze({ list, add, update, remove, search, summarize });
}
