"""Fabrique beaucoup de questions de la Montagne des Nombres et recalcule chaque réponse d'après ce qui est affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_nombres.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/nombres.js');
          const { makeRound } = await import('./js/cp/game.js');
          const { enLettres } = await import('./js/cp/pics.js');
          const pb = []; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          const int = (x) => Number(x.replace(/\\s/g, ''));
          // « 4 000 + 30 − 2 », de gauche à droite (un seul × à la fois)
          const val = (x) => { x = x.replace(/\\s/g, ''); if (!/^\\d+([+−×]\\d+)*$/.test(x)) return NaN; return x.includes('×') ? x.split('×').reduce((a, c) => a * c, 1) : x.match(/[+−]?\\d+/g).reduce((s, t) => s + Number(t.replace('−', '-')), 0); };
          const LETTRES = { 4635: 'quatre-mille-six-cent-trente-cinq', 1000: 'mille', 1200: 'mille-deux-cents', 2080: 'deux-mille-quatre-vingts', 3201: 'trois-mille-deux-cent-un', 9071: 'neuf-mille-soixante-et-onze', 1100: 'mille-cent', 100: 'cent', 21: 'vingt-et-un' };
          for (const k in LETTRES) if (enLettres(+k) !== LETTRES[k]) pb.push(['enLettres', k, enLettres(+k)]);
          const RANG = { unité: 1, dizaine: 10, centaine: 100, millier: 1000 };
          const rangs = (t) => [...t.matchAll(/(\\d+)\\s(unité|dizaine|centaine|millier)/g)].reduce((s, [, k, r]) => s + k * RANG[r], 0);

          // L'opération posée, refaite sur le papier : on relit les chiffres affichés, puis on vérifie chaque retenue
          const fracs = (e) => [...e.querySelectorAll('.ce2-frac')].map((f) => f.textContent);
          const quot = (f) => { const [a, b] = f.split('/').map(Number); return a / b; };
          const part = (svg) => { const c = [...svg.querySelectorAll('[fill]')]; return c.filter((x) => x.getAttribute('fill') !== '#fff').length + '/' + c.length; };
          const pres = (a, b) => Math.abs(a - b) < 1e-9;
          const total = (html) => { // un calcul affiché, avec ou sans fractions
            const t = html.replace('?', '').replace(/\\s/g, '').replace(/×/g, '*').replace(/−/g, '-');
            return /^[\\d+*/-]+$/.test(t) ? Function('return ' + t)() : NaN;
          };
          const vues = {}; // chaque sorte de problème, à relire à l'œil
          const probleme = (q, s) => {
            const p = s.querySelector('p').textContent.replace(/\\u2060/g, ''), dits = (p + ' 2 3').match(/\\d+/g).map(Number);
            vues[p.replace(/\\d+/g, '#').replace(/Bao|Lani|Hina|Nalu|Momo|Koa/g, 'X').replace(/images|coquillages|étoiles|châtaignes|livres|fraises/g, 'O')] ??= p + ' → ' + el(q.good.html.replace(/<br>/g, ' ; ')).textContent;
            if (/Mahana.*((?<!-)\\bil (?!lui)|(?<!reste-t)-il\\b)/i.test(p)) return false; // Mahana est une fille partout dans le jeu
            const connus = new Set(dits);
            const ok = q.good.html.split('<br>').every((l) => { // chaque calcul est juste et part de nombres connus
              const m = el(l).textContent.replace(/^\\S+ : /, '').match(/^([\\d\\s+−×]+)=\\s*(\\d+)/);
              if (!m || total(m[1]) !== Number(m[2])) return false;
              const sur = m[1].match(/\\d+/g).map(Number).every((x) => connus.has(x) || x === int(q.good.html.match(/<b>(\\d+)/)[1]));
              connus.add(Number(m[2])); return sur;
            });
            const t = s.querySelector('table');
            return ok && Number(el(q.good.html).querySelector('b').textContent.match(/\\d+/)[0]) === Number(q.order ? q.order[1] : q.answer) && (!t || t.querySelectorAll('tr + tr td').length === Number(q.answer));
          };
          // Les mots du calcul : on refait le calcul dit en toutes lettres
          const motsJustes = (q, s, goal) => {
            const t = s.textContent, d = (t.match(/\\d+/g) || []).map(Number), op = /somme/i.test(t) ? '+' : /différence/i.test(t) ? '−' : '×', dit = d[0] + op + d[1];
            if (/multiple de\\s\\d/.test(goal)) { const k = +goal.match(/\\d+/)[0]; return q.options.every((o) => (o.key % k === 0) === o.correct); }
            if (/phrase/.test(goal)) return q.options.every((o) => (d[0] % o.key === 0) === o.correct);
            if (/jaune/.test(goal)) {
              const [g, r] = t.split('='), j = s.querySelector('mark'), bout = !j.nextSibling?.textContent.includes('=') && t.trim().endsWith(j.textContent) && j === j.parentElement.lastChild;
              return total(g) === int(r) && q.answer === (g.includes('×') ? (bout ? 'le produit' : 'un facteur') : bout ? (g.includes('+') ? 'la somme' : 'la différence') : 'un terme');
            }
            const [g, r] = el(q.good.html).textContent.split(' : ')[1].split('=');
            return total(g) === int(r) && total(dit) === int(r) && int(q.good.html.match(/est <b>([^<]+)/)[1]) === int(r) && (/Quel calcul/.test(goal) ? q.answer.replace(/\\s/g, '') === dit : int(q.answer) === int(r));
          };
          const fraction = (q, s, goal) => {
            const parts = [...s.querySelectorAll('.ce2-part')].map(part), fs = fracs(s), mots = { demi: 2, tiers: 3, quart: 4, cinquième: 5, sixième: 6, huitième: 8, dixième: 10, douzième: 12 };
            if (/Recoupe/.test(goal)) {
              const [un, deux] = [...s.querySelectorAll('.cp-calc')], cases = [...s.querySelectorAll('b[data-i]')];
              cases.forEach((c, i) => { c.textContent = q.order[i]; });
              const v = [un.textContent, ...deux.textContent.split('=').slice(1)].map(total);
              return cases.length === 2 && pres(v[0], v[1]) && pres(v[1], v[2]) && v[2] > 0 && v[2] <= 1 && q.options.filter((o) => q.order.includes(o.key)).length === 2;
            }
            if (/Quelle part/.test(goal)) return parts[0] === q.answer;
            if (/Quel dessin/.test(goal)) return fs[0] === q.answer && q.options.every((o) => part(el(o.html)) === o.key);
            if (/Écris/.test(goal)) { const [, k, n] = s.textContent.match(/(\\d+)\\s(tiers|[a-zè]+?)s?$/); return q.answer === k + '/' + mots[n]; }
            if (/égale/.test(goal)) return parts[0] === fs[0] && parts[1] === '0/' + q.answer.split('/')[1] && pres(quot(fs[0]), quot(q.answer)) && q.options.filter((o) => pres(quot(o.key), quot(q.answer))).length === 1;
            const [g, d] = s.querySelector('.cp-calc').textContent.replace('?', q.answer).split('='); // « Calcule » et « Trouve ce qui manque »
            return pres(total(g), total(d)) && q.options.filter((o) => pres(quot(o.key), quot(q.answer))).length === 1;
          };
          const posee = (q) => {
            const s = el(q.stage).querySelector('.ce2-posee'), signe = s.firstElementChild.textContent;
            const cols = [...s.children].slice(1).reverse();
            const caze = (c, k) => { const e = c.querySelector('.is-' + k); return e && Number(q.order[e.dataset.i]); };
            const h = cols.map((c) => Number(c.querySelector('i').textContent)), l = cols.map((c) => Number(c.children[2].textContent)), res = cols.map((c) => caze(c, 'res'));
            const total = (d) => d.reduce((s, x, i) => s + x * 10 ** i, 0);
            const vrai = signe === '+' ? total(h) + total(l) : total(h) - total(l);
            if (total(res) !== vrai || int(q.answer) !== vrai || vrai < 1000 || vrai > 9999) return false;
            if (s.querySelectorAll('b').length !== q.order.length || new Set([...s.querySelectorAll('b')].map((e) => e.dataset.i)).size !== q.order.length) return false;
            return cols.every((c, i) => {
              const haut = caze(c, 'haut'), dix = caze(c, 'dix');
              if (signe === '+') return h[i] + l[i] + (haut || 0) === res[i] + (cols[i + 1]?.querySelector('.is-haut') ? 10 : 0);
              return (haut ?? h[i]) + (dix ? 10 : 0) - l[i] === res[i];
            }) && (signe === '+' || total(cols.map((c, i) => (caze(c, 'haut') ?? h[i]) + (caze(c, 'dix') ? 10 : 0))) === total(h)); // casser ne change pas le nombre
          };
          const juste = (q, id) => {
            const s = el(q.stage), txt = s.textContent, goal = el(q.goal).textContent;
            if (s.querySelector('.ce2-posee')) return posee(q);
            if (s.querySelector('.cp-problem')) return probleme(q, s);
            if (id.startsWith('ce2-nb-mots')) return motsJustes(q, s, goal);
            if (/bande bleue/.test(goal)) { const [u, k, d] = q.answer.split(' ').map(Number), large = Number(s.querySelector('rect').getAttribute('width')) / 140; return pres(large, u + k / d) && q.options.filter((o) => { const [a, x, y] = o.key.split(' ').map(Number); return pres(a + x / y, large); }).length === 1; }
            if (s.querySelector('.ce2-frac') && s.querySelector('.blank--sign')) { const [x, y] = fracs(s).map(quot); return (pres(x, y) ? 0 : Math.sign(x - y)) === Number(q.answer); }
            if (s.querySelector('.ce2-frac, .ce2-part') || id === 'ce2-nb-fraction') return fraction(q, s, goal);
            if (s.querySelector('.ce2-blocs')) return [...s.querySelectorAll('.ce2-blocs div')].reduce((t, d) => t + d.querySelectorAll('svg').length * { 9: 1, 5: 10, 46: 100, 58: 1000 }[d.firstChild.getAttribute('width')], 0) === int(q.answer);
            if (q.order) { const v = q.order.map(int); return v.every((x, i) => !i || (/petit au plus grand/.test(goal) ? x > v[i - 1] : x < v[i - 1])); }
            if (s.querySelector('.blank--sign')) { const [x, y] = [...s.querySelectorAll('.ce2-mesure')].map((e) => val(e.textContent)); return Math.sign(x - y) === Number(q.answer); }
            if (s.querySelector('svg')) { // la flèche, entre les deux étiquettes
              const [x, y] = [...s.querySelectorAll('text')].map((t) => int(t.textContent)), at = +s.querySelector('path[fill]').getAttribute('d').match(/^M(\\d+)/)[1];
              return x + (y - x) * (at - 20) / 300 === int(q.answer);
            }
            if (/Entre/.test(goal)) { const [x, y] = q.answer.split(' et ').map(int), r = RANG[goal.match(/centaine|dizaine|millier/)[0]]; return x < int(txt) && int(txt) < y && y - x === r && x % r === 0; }
            if (/double/.test(goal)) return int(goal.match(/\\d+/)[0]) * 2 === int(q.answer) && val(txt.split('=')[0]) === int(q.answer);
            if (/moitié/.test(goal)) return int(q.answer) * 2 === int(txt);
            if (/en tout/.test(goal)) return Math.floor(int(txt) / RANG[goal.match(/centaine|dizaine/)[0]]) === int(q.answer);
            if (/Quel est le chiffre/.test(goal)) return Math.floor(int(txt) / RANG[goal.match(/unité|centaine|dizaine|millier/)[0]]) % 10 === int(q.answer);
            if (/Combien vaut/.test(goal)) return [1, 10, 100, 1000].some((r) => Math.floor(int(txt) / r) % 10 === int(q.answer) / r) && q.answer[0] === goal.match(/\\d/)[0];
            if (id.includes('lettres')) return txt === enLettres(+q.answer) || int(txt) === int(q.answer);
            if (/centaine/.test(txt)) return rangs(txt) === int(q.answer);
            const [g, d] = txt.replace('?', q.answer).split('=');
            return val(g) === val(d);
          };
          const id5 = new Set(['ce2-nb-sens']); // deux signes et trois nombres
          for (const l of LEVELS) {
            for (let k = 0; k < 300; k++) {
              const round = makeRound(l);
              if (new Set(round.map((q) => q.goal + q.stage)).size !== 8) pb.push([l.id, 'question répétée']);
              for (const q of round) {
                n++;
                const keys = q.options.map((o) => o.key), hints = q.order ? q.order.map((_, i) => q.hint('', i).html) : [q.hint(keys.find((x) => x !== q.answer)).html];
                const bad = (why) => pb.push([l.id, why, el(q.goal + ' ' + q.stage).textContent, q.answer, keys, hints]);
                const nbKeys = q.layout === 'three' ? 3 : q.layout === 'chiffres' ? 10 : id5.has(l.id) ? 5 : 4;
                if (keys.length !== nbKeys || new Set(keys).size !== nbKeys) bad('réponses différentes');
                if (q.order ? !q.order.every((x) => keys.includes(x)) : q.options.filter((o) => o.correct).length !== 1 || !q.options.find((o) => o.correct && o.key === q.answer)) bad('bonne réponse');
                if (!juste(q, l.id)) bad('réponse fausse');
                const txt = el([q.goal, q.stage, q.good.html, ...hints, ...q.options.map((o) => o.html)].join(' ').replace(/</g, ' <')).textContent;
                if (hints.some((h) => !h) || /undefined|NaN|null|÷|\\d[.,]\\d|-\\d/.test(txt)) bad('texte');
                const egal = el(q.good.html).textContent.split('=').map(val);
                if (egal.length === 2 && !l.id.startsWith('ce2-nb-mots') && !/ce2-frac|unité|ième|quart|tiers|demi|cp-/.test(q.good.html) && !q.stage.includes('cp-problem') && egal[0] !== egal[1]) bad('explication fausse');
                if (q.fill !== undefined && (q.stage.match(/class="blank/g) || []).length !== 1) bad('un seul trou');
              }
            }
          }
          return [LEVELS.length + ' niveaux, ' + n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 12).map((x) => x.join(' | ')), ...Object.values(vues)];
        }""")
        for line in r: print(line)
        await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
