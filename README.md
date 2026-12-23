# জনস্বর (JONOSHOR)

জনস্বর Bangladesh public-interest issues-এর একটি দীর্ঘমেয়াদি নথি। নাগরিকরা ইস্যু জমা দেন; প্রশাসক অনুমোদন করলে সেটি প্রকাশিত হয়; অনুমোদিত ইস্যুর অবস্থা ও টাইমলাইন পরে হালনাগাদ করা যায়। এই প্রকল্পের demo records সব কাল্পনিক।

## প্রযুক্তি

- Java 25, Spring Boot 4.2.0, Maven
- Spring MVC, Spring Data JPA, Spring Security 7, Jakarta Validation
- MySQL, BCrypt, stateless JWT (JJWT 0.12.x)
- Static HTML/CSS/vanilla JavaScript with Bootstrap 5 CDN

ইন্টারফেসে বাংলা ও ইংরেজি বেছে নেওয়া যায়। ভাষা বদলালে user-submitted title, description, timeline text ও নাম মূল ভাষাতেই থাকে।

## চালু করা

প্রকল্পটি IntelliJ IDEA-তে খুলুন এবং IntelliJ-এর bundled Maven ব্যবহার করুন। `mvnw` ব্যবহার করার দরকার নেই।

1. MySQL চালু করে database তৈরি করুন:

   ```sql
   CREATE DATABASE jonoshor CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. প্রয়োজনে environment variables দিন। ডিফল্ট হলো `DB_USERNAME=root`, `DB_PASSWORD=changeme`; JWT secret অবশ্যই কমপক্ষে 32 UTF-8 byte হতে হবে।

   ```text
   DB_USERNAME=root
   DB_PASSWORD=changeme
   JWT_SECRET=replace-this-with-a-secret-of-at-least-32-bytes
   ```

3. IntelliJ Maven tool window-তে `compile` চালান, তারপর `spring-boot:run` goal চালান। সফল startup-এর পর খুলুন `http://localhost:8080`। Hibernate `ddl-auto=update` দিয়ে schema তৈরি/আপডেট করে।

4. Unit test চালাতে Maven tool window-তে `test` goal চালান।

Application configuration: `src/main/resources/application.properties`। Database URL-এ `useSSL=false`, `serverTimezone=Asia/Dhaka`, এবং `characterEncoding=utf8` আছে।

## কাল্পনিক ডেমো অ্যাকাউন্ট

Seeder কেবল user, issue, এবং timeline table-গুলো একসঙ্গে খালি থাকলে demo data যোগ করে। Password database-এ BCrypt hash হিসেবে রাখা হয়।

| ইমেইল | পাসওয়ার্ড | ভূমিকা |
| --- | --- | --- |
| `admin@jonoshor.com` | `Admin@12345` | ADMIN |
| `verifier@jonoshor.com` | `Verifier@12345` | VERIFIER |
| `citizen@jonoshor.com` | `Citizen@12345` | CITIZEN |

ডেমো issue ও organization নাম কাল্পনিক; demo source link `example.invalid` domain ব্যবহার করে।

## API

সব endpoint `/api`-এর নিচে JSON গ্রহণ/ফেরত দেয়। JWT প্রয়োজন এমন request-এ `Authorization: Bearer <token>` পাঠান।

| Method | Path | Access | কাজ |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Citizen নিবন্ধন; token ফেরত দেয় |
| POST | `/api/auth/login` | Public | Login; token ফেরত দেয় |
| GET | `/api/auth/me` | Authenticated | বর্তমান user |
| GET | `/api/issues?keyword=&district=&status=&type=&sort=newest&page=0&size=10` | Public | দৃশ্যমান ইস্যু খোঁজা ও pagination; sort `newest`, `oldest`, `longestUnresolved` |
| GET | `/api/issues/{id}` | Public/owner/admin | Issue details; pending/rejected issue-গুলো public নয় |
| POST | `/api/issues` | Authenticated | ইস্যু জমা; status `PENDING_APPROVAL` |
| PUT | `/api/issues/{id}` | Owner/admin | ইস্যু সম্পাদনা; owner কেবল pending/rejected অবস্থায় |
| DELETE | `/api/issues/{id}` | Admin | ইস্যু মুছে ফেলা; `204` |
| GET | `/api/issues/my` | Authenticated | বর্তমান user-এর জমা ইস্যু |
| GET | `/api/issues/{id}/timeline` | Public/authorized | Timeline entries |
| POST | `/api/issues/{id}/timeline` | Verifier/admin | অনুমোদিত ইস্যুতে manual timeline entry |
| GET | `/api/admin/issues/pending` | Admin | অনুমোদনের অপেক্ষায় থাকা ইস্যু |
| PUT | `/api/admin/issues/{id}/approve` | Admin | ইস্যু প্রকাশ |
| PUT | `/api/admin/issues/{id}/reject` | Admin | `{ "reason": "..." }` দিয়ে প্রত্যাখ্যান |
| PUT | `/api/admin/issues/{id}/status` | Admin/verifier | `{ "status": "UNDER_INVESTIGATION", "note": "..." }` দিয়ে বৈধ transition |
| GET | `/api/admin/stats` | Admin | Status ও type অনুযায়ী সংখ্যা |
| GET | `/api/meta/districts` | Public | 64 জেলার Bangla/English label ও সংরক্ষণের value |
| GET | `/api/meta/issue-types` | Public | চার issue type ও Bangla label |

