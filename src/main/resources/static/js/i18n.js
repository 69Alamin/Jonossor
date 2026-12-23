"use strict";

const I18N = {
  bn: {
    "nav.brand": "জনস্বর", "nav.home": "ইস্যু দেখুন", "nav.myIssues": "আমার ইস্যু", "nav.submit": "ইস্যু জমা দিন",
    "nav.admin": "প্রশাসন", "nav.login": "লগইন", "nav.register": "নিবন্ধন", "nav.logout": "লগআউট",
    "nav.menu": "মেনু খুলুন", "nav.switchLanguage": "ভাষা পরিবর্তন করুন", "nav.languageButton": "English",
    "home.pageTitle": "জনস্বর — জনস্বার্থের বিষয়সমূহ", "home.title": "গুরুত্বপূর্ণ বিষয়গুলো মনে রাখুন", "home.eyebrow": "জনস্বার্থে তথ্য, সময়রেখায়",
    "home.intro": "জনজীবনের বিষয় জমা দিন, অগ্রগতি অনুসরণ করুন এবং সময়ের সঙ্গে কী ঘটেছে তা দেখুন।",
    "home.submit": "একটি ইস্যু জমা দিন", "home.searchTitle": "ইস্যু খুঁজুন", "home.keyword": "শব্দ দিয়ে খুঁজুন",
    "home.keywordPlaceholder": "শিরোনাম বা বিবরণ", "home.district": "জেলা", "home.allDistricts": "সব জেলা",
    "filter.status": "অবস্থা", "filter.allStatuses": "সব অবস্থা", "filter.type": "ধরন", "filter.allTypes": "সব ধরন",
    "filter.sort": "সাজান", "filter.newest": "নতুন আগে", "filter.oldest": "পুরোনো আগে",
    "filter.longestUnresolved": "দীর্ঘদিন অমীমাংসিত", "btn.search": "খুঁজুন", "btn.clear": "পরিষ্কার",
    "home.resultsTitle": "চলমান জনস্বার্থের ইস্যু", "home.resultCount": "{n}টি ইস্যু", "home.details": "বিস্তারিত",
    "home.empty": "এই অনুসন্ধানে কোনো প্রকাশিত ইস্যু পাওয়া যায়নি।", "home.pagination": "ইস্যু পৃষ্ঠা",
    "home.previousPage": "আগের পৃষ্ঠা", "home.nextPage": "পরের পৃষ্ঠা",
    "home.footer": "জনস্বর — জনস্বার্থের বিষয়গুলোর দীর্ঘমেয়াদি নথি",
    "auth.account": "আপনার অ্যাকাউন্ট", "auth.loginPageTitle": "লগইন — জনস্বর", "auth.loginTitle": "লগইন", "auth.loginIntro": "আপনার ইস্যু ও সময়রেখা দেখতে প্রবেশ করুন।",
    "auth.email": "ইমেইল", "auth.password": "পাসওয়ার্ড", "auth.login": "লগইন করুন",
    "auth.newHere": "নতুন এখানে?", "auth.createAccount": "অ্যাকাউন্ট তৈরি করুন", "auth.community": "জনস্বর সম্প্রদায়",
    "auth.registerPageTitle": "নিবন্ধন — জনস্বর", "auth.registerTitle": "নাগরিক অ্যাকাউন্ট তৈরি", "auth.registerIntro": "নিবন্ধনের পর আপনার ভূমিকা হবে নাগরিক।",
    "auth.name": "নাম", "auth.passwordHint": "কমপক্ষে ৮টি অক্ষর ব্যবহার করুন।", "auth.register": "নিবন্ধন করুন",
    "auth.alreadyRegistered": "আগে থেকেই অ্যাকাউন্ট আছে?", "auth.loginLink": "লগইন করুন",
    "details.pageTitle": "ইস্যুর বিবরণ — জনস্বর", "details.back": "← সব ইস্যু", "details.timelineTitle": "ইস্যুর সময়রেখা", "details.timelineFormTitle": "সময়রেখায় অগ্রগতি যোগ করুন",
    "details.title": "শিরোনাম", "details.details": "বিস্তারিত", "details.sourceOptional": "উৎস লিংক (ঐচ্ছিক)",
    "details.addTimeline": "সময়রেখায় যোগ করুন", "details.statusTitle": "ইস্যুর অবস্থা পরিবর্তন",
    "details.nextStatus": "পরবর্তী অবস্থা", "details.noteOptional": "নোট (ঐচ্ছিক)", "details.update": "আপডেট",
    "currency.bdt": "টাকা", "details.estimatedAmount": "আনুমানিক অর্থ", "details.organization": "সংশ্লিষ্ট প্রতিষ্ঠান", "details.crimeType": "ঘটনার ধরন",
    "details.policeCaseNumber": "মামলা নম্বর", "details.claimText": "দাবির বিবরণ", "details.spreadPlatform": "ছড়ানোর মাধ্যম",
    "details.authority": "সংশ্লিষ্ট কর্তৃপক্ষ", "details.affectedPeople": "প্রভাবিত মানুষ", "details.district": "জেলা: {district}",
    "details.created": "জমা: {date}", "details.unresolvedDays": "{n} দিন ধরে অমীমাংসিত", "details.severity": "তীব্রতার মান: {n}/১০", "details.rejectionReason": "প্রত্যাখ্যানের কারণ: {reason}",
    "details.source": "তথ্যসূত্র দেখুন", "details.mainSource": "মূল তথ্যসূত্র দেখুন", "details.timelineSource": "এই আপডেটের তথ্যসূত্র",
    "details.timelineCount": "{n}টি আপডেট", "details.emptyTimeline": "এখনও কোনো সময়রেখা আপডেট নেই।",
    "details.system": "সিস্টেম", "details.addedBy": "যোগ করেছেন: {name}", "details.missingIssue": "ইস্যুর পরিচিতি পাওয়া যায়নি।",
    "details.timelineAdded": "সময়রেখায় আপডেট যোগ হয়েছে।", "details.statusUpdated": "ইস্যুর অবস্থা আপডেট হয়েছে।",
    "submit.pageTitle": "ইস্যু জমা — জনস্বর", "submit.eyebrow": "আপনার প্রতিবেদন", "submit.title": "নতুন ইস্যু জমা দিন",
    "submit.intro": "জমা দেওয়ার পর প্রশাসকের অনুমোদন না হওয়া পর্যন্ত ইস্যুটি প্রকাশ্যে দেখা যাবে না।",
    "submit.type": "ইস্যুর ধরন", "submit.typePlaceholder": "ধরন নির্বাচন করুন", "submit.titleLabel": "শিরোনাম",
    "submit.titleHelp": "১০ থেকে ২০০ অক্ষরের মধ্যে।", "submit.description": "বিবরণ",
    "submit.descriptionHelp": "কমপক্ষে ৫০ অক্ষরে বিষয়টি ব্যাখ্যা করুন।", "submit.district": "জেলা",
    "submit.districtPlaceholder": "জেলা নির্বাচন করুন", "submit.source": "তথ্যসূত্রের লিংক (ঐচ্ছিক)",
    "submit.submit": "অনুমোদনের জন্য জমা দিন", "submit.amount": "আনুমানিক অর্থের পরিমাণ (টাকা)",
    "submit.organization": "সংশ্লিষ্ট কাল্পনিক/প্রাতিষ্ঠানিক নাম", "submit.crimeType": "ঘটনার ধরন",
    "submit.policeCaseNumber": "মামলা নম্বর (ঐচ্ছিক)", "submit.claimText": "যে দাবিটি ছড়িয়েছে",
    "submit.spreadPlatform": "যেখানে ছড়িয়েছে", "submit.authority": "সংশ্লিষ্ট কর্তৃপক্ষ",
    "submit.affectedPeople": "প্রভাবিত মানুষের আনুমানিক সংখ্যা",
    "my.pageTitle": "আমার ইস্যু — জনস্বর", "my.eyebrow": "আপনার অবদান", "my.title": "আমার জমা দেওয়া ইস্যু", "my.newIssue": "নতুন ইস্যু",
    "my.empty": "আপনি এখনও কোনো ইস্যু জমা দেননি।", "my.district": "জেলা: {district}",
    "admin.pageTitle": "প্রশাসন — জনস্বর", "admin.eyebrow": "পর্যালোচনা ও পরিসংখ্যান", "admin.title": "প্রশাসন প্যানেল",
    "admin.statusStats": "অবস্থা অনুযায়ী মোট", "admin.typeStats": "ধরন অনুযায়ী মোট",
    "admin.pending": "অনুমোদনের অপেক্ষায়", "admin.refresh": "রিফ্রেশ", "admin.rejectTitle": "ইস্যু প্রত্যাখ্যান",
    "admin.rejectHelp": "প্রত্যাখ্যানের কারণ কমপক্ষে ১০ অক্ষরে লিখুন।", "admin.reason": "কারণ",
    "admin.back": "ফিরে যান", "admin.close": "বন্ধ করুন", "admin.confirmReject": "প্রত্যাখ্যান নিশ্চিত করুন", "admin.approve": "অনুমোদন",
    "admin.reject": "প্রত্যাখ্যান", "admin.details": "বিস্তারিত", "admin.districtSubmitter": "জেলা: {district} · জমাদানকারী: {name}",
    "admin.unknownName": "নাম নেই", "admin.emptyPending": "অনুমোদনের অপেক্ষায় কোনো ইস্যু নেই।",
    "status.PENDING_APPROVAL": "অনুমোদনের অপেক্ষায়", "status.REJECTED": "প্রত্যাখ্যাত", "status.REPORTED": "প্রকাশিত",
    "status.UNDER_INVESTIGATION": "তদন্ত চলছে", "status.IN_COURT": "আদালতে", "status.RESOLVED": "সমাধান হয়েছে", "status.STALLED": "স্থগিত",
    "type.CORRUPTION": "দুর্নীতি", "type.CRIME": "অপরাধ", "type.FAKE_NEWS": "ভুয়া খবর", "type.PUBLIC_SERVICE": "জনসেবা",
    "msg.networkError": "সার্ভারের সঙ্গে সংযোগ করা যায়নি। অ্যাপ চালু আছে কি না দেখুন।",
    "msg.requestFailed": "অনুরোধটি সম্পন্ন করা যায়নি।", "msg.loginFailed": "ইমেইল বা পাসওয়ার্ড সঠিক নয়।",
    "msg.unauthorized": "আবার লগইন করুন।", "msg.forbidden": "এই কাজের অনুমতি নেই।", "msg.notFound": "তথ্যটি পাওয়া যায়নি।",
    "msg.conflict": "এই তথ্যের সঙ্গে একটি রেকর্ড আগে থেকেই আছে।", "msg.tooMany": "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
    "msg.badRequest": "অনুরোধের তথ্য সঠিক নয়।", "msg.serverError": "সার্ভারে সমস্যা হয়েছে। আবার চেষ্টা করুন।",
    "msg.validationFailed": "দেওয়া তথ্য যাচাই করুন।", "validation.required": "{label} আবশ্যক।",
    "validation.email": "সঠিক ইমেইল ঠিকানা লিখুন।", "validation.minLength": "{label}-এ কমপক্ষে {n}টি অক্ষর দিন।",
    "validation.maxLength": "{label}-এ সর্বোচ্চ {n}টি অক্ষর দিন।", "validation.min": "{label}-এর মান কমপক্ষে {n} হতে হবে।",
    "validation.max": "{label}-এর মান সর্বোচ্চ {n} হতে হবে।", "validation.invalid": "{label}-এর মান সঠিক নয়।",
    "date.missing": "তারিখ নেই", "timeline.system.ISSUE_REPORTED": "ইস্যু রিপোর্ট করা হয়েছে",
    "timeline.system.ISSUE_REPORTED.details": "ইস্যুটি জমা দেওয়া হয়েছে এবং প্রশাসকের অনুমোদনের অপেক্ষায় রয়েছে।",
    "timeline.system.ISSUE_APPROVED": "ইস্যু অনুমোদিত হয়েছে", "timeline.system.ISSUE_APPROVED.details": "প্রশাসক ইস্যুটি অনুমোদন করেছেন।",
    "timeline.system.ISSUE_REJECTED": "ইস্যু প্রত্যাখ্যাত হয়েছে", "timeline.system.STATUS_CHANGED": "ইস্যুর অবস্থা পরিবর্তন: {status}",
    "timeline.system.STATUS_CHANGED.details": "ইস্যুর অবস্থা পরিবর্তন করে {status} করা হয়েছে।",
    "timeline.system.STATUS_CHANGED_UNDER_INVESTIGATION": "ইস্যুর অবস্থা পরিবর্তন: তদন্ত চলছে",
    "timeline.system.STATUS_CHANGED_IN_COURT": "ইস্যুর অবস্থা পরিবর্তন: আদালতে",
    "timeline.system.STATUS_CHANGED_RESOLVED": "ইস্যুর অবস্থা পরিবর্তন: সমাধান হয়েছে",
    "timeline.system.STATUS_CHANGED_STALLED": "ইস্যুর অবস্থা পরিবর্তন: স্থগিত"
  },
  en: {
    "nav.brand": "Jonoshor", "nav.home": "Browse issues", "nav.myIssues": "My issues", "nav.submit": "Submit an issue",
    "nav.admin": "Admin", "nav.login": "Log in", "nav.register": "Register", "nav.logout": "Log out",
    "nav.menu": "Open menu", "nav.switchLanguage": "Switch language", "nav.languageButton": "বাংলা",
    "home.pageTitle": "Jonoshor — Public-interest issues", "home.title": "Keep important issues in view", "home.eyebrow": "Public issues, kept on the record",
    "home.intro": "Submit public-interest issues, follow their progress, and see what happens over time.",
    "home.submit": "Submit an issue", "home.searchTitle": "Find issues", "home.keyword": "Search by keyword",
    "home.keywordPlaceholder": "Title or description", "home.district": "District", "home.allDistricts": "All districts",
    "filter.status": "Status", "filter.allStatuses": "All statuses", "filter.type": "Type", "filter.allTypes": "All types",
    "filter.sort": "Sort by", "filter.newest": "Newest first", "filter.oldest": "Oldest first",
    "filter.longestUnresolved": "Longest unresolved", "btn.search": "Search", "btn.clear": "Clear",
    "home.resultsTitle": "Public-interest issues", "home.resultCount": "{n} issues", "home.details": "Details",
    "home.empty": "No public issues match this search.", "home.pagination": "Issue pages",
    "home.previousPage": "Previous page", "home.nextPage": "Next page",
    "home.footer": "Jonoshor — a long-term record of public-interest issues",
    "auth.account": "Your account", "auth.loginPageTitle": "Log in — Jonoshor", "auth.loginTitle": "Log in", "auth.loginIntro": "Sign in to view your issues and timelines.",
    "auth.email": "Email", "auth.password": "Password", "auth.login": "Log in",
    "auth.newHere": "New here?", "auth.createAccount": "Create an account", "auth.community": "The Jonoshor community",
    "auth.registerPageTitle": "Register — Jonoshor", "auth.registerTitle": "Create a citizen account", "auth.registerIntro": "New accounts are registered as citizens.",
    "auth.name": "Name", "auth.passwordHint": "Use at least 8 characters.", "auth.register": "Register",
    "auth.alreadyRegistered": "Already have an account?", "auth.loginLink": "Log in",
    "details.pageTitle": "Issue details — Jonoshor", "details.back": "← All issues", "details.timelineTitle": "Issue timeline", "details.timelineFormTitle": "Add a timeline update",
    "details.title": "Title", "details.details": "Details", "details.sourceOptional": "Source link (optional)",
    "details.addTimeline": "Add to timeline", "details.statusTitle": "Change issue status",
    "details.nextStatus": "Next status", "details.noteOptional": "Note (optional)", "details.update": "Update",
    "currency.bdt": "BDT", "details.estimatedAmount": "Estimated amount", "details.organization": "Related organization", "details.crimeType": "Incident type",
    "details.policeCaseNumber": "Police case number", "details.claimText": "Claim details", "details.spreadPlatform": "Platform where it spread",
    "details.authority": "Related authority", "details.affectedPeople": "People affected", "details.district": "District: {district}",
    "details.created": "Submitted: {date}", "details.unresolvedDays": "Unresolved for {n} days", "details.severity": "Severity: {n}/10", "details.rejectionReason": "Rejection reason: {reason}",
    "details.source": "View source", "details.mainSource": "View main source", "details.timelineSource": "View update source",
    "details.timelineCount": "{n} updates", "details.emptyTimeline": "There are no timeline updates yet.",
    "details.system": "System", "details.addedBy": "Added by: {name}", "details.missingIssue": "Issue ID was not provided.",
    "details.timelineAdded": "Timeline update added.", "details.statusUpdated": "Issue status updated.",
    "submit.pageTitle": "Submit an issue — Jonoshor", "submit.eyebrow": "Your report", "submit.title": "Submit a new issue",
    "submit.intro": "Your issue will remain private until an administrator approves it.",
    "submit.type": "Issue type", "submit.typePlaceholder": "Choose a type", "submit.titleLabel": "Title",
    "submit.titleHelp": "Use 10 to 200 characters.", "submit.description": "Description",
    "submit.descriptionHelp": "Describe the issue in at least 50 characters.", "submit.district": "District",
    "submit.districtPlaceholder": "Choose a district", "submit.source": "Source link (optional)",
    "submit.submit": "Submit for approval", "submit.amount": "Estimated amount (BDT)",
    "submit.organization": "Related organization or institution", "submit.crimeType": "Incident type",
    "submit.policeCaseNumber": "Police case number (optional)", "submit.claimText": "Claim that was shared",
    "submit.spreadPlatform": "Where it was shared", "submit.authority": "Related authority",
    "submit.affectedPeople": "Estimated number of people affected",
    "my.pageTitle": "My issues — Jonoshor", "my.eyebrow": "Your contributions", "my.title": "Issues I submitted", "my.newIssue": "New issue",
    "my.empty": "You have not submitted any issues yet.", "my.district": "District: {district}",
    "admin.pageTitle": "Admin — Jonoshor", "admin.eyebrow": "Review and statistics", "admin.title": "Admin panel",
    "admin.statusStats": "Counts by status", "admin.typeStats": "Counts by type",
    "admin.pending": "Awaiting approval", "admin.refresh": "Refresh", "admin.rejectTitle": "Reject issue",
    "admin.rejectHelp": "Enter a reason with at least 10 characters.", "admin.reason": "Reason",
    "admin.back": "Go back", "admin.close": "Close", "admin.confirmReject": "Confirm rejection", "admin.approve": "Approve",
    "admin.reject": "Reject", "admin.details": "Details", "admin.districtSubmitter": "District: {district} · Submitted by: {name}",
    "admin.unknownName": "Name unavailable", "admin.emptyPending": "No issues are awaiting approval.",
    "status.PENDING_APPROVAL": "Awaiting approval", "status.REJECTED": "Rejected", "status.REPORTED": "Reported",
    "status.UNDER_INVESTIGATION": "Under investigation", "status.IN_COURT": "In court", "status.RESOLVED": "Resolved", "status.STALLED": "Stalled",
    "type.CORRUPTION": "Corruption", "type.CRIME": "Crime", "type.FAKE_NEWS": "False information", "type.PUBLIC_SERVICE": "Public service",
    "msg.networkError": "Could not connect to the server. Check that the app is running.",
    "msg.requestFailed": "The request could not be completed.", "msg.loginFailed": "Email or password is incorrect.",
    "msg.unauthorized": "Please log in again.", "msg.forbidden": "You do not have permission to do this.", "msg.notFound": "The requested information was not found.",
    "msg.conflict": "A record with this information already exists.", "msg.tooMany": "Too many attempts. Please try again later.",
    "msg.badRequest": "The request data is invalid.", "msg.serverError": "A server error occurred. Please try again.",
    "msg.validationFailed": "Please check the information you entered.", "validation.required": "{label} is required.",
    "validation.email": "Enter a valid email address.", "validation.minLength": "{label} must be at least {n} characters.",
    "validation.maxLength": "{label} must be no more than {n} characters.", "validation.min": "{label} must be at least {n}.",
    "validation.max": "{label} must be no more than {n}.", "validation.invalid": "Enter a valid value for {label}.",
    "date.missing": "Date unavailable", "timeline.system.ISSUE_REPORTED": "Issue reported",
    "timeline.system.ISSUE_REPORTED.details": "The issue was submitted and is awaiting administrator approval.",
    "timeline.system.ISSUE_APPROVED": "Issue approved", "timeline.system.ISSUE_APPROVED.details": "An administrator approved the issue.",
    "timeline.system.ISSUE_REJECTED": "Issue rejected", "timeline.system.STATUS_CHANGED": "Issue status changed: {status}",
    "timeline.system.STATUS_CHANGED.details": "The issue status changed to {status}.",
    "timeline.system.STATUS_CHANGED_UNDER_INVESTIGATION": "Issue status changed: Under investigation",
    "timeline.system.STATUS_CHANGED_IN_COURT": "Issue status changed: In court",
    "timeline.system.STATUS_CHANGED_RESOLVED": "Issue status changed: Resolved",
    "timeline.system.STATUS_CHANGED_STALLED": "Issue status changed: Stalled"
  }
};

