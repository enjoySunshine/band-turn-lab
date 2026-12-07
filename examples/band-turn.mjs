function el(name) {
  const node = {
    nodeType: 1, nodeName: name, tagName: name, attrs: {}, children: [], style: {}, parentNode: null,
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    setAttributeNS(_n, k, v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
    getAttribute(k) { return this.attrs[k]; },
    querySelector() { return null; },
    get childNodes() { return this.children; },
    get lastChild() { return this.children[this.children.length - 1] || null; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    getContext() { return null; },
  };
  return node;
}
globalThis.document = { createElementNS: (_n, n) => el(n), createElement: (n) => el(n), body: el('body') };
globalThis.window = globalThis;
const Two = (await import('../src/two.js')).default;
function cell(v) { return v === undefined || v === null ? '' : String(v); }
function row(name, turn) {
  const two = new Two({ width: 200, height: 120 });
  const band = two.makeLinearGradient(0, 0, 1, 0, new Two.Stop(0, '#336699'), new Two.Stop(1, '#cc3300'));
  const plate = two.makeRectangle(10, 6, 80, 20);
  plate.fill = band;
  if (turn !== undefined) band.turn = turn;
  const author = [cell(band.left.x), cell(band.left.y), cell(band.right.x), cell(band.right.y)];
  const painted = [cell(band.paintX1), cell(band.paintY1), cell(band.paintX2), cell(band.paintY2)];
  two.update();
  const g = band._renderer.elem;
  const a = g ? g.attrs : {};
  const stops = (g && g.children || []).filter((n) => n.tagName === 'stop').map((n) => n.attrs.offset || '');
  process.stdout.write([
    name, cell(band.turn), ...author, ...painted,
    cell(a.x1), cell(a.y1), cell(a.x2), cell(a.y2), cell(a.gradientUnits),
    stops.join('|'),
  ].join('\t') + '\n');
}
row('flat');
row('zero', 0);
row('down', 90);
row('back', 180);
row('up', 270);