সাধারণ error response: `{ "timestamp", "status", "error", "message", "path", "fieldErrors?" }`। Rate-limit হলে `429`, duplicate email হলে `409`, unauthenticated/unauthorized হলে JSON `401`/`403` ফেরত আসে। Citizen user 24 ঘণ্টায় সর্বোচ্চ 5টি ইস্যু জমা দিতে পারে।

## বর্তমান manual check list

এটি বর্তমানে থাকা API ও UI-র জন্য; verification/evidence upload, notifications, heatmap, AI, এবং user-facing issue edit/delete controls অন্তর্ভুক্ত নয়।

1. Database তৈরি করে অ্যাপ চালান; database খালি থাকলে তিনটি demo user, 12টি fictional issue এবং প্রতিটি issue-তে 2–5টি timeline entry দেখুন। আবার restart করে duplicate seed হচ্ছে কি না দেখুন।
2. Guest হিসেবে home page খুলুন: search, জেলা/status/type filter, sort, pagination, public issue details এবং timeline দেখুন। Pending/rejected issue public results-এ না থাকার বিষয়টি নিশ্চিত করুন।
3. Register করুন: invalid email, 8 অক্ষরের কম password, duplicate email এবং সফল CITIZEN account response পরীক্ষা করুন। Login ও `GET /api/auth/me` চালান; logout-এর পর protected page-এ গেলে login-এ ফেরত যাওয়া দেখুন।
4. Citizen হিসেবে valid issue জমা দিন: response `201` ও `PENDING_APPROVAL` হবে। `My Issues`-এ এটি দেখুন। Owner হিসেবে pending issue edit করুন; rejected issue edit করলে সেটি আবার approval queue-তে যায়। 24 ঘণ্টায় 5টি issue জমা দিয়ে 6-য় `429` পরীক্ষা করুন.
5. Admin হিসেবে pending issue approve করুন; status `REPORTED` ও auto timeline entry দেখুন. অন্য issue-কে কমপক্ষে 10-character reason দিয়ে reject করুন; My Issues-এ rejection reason দেখুন.
6. Verifier হিসেবে approved issue-তে manual timeline entry যোগ করুন. `REPORTED -> UNDER_INVESTIGATION`, `UNDER_INVESTIGATION -> IN_COURT/RESOLVED/STALLED`, `IN_COURT -> RESOLVED/STALLED`, এবং `STALLED -> UNDER_INVESTIGATION/IN_COURT` transition পরীক্ষা করুন; invalid transition `400` এবং resolved final থাকা নিশ্চিত করুন.
7. Admin হিসেবে pending queue, approve/reject modal, status/type stats, এবং admin-only delete API পরীক্ষা করুন. Verifier-এর admin-only route access `403`; unauthenticated protected request `401` JSON ফেরত দেয়.
8. Issue details page-এ category-specific fields, severity, unresolved days, chronological timeline, source links ও system tag দেখুন. Verifier/admin-এর timeline/status controls, citizen/guest-এর controls অনুপস্থিত থাকা নিশ্চিত করুন.
9. `javascript:`-এর মতো link এবং HTML-সদৃশ user text দিয়ে দেখুন যে link গ্রহণ/রেন্ডার নিরাপদ থাকে এবং user text markup হিসেবে কার্যকর হয় না.

Issue category edit করা হয় না: JPA SINGLE_TABLE entity-র discriminator subclass স্থির থাকে, তাই অন্য type-এ পরিবর্তন `400` দেয়।

## Project layout

Java source `src/main/java/com/example/Jonossor/`-এ `config`, `security`, `controller`, `service`, `repository`, `model`, `factory`, `dto`, `mapper`, এবং `exception` package-এ সাজানো। Frontend `src/main/resources/static/`-এ। Diagrams `docs/`-এ।
