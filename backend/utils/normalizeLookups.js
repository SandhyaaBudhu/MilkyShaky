// src/utils/normalizeLookups.js
export function normalizeLookupDoc(doc) {
  // Lookup model (lookupType, lookupValue, price)
  if (doc.lookupType) {
    return {
      _id: doc._id,
      type: doc.lookupType,
      label: doc.lookupValue,
      price: Number(doc.price || 0),
      rawSource: "lookup",
      original: doc
    };
  }

  // SystemConfig model (configKey, configValue, type)
  if (doc.configKey) {
    const price = isNaN(Number(doc.configValue)) ? 0 : Number(doc.configValue);
    const label = doc.configKey;

    return {
      _id: doc._id,
      type: doc.type,
      label,
      price,
      rawSource: "systemconfig",
      original: doc
    };
  }

  // fallback
  return {
    _id: doc._id,
    type: doc.type || "Unknown",
    label: doc.label || "",
    price: Number(doc.price || 0),
    rawSource: "unknown",
    original: doc
  };
}

export function normalizeLookups(list) {
  return list.map(normalizeLookupDoc);
}
