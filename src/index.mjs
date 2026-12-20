export class Calendar {
  #items = new Map();
  available(resource,start,end) {
    if (typeof resource !== 'string' || !resource.trim() ||
        !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= end)
      throw RangeError('invalid interval');
    for (const item of this.#items.values())
      if (item.resource === resource && start < item.end && item.start < end) return false;
    return true;
  }
  reserve(id,resource,start,end) {
    if (typeof id !== 'string' || !id.trim() || this.#items.has(id)) throw Error('invalid or duplicate id');
    if (!this.available(resource,start,end)) throw Error('conflict');
    this.#items.set(id,{resource,start,end});
  }
  cancel(id) { return this.#items.delete(id); }
}
