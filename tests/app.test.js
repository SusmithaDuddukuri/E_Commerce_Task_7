import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

function sectionAfter(source, marker, length = 12000) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, `Expected marker ${marker} in app.js`);
  return source.slice(start, start + length);
}

test('customer orders start in Ordered status and progress sequentially', () => {
  const orderSection = sectionAfter(appSource, 'function placeCustomerOrder');
  assert.match(orderSection, /status:\s*['"]Ordered['"]/);
  const statusSection = sectionAfter(appSource, "const seq=['Ordered','Paid','Packing','Shipped','Delivered']");
  assert.match(statusSection, /const seq=\[['"]Ordered['"],['"]Paid['"],['"]Packing['"],['"]Shipped['"],['"]Delivered['"]\]/);
});

test('customer order notifications target shared staff recipients', () => {
  const orderSection = sectionAfter(appSource, 'function placeCustomerOrder');
  assert.match(orderSection, /audience:\s*['"]staff['"]/);
  assert.match(orderSection, /recipients:\s*\[['"]admin['"],\s*['"]manager['"]\]/);
});

test('notification read state is separate from order delivery state', () => {
  assert.match(appSource, /Read status:\s*\$\{isNotificationRead\(n\)\?['"]Read['"]:['"]Unread['"]\}/);
  assert.doesNotMatch(appSource, /<b>Delivery:<\/b>\s*\$\{isNotificationRead\(n\)\?/);
});

test('role permissions keep customer shopping separate from staff status updates', () => {
  const rolesSection = sectionAfter(appSource, 'const roles=', 3500);
  assert.match(rolesSection, /admin:[\s\S]*permissions:\[[^\]]*orderStatus/);
  assert.match(rolesSection, /manager:[\s\S]*permissions:\[[^\]]*orderStatus/);
  assert.match(rolesSection, /customer:[\s\S]*permissions:\[['"]shop['"]\]/);
});

test('staff notifications are not restricted to the customer audience', () => {
  const notificationSection = sectionAfter(appSource, 'function visibleNotifications');
  assert.match(notificationSection, /n\.audience\?\.includes\(currentRole\)/);
  assert.match(appSource, /audience:\[['"]admin['"],['"]manager['"]\]/);
});
