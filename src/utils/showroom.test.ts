import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG } from '../config';
import {
  buildCollectionWhatsAppMessage,
  buildEnquiryWhatsAppMessage,
  buildGoogleMapsSearchUrl,
  buildJewelryStoreJsonLd,
  buildWhatsAppUrl,
  filterCollections,
  getFilledSocialLinks,
  getShowroomStatus,
  validateEnquiryForm,
} from './showroom';

test('getShowroomStatus reports open on Saturday at 10:00 AM Dubai time (UTC+4)', () => {
  // 2026-12-05 is a Saturday. 06:00 UTC = 10:00 Asia/Dubai
  const status = getShowroomStatus(new Date('2026-12-05T06:00:00Z'));
  assert.equal(status.isOpen, true);
  assert.equal(status.dayIndex, 6);
  assert.equal(status.statusTextEn, 'Open now · closes 11 PM');
});

test('getShowroomStatus reports closed on Saturday at 9:59 AM Dubai time', () => {
  // 05:59 UTC = 09:59 Asia/Dubai
  const status = getShowroomStatus(new Date('2026-12-05T05:59:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.statusTextEn, 'Closed · opens at 10 AM');
});

test('getShowroomStatus reports closed on Friday morning and opens at 3 PM Dubai time', () => {
  // 2026-12-04 is a Friday. 08:00 UTC = 12:00 Asia/Dubai
  const fridayMorning = getShowroomStatus(new Date('2026-12-04T08:00:00Z'));
  assert.equal(fridayMorning.isOpen, false);
  assert.equal(fridayMorning.dayIndex, 5);
  assert.equal(fridayMorning.statusTextEn, 'Closed · opens at 3 PM');

  // 11:00 UTC = 15:00 Asia/Dubai
  const fridayAfternoon = getShowroomStatus(new Date('2026-12-04T11:00:00Z'));
  assert.equal(fridayAfternoon.isOpen, true);
  assert.equal(fridayAfternoon.statusTextEn, 'Open now · closes 11 PM');
});

test('getShowroomStatus after closing on Thursday points to Friday 3 PM opening', () => {
  // 2026-12-03 is a Thursday. 19:30 UTC = 23:30 Asia/Dubai
  const thursdayLate = getShowroomStatus(new Date('2026-12-03T19:30:00Z'));
  assert.equal(thursdayLate.isOpen, false);
  assert.equal(thursdayLate.statusTextEn, 'Closed · opens at 3 PM');
});

test('getShowroomStatus after closing on Friday points to Saturday 10 AM opening', () => {
  // 2026-12-04 is a Friday. 19:15 UTC = 23:15 Asia/Dubai
  const fridayLate = getShowroomStatus(new Date('2026-12-04T19:15:00Z'));
  assert.equal(fridayLate.isOpen, false);
  assert.equal(fridayLate.statusTextEn, 'Closed · opens at 10 AM');
});

test('filterCollections matches the exact category mappings', () => {
  assert.equal(filterCollections(SITE_CONFIG.collections, 'all').length, 6);

  const bridalIds = filterCollections(SITE_CONFIG.collections, 'bridal').map((c) => c.id);
  assert.deepEqual(bridalIds, ['bridal-sets', 'bangles-kadas', 'jhumkas']);

  const everydayIds = filterCollections(SITE_CONFIG.collections, 'everyday').map((c) => c.id);
  assert.deepEqual(everydayIds, ['rings', 'chains-necklaces']);

  const giftingIds = filterCollections(SITE_CONFIG.collections, 'gifting').map((c) => c.id);
  assert.deepEqual(giftingIds, ['bangles-kadas', '24k-gold-coins']);

  const investmentIds = filterCollections(SITE_CONFIG.collections, 'investment').map((c) => c.id);
  assert.deepEqual(investmentIds, ['24k-gold-coins']);
});

test('buildCollectionWhatsAppMessage and buildWhatsAppUrl format exact prefilled link', () => {
  const msg = buildCollectionWhatsAppMessage('Bridal Sets');
  assert.equal(
    msg,
    "Hello Shingar Jewellers, I'm interested in your Bridal Sets. Could you share today's rate and available designs?"
  );
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://wa.me/971506754509?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), msg);
});

test('validateEnquiryForm requires name and interest, and builds clean WhatsApp message', () => {
  const invalid = validateEnquiryForm({ name: '   ', interest: '' });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.name, true);
  assert.equal(invalid.errors.interest, true);

  const valid = validateEnquiryForm({ name: 'Amina', interest: 'Bridal set' });
  assert.equal(valid.valid, true);

  const msg = buildEnquiryWhatsAppMessage({
    name: 'Amina',
    phone: '+971 50 123 4567',
    interest: 'Bridal set',
    occasion: 'December wedding',
    message: 'Looking for choker and bangles',
  });
  assert.match(msg, /Name: Amina/);
  assert.match(msg, /Looking for: Bridal set/);
  assert.match(msg, /Phone: \+971 50 123 4567/);
  assert.match(msg, /Occasion \/ Date: December wedding/);
  assert.match(msg, /Message: Looking for choker and bangles/);
});

test('buildGoogleMapsSearchUrl encodes exact verified address', () => {
  const url = buildGoogleMapsSearchUrl();
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.equal(
    decodeURIComponent(url.split('query=')[1]),
    'Al Safiya Building, Ground Floor, Shop 111/4, 97 30B Street, Hor Al Anz, Deira, Dubai, UAE'
  );
});

test('buildJewelryStoreJsonLd omits empty sameAs and includes verified hours and primary email only', () => {
  assert.equal(getFilledSocialLinks().length, 0);
  const jsonLd = buildJewelryStoreJsonLd();
  assert.equal(jsonLd['@type'], 'JewelryStore');
  assert.equal(jsonLd.name, 'Shingar Jewellers LLC');
  assert.equal(jsonLd.email, 'shingarj@eim.ae');
  assert.equal(jsonLd.telephone, '+971 4 265 7578');
  assert.equal('sameAs' in jsonLd, false);
});