let activeLang = "bn";
try { activeLang = localStorage.getItem("lang") === "en" ? "en" : "bn"; } catch (error) { activeLang = "bn"; }
document.documentElement.lang = activeLang;

function t(key, params) {
  const value = I18N[activeLang][key] ?? I18N.bn[key] ?? key;
  return String(value).replace(/\{([^}]+)\}/g, function (match, name) {
    return params && Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match;
  });
}

function fmtNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return String(value ?? "");
  return number.toLocaleString(activeLang === "bn" ? "bn-BD" : "en-US");
}

function fmtDate(value) {
  if (!value) return t("date.missing");
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString(activeLang === "bn" ? "bn-BD" : "en-US", { year: "numeric", month: "short", day: "numeric" });
}

function applyTranslations(root) {
  const scope = root || document;
  if (scope === document) document.documentElement.lang = activeLang;
  const elements = [];
  if (scope.nodeType === Node.ELEMENT_NODE && scope.matches("[data-i18n], [data-i18n-placeholder], [data-i18n-title], [data-i18n-aria-label]")) elements.push(scope);
  if (scope.querySelectorAll) elements.push(...scope.querySelectorAll("[data-i18n], [data-i18n-placeholder], [data-i18n-title], [data-i18n-aria-label]"));
  elements.forEach(function (element) {
    if (element.dataset.i18n) element.textContent = t(element.dataset.i18n);
    if (element.dataset.i18nPlaceholder) element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
    if (element.dataset.i18nTitle) element.setAttribute("title", t(element.dataset.i18nTitle));
    if (element.dataset.i18nAriaLabel) element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  if (scope === document) document.documentElement.classList.remove("i18n-pending");
}

function setLang(lang) {
  activeLang = lang === "en" ? "en" : "bn";
  try { localStorage.setItem("lang", activeLang); } catch (error) { /* Storage may be disabled. */ }
  applyTranslations(document);
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: activeLang } }));
}

function toggleLang() { setLang(activeLang === "bn" ? "en" : "bn"); }

window.I18N = I18N;
window.t = t;
window.fmtNumber = fmtNumber;
window.fmtDate = fmtDate;
window.applyTranslations = applyTranslations;
window.setLang = setLang;
window.toggleLang = toggleLang;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () { applyTranslations(document); }, { once: true });
} else {
  applyTranslations(document);
}
