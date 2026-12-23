package com.example.Jonossor.config;

import com.example.Jonossor.model.CorruptionIssue;
import com.example.Jonossor.model.CrimeIssue;
import com.example.Jonossor.model.FakeNewsIssue;
import com.example.Jonossor.model.Issue;
import com.example.Jonossor.model.PublicServiceIssue;
import com.example.Jonossor.model.TimelineEntry;
import com.example.Jonossor.model.User;
import com.example.Jonossor.model.enums.IssueStatus;
import com.example.Jonossor.model.enums.Role;
import com.example.Jonossor.repository.IssueRepository;
import com.example.Jonossor.repository.TimelineEntryRepository;
import com.example.Jonossor.repository.UserRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataSeeder implements CommandLineRunner {
    private final UserRepository userRepository;
    private final IssueRepository issueRepository;
    private final TimelineEntryRepository timelineEntryRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, IssueRepository issueRepository,
                      TimelineEntryRepository timelineEntryRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.issueRepository = issueRepository;
        this.timelineEntryRepository = timelineEntryRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() > 0 || issueRepository.count() > 0 || timelineEntryRepository.count() > 0) return;

        User admin = userRepository.save(new User("নমুনা প্রশাসক", "admin@jonoshor.com",
                passwordEncoder.encode("Admin@12345"), Role.ADMIN));
        User verifier = userRepository.save(new User("নমুনা পর্যালোচক", "verifier@jonoshor.com",
                passwordEncoder.encode("Verifier@12345"), Role.VERIFIER));
        User citizen = userRepository.save(new User("নমুনা নাগরিক", "citizen@jonoshor.com",
                passwordEncoder.encode("Citizen@12345"), Role.CITIZEN));

        seedCorruption(citizen, verifier);
        seedCrime(citizen, verifier);
        seedFakeNews(citizen, verifier);
        seedPublicServices(citizen, verifier);
    }

    private void seedCorruption(User citizen, User verifier) {
        CorruptionIssue one = new CorruptionIssue();
        one.setEstimatedAmountBdt(new BigDecimal("1350000"));
        one.setAccusedOrganization("কাল্পনিক জোনাকি উন্নয়ন পরিষদ");
        seedIssue(one, "কাল্পনিক সেতু প্রকল্পের ব্যয় নিয়ে প্রশ্ন", "একটি সম্পূর্ণ কাল্পনিক সেতু প্রকল্পে প্রকাশিত ব্যয়ের সঙ্গে কাজের পরিমাণের অমিলের অভিযোগ উঠেছে। এখানে কোনো বাস্তব ব্যক্তি বা প্রতিষ্ঠানের কথা বলা হয়নি।", "ঢাকা", IssueStatus.PENDING_APPROVAL, citizen, verifier, 3);

        CorruptionIssue two = new CorruptionIssue();
        two.setEstimatedAmountBdt(new BigDecimal("24000000"));
        two.setAccusedOrganization("কাল্পনিক মেঘবাড়ি সরবরাহ সমিতি");
        seedIssue(two, "কাল্পনিক সরঞ্জাম ক্রয়ে অতিরিক্ত ব্যয়ের অভিযোগ", "একটি কাল্পনিক স্থানীয় ক্রয় প্রক্রিয়ায় একই ধরনের সরঞ্জামের দামের মধ্যে বড় পার্থক্য দেখা গেছে। নথিগুলো পর্যালোচনার অপেক্ষায় রয়েছে।", "রাজশাহী", IssueStatus.UNDER_INVESTIGATION, citizen, verifier, 2);

        CorruptionIssue three = new CorruptionIssue();
        three.setEstimatedAmountBdt(new BigDecimal("500000"));
        three.setAccusedOrganization("কাল্পনিক রূপালি বাজার সমবায়");
        seedIssue(three, "কাল্পনিক বাজার সংস্কার তহবিলের হিসাব", "কাল্পনিক বাজার সংস্কার প্রকল্পের খরচ ও কাজের তালিকা নিয়ে প্রশ্নটি পর্যালোচনা শেষে সমাধান করা হয়েছে।", "খুলনা", IssueStatus.RESOLVED, citizen, verifier, 4);
    }

    private void seedCrime(User citizen, User verifier) {
        CrimeIssue one = new CrimeIssue();
        one.setCrimeType("কাল্পনিক সম্পত্তি ক্ষতির ঘটনা");
        one.setPoliceCaseNumber("FICTIONAL-CASE-001");
        seedIssue(one, "কাল্পনিক পাঠাগারে ক্ষয়ক্ষতির ঘটনা", "একটি কাল্পনিক পাঠাগারে রাতে কিছু আসবাব নষ্ট হওয়ার খবর পাওয়া গেছে। এই ডেমো রেকর্ডে কোনো বাস্তব ব্যক্তি বা প্রতিষ্ঠানের উল্লেখ নেই।", "চট্টগ্রাম", IssueStatus.REPORTED, citizen, verifier, 3);

        CrimeIssue two = new CrimeIssue();
        two.setCrimeType("কাল্পনিক সহিংসতার অভিযোগ");
        two.setPoliceCaseNumber("FICTIONAL-CASE-002");
        seedIssue(two, "কাল্পনিক মেলার নিরাপত্তা ঘটনা", "একটি কাল্পনিক মেলায় নিরাপত্তা নিয়ে অভিযোগ জমা পড়েছে। ঘটনাটি যাচাই বা তদন্তের দাবি এই ডেমো রেকর্ডে করা হচ্ছে না।", "সিলেট", IssueStatus.IN_COURT, citizen, verifier, 2);

        CrimeIssue three = new CrimeIssue();
        three.setCrimeType("কাল্পনিক চুরির অভিযোগ");
        three.setPoliceCaseNumber("FICTIONAL-CASE-003");
        seedIssue(three, "কাল্পনিক ক্রীড়া ক্লাবের সরঞ্জাম হারানো", "একটি কাল্পনিক ক্রীড়া ক্লাব থেকে কিছু সরঞ্জাম হারানোর কথা জানানো হয়েছে। রেকর্ডটি কেবল সফটওয়্যার প্রদর্শনের জন্য তৈরি।", "বরিশাল", IssueStatus.STALLED, citizen, verifier, 3);
    }

    private void seedFakeNews(User citizen, User verifier) {
        FakeNewsIssue one = new FakeNewsIssue();
        one.setClaimText("কাল্পনিক উপকূলীয় এলাকায় অস্বাভাবিক আবহাওয়ার ঘোষণা এসেছে—এমন একটি যাচাইবিহীন দাবি।");
        one.setSpreadPlatform("কাল্পনিক সামাজিক মাধ্যম");
        seedIssue(one, "কাল্পনিক আবহাওয়া ঘোষণার দাবি", "সামাজিক মাধ্যমে ছড়ানো একটি কাল্পনিক আবহাওয়া ঘোষণার দাবির উৎস ও প্রেক্ষাপট নিয়ে প্রশ্ন উঠেছে। এটি বাস্তব কোনো সতর্কতা নয়।", "কক্সবাজার", IssueStatus.REPORTED, citizen, verifier, 2);

        FakeNewsIssue two = new FakeNewsIssue();
        two.setClaimText("কাল্পনিক একটি নতুন নিয়মে সব বাজার বন্ধ হবে—এমন গুজব।");
        two.setSpreadPlatform("কাল্পনিক বার্তা নেটওয়ার্ক");
        seedIssue(two, "কাল্পনিক বাজার বন্ধের গুজব", "একটি কাল্পনিক বার্তা নেটওয়ার্কে বাজার বন্ধের কথা বলা হয়েছে। এই নমুনা দাবিটি বাস্তব কোনো সরকারি সিদ্ধান্তের সঙ্গে সম্পর্কিত নয়।", "ময়মনসিংহ", IssueStatus.PENDING_APPROVAL, citizen, verifier, 3);

        FakeNewsIssue three = new FakeNewsIssue();
        three.setClaimText("কাল্পনিক পাহাড়ি সড়ক নিয়ে পুরোনো ছবিকে নতুন ঘটনার ছবি বলা হয়েছিল।");
        three.setSpreadPlatform("কাল্পনিক জাতীয় ফোরাম");
        seedIssue(three, "পুরোনো ছবির কাল্পনিক ভুল পরিচয়", "একটি কাল্পনিক অনলাইন পোস্টে পুরোনো ছবিকে নতুন ঘটনার বলে পরিচয় দেওয়া হয়েছিল। পোস্টটি সংশোধনের পর নমুনা বিষয়টি সমাধান হয়েছে।", "রাঙামাটি", IssueStatus.RESOLVED, citizen, verifier, 5);
    }

    private void seedPublicServices(User citizen, User verifier) {
        PublicServiceIssue one = new PublicServiceIssue();
        one.setAffectedAuthority("কাল্পনিক নাগরিক সেবা কেন্দ্র");
        one.setAffectedPeopleCount(1800);
        seedIssue(one, "কাল্পনিক সেবা কেন্দ্রে দীর্ঘ অপেক্ষা", "একটি কাল্পনিক নাগরিক সেবা কেন্দ্রে আবেদনকারীদের দীর্ঘ অপেক্ষা করতে হচ্ছে বলে জানানো হয়েছে। সমস্যা সমাধানের অগ্রগতি পর্যবেক্ষণে রাখা হয়েছে।", "গাজীপুর", IssueStatus.UNDER_INVESTIGATION, citizen, verifier, 4);

        PublicServiceIssue two = new PublicServiceIssue();
        two.setAffectedAuthority("কাল্পনিক নদীপারের স্বাস্থ্যকক্ষ");
        two.setAffectedPeopleCount(240);
        seedIssue(two, "কাল্পনিক স্বাস্থ্যকক্ষে সময়সূচি অনিয়ম", "একটি কাল্পনিক স্বাস্থ্যকক্ষে ঘোষিত সময়সূচি অনুসরণ না হওয়ার অভিযোগ এসেছে। সংশ্লিষ্ট ডেমো রেকর্ডে বাস্তব কোনো কর্তৃপক্ষ নেই।", "নোয়াখালী", IssueStatus.STALLED, citizen, verifier, 2);

        PublicServiceIssue three = new PublicServiceIssue();
        three.setAffectedAuthority("কাল্পনিক সবুজপাড়া পাঠসেবা কেন্দ্র");
        three.setAffectedPeopleCount(640);
        seedIssue(three, "কাল্পনিক পাঠসেবা কেন্দ্রে বই ফেরত", "একটি কাল্পনিক পাঠসেবা কেন্দ্রে ধার দেওয়া বই ফেরত দেওয়ার ব্যবস্থায় বিলম্ব হয়েছিল। ডেমো কেসে সেই সমস্যা সমাধান হয়েছে।", "দিনাজপুর", IssueStatus.REJECTED, citizen, verifier, 3);
        three.setRejectionReason("নমুনা জমাটিতে যাচাইযোগ্য প্রকাশ্য তথ্যের উল্লেখ ছিল না।");
        issueRepository.save(three);
    }

    private void seedIssue(Issue issue, String title, String description, String district, IssueStatus status,
                           User citizen, User verifier, int timelineCount) {
        issue.setTitle(title);
        issue.setDescription(description);
        issue.setDistrict(district);
        issue.setStatus(status);
        issue.setSourceLink("https://example.invalid/demo-source");
        issue.setSubmittedBy(citizen);
        issue.setCreatedAt(LocalDateTime.now().minusDays(timelineCount + 4L));
        for (int index = 0; index < timelineCount; index++) {
            TimelineEntry entry = new TimelineEntry();
            entry.setEntryDate(LocalDateTime.now().minusDays(timelineCount - index + 2L));
            entry.setTitle(index == 0 ? "ইস্যু রিপোর্ট করা হয়েছে" : "নমুনা অগ্রগতি নথিভুক্ত");
            entry.setDetails(index == 0
                    ? "এটি সম্পূর্ণ কাল্পনিক ডেমো ইস্যু; কোনো বাস্তব ব্যক্তি বা প্রতিষ্ঠানের বিষয়ে দাবি নয়।"
                    : "কাল্পনিক কেসটির অগ্রগতি দেখানোর জন্য এই নমুনা টাইমলাইন নথি যোগ করা হয়েছে।");
            entry.setSourceLink("https://example.invalid/demo-timeline");
            entry.setAddedBy(index == 0 ? citizen : verifier);
            entry.setSystemGenerated(index == 0);
            if (index == 0) entry.setSystemKey("ISSUE_REPORTED");
            issue.addTimelineEntry(entry);
        }
        issueRepository.save(issue);
    }
}
