import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SECTIONS_CONTENU, nettoyerSection, fusionnerSection, imageAutorisee, lienTelephone, emailValide,
  definirProjetSupabase,
} from '../src/lib/contenuSchema.js';
import { FAQ_ITEMS } from '../src/lib/faqDefaut.js';

test('chaque section a un identifiant unique et des champs typés', () => {
  const ids = SECTIONS_CONTENU.map(s => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const s of SECTIONS_CONTENU) {
    assert.ok(s.champs.length > 0, s.id);
    for (const c of s.champs) assert.ok(c.cle && c.libelle && c.type, `${s.id}.${c.cle}`);
  }
});

test('les champs inconnus sont ignorés (aucune injection de clé)', () => {
  const r = nettoyerSection('hero', { title: 'Maître Badirou', __proto__x: 'x', script: '<b>', autre: 1 });
  assert.deepEqual(Object.keys(r), ['title']);
  assert.deepEqual(nettoyerSection('section-inexistante', { title: 'x' }), {});
  assert.deepEqual(nettoyerSection('hero', null), {});
  assert.deepEqual(nettoyerSection('hero', ['x']), {});
});

test('un champ vide ou d’un mauvais type revient au texte d’origine', () => {
  const defaut = { title: 'Maître Moradéké Badirou', lead: 'Texte' };
  const r = fusionnerSection('hero', defaut, { title: '   ', lead: 42 });
  assert.deepEqual(r, defaut);
});

test('les textes sont nettoyés et limités en longueur', () => {
  const r = nettoyerSection('hero', { title: '  Maître\u0007   Badirou  ', accroche: 'x'.repeat(500) });
  assert.equal(r.title, 'Maître Badirou');
  assert.equal(r.accroche.length, 160);
  const p = nettoyerSection('hero', { lead: 'Ligne 1\r\n\r\n\r\n\r\nLigne 2' });
  assert.equal(p.lead, 'Ligne 1\n\nLigne 2');
});

test('les listes écartent les éléments incomplets et respectent le maximum', () => {
  const steps = [{ title: 'A', desc: 'a' }, { title: '', desc: 'b' }, 'x', null, { title: 'C', desc: 'c' }];
  assert.deepEqual(nettoyerSection('diag', { steps }).steps, [{ title: 'A', desc: 'a' }, { title: 'C', desc: 'c' }]);
  const beaucoup = Array.from({ length: 50 }, (_, i) => ({ question: `Q${i}`, answer: 'R' }));
  assert.equal(nettoyerSection('faq', { items: beaucoup }).items.length, 40);
  assert.equal(nettoyerSection('faq', { items: [] }).items, undefined);
});

test('FAQ : thème et mise en avant ont des valeurs sûres par défaut', () => {
  const [item] = nettoyerSection('faq', { items: [{ question: 'Q', answer: 'R', category: 'pirate', urgent: 'oui' }] }).items;
  assert.equal(item.category, 'nationalite');
  assert.equal(item.urgent, false);
});

test('les questions livrées passent le nettoyage sans perte', () => {
  const r = nettoyerSection('faq', { items: FAQ_ITEMS });
  assert.equal(r.items.length, FAQ_ITEMS.length);
  r.items.forEach((it, i) => {
    assert.equal(it.question, FAQ_ITEMS[i].question);
    assert.equal(it.answer, FAQ_ITEMS[i].answer);
  });
});

test('le portrait n’accepte que les images du site ou du projet Supabase du cabinet', () => {
  const ok = 'https://abcd.supabase.co/storage/v1/object/public/domaines/portrait-1.jpg';
  // Sans projet configuré : seules les images livrées avec le site.
  definirProjetSupabase(null);
  assert.equal(imageAutorisee('/assets/img/moradeke-badirou-portrait.jpg'), true);
  assert.equal(imageAutorisee(ok), false);

  definirProjetSupabase('https://abcd.supabase.co');
  assert.equal(imageAutorisee(ok), true);
  for (const ko of [
    'javascript:alert(1)', 'https://evil.example/x.jpg', 'http://abcd.supabase.co/storage/v1/object/public/domaines/x.jpg',
    '/assets/../secret.jpg', '//evil.example/a.jpg', 'data:image/png;base64,AAA', 42,
    // Autre projet Supabase (pistage des visiteurs) et identifiants dans l'URL
    'https://evil.supabase.co/storage/v1/object/public/domaines/pixel.png',
    'https://user:pw@abcd.supabase.co/storage/v1/object/public/domaines/x.jpg',
    // Autre bucket ou point d'accès non public
    'https://abcd.supabase.co/storage/v1/object/public/autre/x.jpg',
    'https://abcd.supabase.co/storage/v1/object/sign/domaines/x.jpg',
  ]) assert.equal(imageAutorisee(ko), false, String(ko));
  assert.equal(nettoyerSection('cabinet', { photo: 'https://evil.example/x.jpg' }).photo, undefined);
  definirProjetSupabase(null);
});

test('téléphone et e-mail invalides sont refusés', () => {
  assert.equal(lienTelephone('06 71 42 96 95'), 'tel:+33671429695');
  assert.equal(lienTelephone('+33 1 23 45 67 89'), 'tel:+33123456789');
  assert.equal(lienTelephone('appelez-moi'), null);
  assert.equal(emailValide('moradeke.badirou@avocat.fr'), true);
  for (const ko of ['pas un mail', 'a@b', 'x@y.fr?cc=pirate@z.fr', '"a"@b.fr']) assert.equal(emailValide(ko), false, ko);
  const r = nettoyerSection('coordonnees', { telephone: 'abc', email: 'nope', adresse: '2 rue Mariotte, 75017 Paris' });
  assert.deepEqual(r, { adresse: '2 rue Mariotte, 75017 Paris' });
});
