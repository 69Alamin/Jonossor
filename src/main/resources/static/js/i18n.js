"use strict";

const I18N = {
  bn: {
    "nav.brand": "জনস্বর", "nav.home": "ইস্যু দেখুন", "nav.myIssues": "আমার ইস্যু", "nav.submit": "ইস্যু জমা দিন",
    "nav.admin": "প্রশাসন", "nav.login": "লগইন", "nav.register": "নিবন্ধন", "nav.logout": "লগআউট",
    "nav.menu": "মেনু খুলুন", "nav.switchLanguage": "ভাষা পরিবর্তন করুন", "nav.languageButton": "English",
    "nav.claims": "দাবি যাচাই", "nav.sources": "তথ্যসূত্র", "nav.submitClaim": "দাবি জমা দিন", "nav.verifier": "যাচাই ডেস্ক",
    "claims.pageTitle": "দাবি যাচাই — জনস্বর", "claims.eyebrow": "যাচাই ও প্রমাণ", "claims.title": "জনসাধারণের দাবি",
    "claims.intro": "দাবিগুলোকে যাচাইয়ের অবস্থা, প্রমাণ ও তথ্যসূত্রসহ দেখুন। অযাচাইকৃত দাবি প্রতিষ্ঠিত তথ্য নয়।",
    "claims.keyword": "দাবির শব্দ খুঁজুন", "claims.status": "যাচাইয়ের অবস্থা", "claims.allStatuses": "সব অবস্থা",
    "claims.search": "দাবি খুঁজুন", "claims.empty": "এই অনুসন্ধানে কোনো প্রকাশ্য দাবি পাওয়া যায়নি।",
    "claims.pagination": "দাবির পৃষ্ঠা", "claims.previous": "আগের পৃষ্ঠা", "claims.next": "পরের পৃষ্ঠা",
    "claims.count": "{n}টি দাবি", "claims.details": "দাবি ও প্রমাণ দেখুন", "claims.issue": "সম্পর্কিত ইস্যু #{id}",
    "claimStatus.UNVERIFIED": "যাচাই হয়নি", "claimStatus.UNDER_REVIEW": "পর্যালোচনা চলছে",
    "claimStatus.VERIFIED_TRUE": "সত্য বলে যাচাইকৃত", "claimStatus.FALSE": "মিথ্যা বলে যাচাইকৃত", "claimStatus.MISLEADING": "বিভ্রান্তিকর",
    "verificationLevel.COMMUNITY": "সম্প্রদায় পর্যায়", "verificationLevel.EXPERT": "বিশেষজ্ঞ পর্যায়", "verificationLevel.OFFICIAL": "আনুষ্ঠানিক পর্যায়",
    "sourceType.NEWS": "সংবাদমাধ্যম", "sourceType.GOVERNMENT": "সরকারি উৎস", "sourceType.ORGANIZATION": "প্রতিষ্ঠান", "sourceType.PERSON": "ব্যক্তি", "sourceType.OTHER": "অন্যান্য",
    "claimDetails.pageTitle": "দাবির বিস্তারিত — জনস্বর", "claimDetails.back": "← সব দাবি", "claimDetails.submitted": "জমা দিয়েছেন: {name}",
    "claimDetails.created": "জমা: {date}", "claimDetails.original": "মূল লিংক", "claimDetails.issue": "সম্পর্কিত ইস্যু দেখুন",
    "claimDetails.allegationNote": "এই পৃষ্ঠায় দাবি, তার প্রমাণ ও যাচাইয়ের ইতিহাস দেখানো হয়। যাচাই না হওয়া পর্যন্ত দাবিটি অভিযোগ হিসেবেই বিবেচ্য।",
    "claimDetails.evidence": "প্রকাশ্য প্রমাণ", "claimDetails.sources": "তথ্যসূত্র ও নির্ভরযোগ্যতা", "claimDetails.history": "সংশোধন ও যাচাইয়ের ইতিহাস",
    "claimDetails.approved": "অনুমোদিত", "claimDetails.pending": "অনুমোদনের অপেক্ষায়", "claimDetails.archive": "সংরক্ষিত কপি",
    "claimDetails.reliability": "নির্ভরযোগ্যতা: {n}/১০০", "claimDetails.noEvidence": "এখনও কোনো অনুমোদিত প্রমাণ নেই।",
    "claimDetails.noSources": "কোনো তথ্যসূত্র যুক্ত হয়নি।", "claimDetails.noHistory": "এখনও কোনো যাচাইয়ের সিদ্ধান্ত নেই।",
    "claimDetails.verifier": "যাচাইকারী: {name}", "claimDetails.supersedes": "আগের রেকর্ড #{id}-এর সংশোধন",
    "claimDetails.reopenExplanation": "আগের রায় অপরিবর্তিত রেখে দাবিটি নতুন পর্যালোচনার জন্য আবার খোলা হয়েছে।",
    "claimDetails.flag": "দাবিটি ফ্ল্যাগ করুন", "claimDetails.flagPrompt": "ফ্ল্যাগ করার কারণ লিখুন", "claimDetails.flagged": "ফ্ল্যাগটি প্রশাসকের পর্যালোচনার জন্য পাঠানো হয়েছে।",
    "submitClaim.pageTitle": "দাবি জমা — জনস্বর", "submitClaim.eyebrow": "যাচাইয়ের জন্য জমা দিন", "submitClaim.title": "একটি দাবি জমা দিন",
    "submitClaim.intro": "দাবিটি অযাচাইকৃত হিসেবে জমা হবে। নিশ্চিত তথ্য হিসেবে উপস্থাপন করবেন না।",
    "submitClaim.text": "যে দাবিটি যাচাই করতে চান", "submitClaim.textHelp": "২০ থেকে ২০০০ অক্ষর লিখুন।",
    "submitClaim.originalUrl": "দাবির মূল লিংক (ঐচ্ছিক)", "submitClaim.issueId": "সম্পর্কিত ইস্যু নম্বর (ঐচ্ছিক)",
    "submitClaim.submit": "যাচাইয়ের জন্য জমা দিন", "submitClaim.success": "দাবিটি জমা হয়েছে। যাচাই না হওয়া পর্যন্ত এটি অযাচাইকৃত থাকবে।",
    "sources.pageTitle": "তথ্যসূত্র — জনস্বর", "sources.eyebrow": "উৎস তালিকা", "sources.title": "তথ্যসূত্র",
    "sources.intro": "দাবি যাচাইয়ে ব্যবহৃত তথ্যসূত্র ও তাদের বর্তমান নির্ভরযোগ্যতার স্কোর দেখুন।",
    "sources.name": "উৎসের নাম", "sources.url": "উৎসের লিংক", "sources.type": "উৎসের ধরন", "sources.score": "নির্ভরযোগ্যতার স্কোর: {n}/১০০",
    "sources.empty": "এখনও কোনো তথ্যসূত্র নেই।", "sources.addTitle": "নতুন তথ্যসূত্র যোগ করুন", "sources.add": "তথ্যসূত্র যোগ করুন", "sources.added": "তথ্যসূত্র যোগ হয়েছে।",
    "verifier.pageTitle": "যাচাই ডেস্ক — জনস্বর", "verifier.eyebrow": "যাচাইকারী কাজের তালিকা", "verifier.title": "দাবি পর্যালোচনা",
    "verifier.open": "খোলা কিউ", "verifier.mine": "আমার দায়িত্ব", "verifier.empty": "এই তালিকায় কোনো দাবি নেই।",
    "verifier.take": "পর্যালোচনার দায়িত্ব নিন", "verifier.reopen": "সংশোধনের জন্য আবার খুলুন", "verifier.release": "কিউতে ছেড়ে দিন",
    "verifier.assigned": "দায়িত্বপ্রাপ্ত: {name}", "verifier.reviewTitle": "যাচাই ফর্ম", "verifier.verdict": "যাচাইয়ের সিদ্ধান্ত",
    "verifier.explanation": "ব্যাখ্যা", "verifier.explanationHelp": "কমপক্ষে ৫০ অক্ষরে প্রমাণ ও যুক্তি লিখুন।",
    "verifier.level": "যাচাইয়ের স্তর", "verifier.sources": "যুক্ত তথ্যসূত্র", "verifier.sourceHelp": "অন্তত একটি অনুমোদিত প্রমাণ বা তথ্যসূত্র থাকতে হবে।",
    "verifier.issueVerdict": "সিদ্ধান্ত প্রকাশ করুন", "verifier.saved": "যাচাইয়ের সিদ্ধান্ত সংরক্ষিত হয়েছে।",
    "verifier.evidenceTitle": "প্রমাণ ব্যবস্থাপনা", "verifier.evidenceDescription": "প্রমাণের বিবরণ", "verifier.file": "ছবি বা PDF ফাইল",
    "verifier.uploadFile": "ফাইল আপলোড করুন", "verifier.link": "প্রমাণের লিংক", "verifier.archiveUrl": "আর্কাইভ লিংক (ঐচ্ছিক)",
    "verifier.addLink": "লিংক যোগ করুন", "verifier.approve": "প্রমাণ অনুমোদন করুন", "verifier.delete": "প্রমাণ মুছুন",
    "verifier.evidenceAdded": "প্রমাণ যোগ হয়েছে। নাগরিকের জমা দেওয়া প্রমাণ অনুমোদনের অপেক্ষায় থাকবে।",
    "verifier.released": "দাবিটি কিউতে ফেরত গেছে।", "verifier.reopened": "দাবিটি সংশোধনের জন্য আবার খোলা হয়েছে।",
    "issue.relatedClaims": "সম্পর্কিত দাবি", "issue.noClaims": "এই ইস্যুর সঙ্গে কোনো দাবি যুক্ত নেই।", "issue.flag": "ইস্যুটি ফ্ল্যাগ করুন",
    "flag.promptIssue": "ইস্যুটি ফ্ল্যাগ করার কারণ লিখুন", "flag.submit": "ফ্ল্যাগ জমা দিন",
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
    "admin.statusStats": "অবস্থা অনুযায়ী মোট", "admin.typeStats": "ধরন অনুযায়ী মোট", "admin.claimStatusStats": "দাবির যাচাইয়ের অবস্থা",
    "admin.flags": "ফ্ল্যাগ ও মডারেশন", "admin.emptyFlags": "এখনও কোনো ফ্ল্যাগ জমা হয়নি।", "admin.openFlagged": "চিহ্নিত বিষয় খুলুন",
    "admin.resolveFlag": "সমাধান হিসেবে চিহ্নিত করুন", "admin.dismissFlag": "ফ্ল্যাগ বাতিল করুন", "admin.resolutionNote": "মডারেশন নোট লিখুন",
    "admin.flagReporter": "জমা দিয়েছেন: {name}", "flagTarget.CLAIM": "দাবি", "flagTarget.ISSUE": "ইস্যু", "flagTarget.EVIDENCE": "প্রমাণ",
    "flagStatus.OPEN": "খোলা", "flagStatus.RESOLVED": "সমাধান হয়েছে", "flagStatus.DISMISSED": "বাতিল হয়েছে",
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
    "nav.claims": "Fact checks", "nav.sources": "Sources", "nav.submitClaim": "Submit a claim", "nav.verifier": "Verifier desk",
    "claims.pageTitle": "Fact checks — Jonoshor", "claims.eyebrow": "Verification and evidence", "claims.title": "Public claims",
    "claims.intro": "Browse claims with their verification status, evidence, and sources. An unverified claim is not an established fact.",
    "claims.keyword": "Search claim text", "claims.status": "Verification status", "claims.allStatuses": "All statuses",
    "claims.search": "Search claims", "claims.empty": "No public claims matched this search.",
    "claims.pagination": "Claim pages", "claims.previous": "Previous page", "claims.next": "Next page",
    "claims.count": "{n} claims", "claims.details": "View claim and evidence", "claims.issue": "Related issue #{id}",
    "claimStatus.UNVERIFIED": "Unverified", "claimStatus.UNDER_REVIEW": "Under review",
    "claimStatus.VERIFIED_TRUE": "Verified true", "claimStatus.FALSE": "Verified false", "claimStatus.MISLEADING": "Misleading",
    "verificationLevel.COMMUNITY": "Community level", "verificationLevel.EXPERT": "Expert level", "verificationLevel.OFFICIAL": "Official level",
    "sourceType.NEWS": "News", "sourceType.GOVERNMENT": "Government", "sourceType.ORGANIZATION": "Organization", "sourceType.PERSON": "Person", "sourceType.OTHER": "Other",
    "claimDetails.pageTitle": "Claim details — Jonoshor", "claimDetails.back": "← All claims", "claimDetails.submitted": "Submitted by: {name}",
    "claimDetails.created": "Submitted: {date}", "claimDetails.original": "Original link", "claimDetails.issue": "View related issue",
    "claimDetails.allegationNote": "This page records a claim, its evidence, and its verification history. Until verified, treat it as an allegation.",
    "claimDetails.evidence": "Public evidence", "claimDetails.sources": "Sources and reliability", "claimDetails.history": "Correction and verification history",
    "claimDetails.approved": "Approved", "claimDetails.pending": "Awaiting approval", "claimDetails.archive": "Archived copy",
    "claimDetails.reliability": "Reliability: {n}/100", "claimDetails.noEvidence": "There is no approved evidence yet.",
    "claimDetails.noSources": "No sources have been linked.", "claimDetails.noHistory": "There is no verification decision yet.",
    "claimDetails.verifier": "Verifier: {name}", "claimDetails.supersedes": "Correction to record #{id}",
    "claimDetails.reopenExplanation": "The prior verdict was retained while the claim was re-opened for a new review.",
    "claimDetails.flag": "Flag this claim", "claimDetails.flagPrompt": "Enter a reason for flagging", "claimDetails.flagged": "The flag was sent for administrator review.",
    "submitClaim.pageTitle": "Submit a claim — Jonoshor", "submitClaim.eyebrow": "Submit for verification", "submitClaim.title": "Submit a claim",
    "submitClaim.intro": "The claim will be submitted as unverified. Do not present it as established fact.",
    "submitClaim.text": "Claim to verify", "submitClaim.textHelp": "Enter 20 to 2,000 characters.",
    "submitClaim.originalUrl": "Original claim link (optional)", "submitClaim.issueId": "Related issue ID (optional)",
    "submitClaim.submit": "Submit for verification", "submitClaim.success": "The claim was submitted. It remains unverified until reviewed.",
    "sources.pageTitle": "Sources — Jonoshor", "sources.eyebrow": "Source directory", "sources.title": "Sources",
    "sources.intro": "Browse sources used in claim verification and their current reliability scores.",
    "sources.name": "Source name", "sources.url": "Source link", "sources.type": "Source type", "sources.score": "Reliability score: {n}/100",
    "sources.empty": "There are no sources yet.", "sources.addTitle": "Add a source", "sources.add": "Add source", "sources.added": "The source was added.",
    "verifier.pageTitle": "Verifier desk — Jonoshor", "verifier.eyebrow": "Verifier work queue", "verifier.title": "Review claims",
    "verifier.open": "Open queue", "verifier.mine": "Assigned to me", "verifier.empty": "There are no claims in this list.",
    "verifier.take": "Take for review", "verifier.reopen": "Re-open for correction", "verifier.release": "Release to queue",
    "verifier.assigned": "Assigned to: {name}", "verifier.reviewTitle": "Verification form", "verifier.verdict": "Verdict",
    "verifier.explanation": "Explanation", "verifier.explanationHelp": "Explain the evidence and reasoning in at least 50 characters.",
    "verifier.level": "Verification level", "verifier.sources": "Linked sources", "verifier.sourceHelp": "At least one approved evidence item or source is required.",
    "verifier.issueVerdict": "Publish verdict", "verifier.saved": "The verification decision was saved.",
    "verifier.evidenceTitle": "Evidence management", "verifier.evidenceDescription": "Evidence description", "verifier.file": "Image or PDF file",
    "verifier.uploadFile": "Upload file", "verifier.link": "Evidence link", "verifier.archiveUrl": "Archive link (optional)",
    "verifier.addLink": "Add link", "verifier.approve": "Approve evidence", "verifier.delete": "Delete evidence",
    "verifier.evidenceAdded": "Evidence was added. Evidence submitted by a citizen awaits approval.",
    "verifier.released": "The claim was returned to the queue.", "verifier.reopened": "The claim was re-opened for correction.",
    "issue.relatedClaims": "Related claims", "issue.noClaims": "No claims are linked to this issue.", "issue.flag": "Flag this issue",
    "flag.promptIssue": "Enter a reason for flagging this issue", "flag.submit": "Submit flag",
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
    "admin.statusStats": "Counts by status", "admin.typeStats": "Counts by type", "admin.claimStatusStats": "Claim verification statuses",
    "admin.flags": "Flags and moderation", "admin.emptyFlags": "No flags have been submitted.", "admin.openFlagged": "Open flagged item",
    "admin.resolveFlag": "Mark resolved", "admin.dismissFlag": "Dismiss flag", "admin.resolutionNote": "Enter a moderation note",
    "admin.flagReporter": "Submitted by: {name}", "flagTarget.CLAIM": "Claim", "flagTarget.ISSUE": "Issue", "flagTarget.EVIDENCE": "Evidence",
    "flagStatus.OPEN": "Open", "flagStatus.RESOLVED": "Resolved", "flagStatus.DISMISSED": "Dismissed",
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
