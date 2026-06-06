# CLAUDE.md — meetup-web

Tento projekt patří samostatnému uživateli (Tomáš Padevět). Pravidla, skills a workflow z projektu kristy-brand se zde nepoužívají.

---

## O projektu

**Název akce:** Speed Mentoring — UX & Design Meetup (AsociaceUX)  
**Datum:** Čtvrtek 25. června 2026 od 18:30  
**Místo:** Kanceláře MEWS, I. P. Pavlova, Praha  
**Formát:** Speed mentoring — 2 kola, každé kolo junior sedí u jednoho mentora, max 5 juniorů/mentor/kolo

---

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS**
- **Supabase** (PostgreSQL + auth pro admin)
- **Deploy:** Vercel

---

## Vizuální styl

- Background: `#091C0D` (tmavě zelená)
- Akcent: `#60C70F` (limetková zelená)
- Text: bílá
- Font: system-ui nebo později vlastní
- Logo: `/assets/Logo AUX.svg`
- Inspirace: slidy v `/assets/` + asociaceux.cz

---

## Databázové tabulky (Supabase)

### `mentors`
| sloupec | typ | popis |
|---------|-----|-------|
| id | uuid | PK |
| name | text | Jméno |
| position | text | Pozice a firma |
| bio | text | Krátké bio |
| topics | text[] | Témata, ve kterých pomáhá |
| photo_url | text | URL fotky |
| order | int | Pořadí v gridu |

### `bookings`
| sloupec | typ | popis |
|---------|-----|-------|
| id | uuid | PK |
| mentor_id | uuid | FK → mentors |
| round | int | 1 nebo 2 |
| junior_name | text | Jméno juniora |
| junior_email | text | Email juniora |
| created_at | timestamptz | Čas rezervace |

---

## Sekce webu (pořadí implementace)

1. Hero — název, datum, místo, CTA
2. O eventu — co je speed mentoring, jak funguje
3. Mentoři — grid s kartami (foto, jméno, pozice, bio, počet volných míst)
4. Rezervace — formulář (jméno, email → kolo 1 → kolo 2)
5. Moje rezervace — přihlásit se emailem, zobrazit/zrušit
6. Admin panel (`/admin`) — přehled rezervací

---

## Komunikační pravidla

- Piš česky nebo anglicky.
- Před implementací shrň přístup a zeptej se, zda souhlasím.
- Žádné zbytečné funkce navíc — jen to, co je v zadání.
- Max 5 juniorů na mentora na kolo.
