import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

const dictionary = {
    EN: {
        nav: {
            home: "Home",
            transparency: "Transparency Wall",
            services: "Services",
            howItWorks: "How It Works",
            analytics: "Analytics",
            about: "About",
            track: "Track",
            report: "Report Issue",
            dashboard: "Dashboard",
            profile: "Profile",
            logout: "Logout",
            login: "Login",
            tagline: "Transparency • Accountability • Trust"
        },
        home: {
            heroTitle: "OpenGov Accountability Platform",
            heroSubtitle: "Ensuring transparency and accountability in public services through citizen participation.",
            getStarted: "Get Started",
            trackIssue: "Track Issue",
            visionTitle: "Transparency at your fingertips.",
            visionDesc: "OpenGov empowers every citizen to hold local authorities accountable. Report issues, track their resolution in real-time, and rate the performance of public officers.",
            learnVision: "Learn Our Vision",
            realTime: "Real-time",
            citizenLed: "Citizen-led",
            verifiedRes: "Verified Resolutions",
            ourProcess: "Our Process",
            step1: "Report",
            step1Desc: "Submit your issue with photos and GPS data",
            step2: "Verify",
            step2Desc: "The community and a2i standards validate it",
            step3: "Resolve",
            step3Desc: "Track live till the officer fixes it",
            viewProcess: "View Full Process",
            govInPocket: "Gov at your pocket.",
            mobileDesc: "Download our app to report issues directly from the scene, get citizen rewards, and access offline services."
        },
        transparency: {
            title: "Transparency Wall",
            subtitle: "Real-time feed of government actions and verified resolutions. No secrets, just results.",
            searchPlaceholder: "Search by area or department...",
            viewProof: "View Proof",
            impact: "Strategic Impact",
            verified: "Verified Resolution"
        },
        services: {
            title: "Public Services",
            subtitle: "Access government services online with full transparency. Track your application status in real-time.",
            reportIssue: "Report Issue"
        },
        analytics: {
            title: "Platform Analytics",
            subtitle: "Real-time performance metrics of all government departments.",
            resolutionRate: "Overall Resolution Rate",
            responseTime: "Avg. Response Time",
            citizenVoices: "Citizen Voices Heard",
            trustIndex: "Trust Index Growth",
            deptPerformance: "Department Performance",
            download: "Download Report"
        },
        howItWorks: {
            title: "Simple & Transparent",
            subtitle: "Four steps to a more accountable governance.",
            step1Title: "Submit Report",
            step1Desc: "Fill out the issue form with location, category, and evidence (photos).",
            step2Title: "Auto Assignment",
            step2Desc: "The system routes the report to the nearest and most relevant officer.",
            step3Title: "Track Progress",
            step3Desc: "Watch the live timeline and countdown as officers work on your issue.",
            step4Title: "Rate Resolution",
            step4Desc: "Once resolved, rate the service to impact officer performance ratings.",
            readyTitle: "Ready to make a change?",
            readyDesc: "Join thousands of citizens building a smarter Bangladesh.",
            learnBenefits: "Learn Benefits"
        },
        footer: {
            tagline: "Redefining governance through transparency, accountability, and citizen-led innovation for a Smart Bangladesh.",
            platform: "Platform",
            support: "Support",
            legal: "Legal",
            privacy: "Privacy Policy",
            terms: "Terms of Service",
            help: "Help Center",
            contact: "Contact Us",
            rights: "All rights reserved.",
            location: "Office Location"
        },
        login: {
            title: "Welcome Back",
            subtitle: "Secure access for citizens and officials.",
            citizen: "Citizen",
            officer: "Officer",
            admin: "Admin",
            email: "Email Address",
            password: "Password",
            submit: "Login as",
            noAccount: "Don't have an account?",
            register: "Register Here"
        },
        register: {
            title: "Create Account",
            subtitle: "Join 5M+ citizens ensuring accountability.",
            fullName: "Full Name",
            nid: "National ID (NID)",
            submit: "Register Account",
            alreadyAccount: "Already have an account?",
            login: "Login Here",
            success: "Account created successfully! Please login.",
            errorPassword: "Password must be at least 6 characters."
        },
        stats: {
            resolved: "Issues Resolved",
            pending: "Pending Requests",
            depts: "Active Departments",
            satisfaction: "Satisfaction Rate"
        },
        dashboard: {
            citizen: "Citizen Dashboard",
            officer: "Officer Dashboard",
            admin: "Admin Dashboard",
            hello: "Hello",
            trackContribution: "Track your contributions to a better society.",
            myProfile: "My Profile",
            newReport: "New Report",
            totalReports: "Total Reports",
            resolvedIssues: "Resolved Issues",
            inProgress: "In Progress",
            impactScore: "Impact Score",
            recentActivity: "Recent Activity",
            rateService: "Rate Service",
            joinProject: "Join Project",
            volunteering: "Community Volunteering",
            pendingTasks: "Pending Tasks",
            dueToday: "Due Today",
            totalResolved: "Total Resolved",
            assignedTasks: "Assigned Tasks",
            inspect: "Inspect",
            update: "Update",
            performance: "Performance Analytics",
            resSpeed: "Resolution Speed",
            citizenRating: "Citizen Rating",
            highPriority: "High Priority",
            slaMet: "SLA Met",
            dept: "Department",
            adminTools: "Administrative Tools",
            systemStatus: "System Status",
            totalUsers: "Total Users",
            activeReports: "Active Reports",
            avgResolution: "Avg. Resolution Time",
            manageUsers: "Manage Users",
            globalSettings: "Global Settings",
            logs: "Activity Logs",
            exportData: "Export Data",
            totalOfficers: "Total Officers",
            activeServices: "Active Services",
            escalatedDisputes: "Escalated Disputes",
            serviceManagement: "Service Management",
            officerVerification: "Officer Verification",
            flaggedReports: "Flagged Reports",
            addService: "Add Service",
            confirmAddition: "Confirm Addition"
        },
        profile: {
            loginRequired: "Please login to view profile.",
            success: "Profile updated successfully!",
            address: "Address",
            phone: "Phone Number"
        },
        report: {
            title: "Report an Issue",
            subtitle: "Your voice matters. Submit a complaint about public services, infrastructure, or corruption. We ensure your report reaches the right authority.",
            issueTitle: "Issue Title *",
            titlePlaceholder: "e.g. Broken Road at Mirpur",
            dept: "Department *",
            selectDept: "Select Department",
            desc: "Description *",
            descPlaceholder: "Details about the incident...",
            location: "Location (City/Area)",
            locPlaceholder: "e.g. Dhaka, Gulshan-2",
            evidence: "Evidence (Image/PDF)",
            uploadText: "Click to upload or drag & drop",
            maxSize: "Max 5MB (JPG, PNG, PDF)",
            anon: "Submit Anonymously",
            anonDesc: "Your identity will be hidden from public view.",
            submitButton: "Submit Report",
            error: "Please fill in all required fields.",
            success: "Report Submitted Successfully!"
        },
        track: {
            title: "Track Your Issue",
            subtitle: "Enter your 8-digit Track ID to see real-time progress.",
            placeholder: "e.g. OG-82910",
            button: "Track",
            trackId: "TRACK ID",
            deadline: "Resolution Deadline",
            remaining: "48 Hours Remaining",
            timeline: "Status Timeline",
            resolvedRejected: "Resolved / Rejected",
            awaiting: "Awaiting final verification from the assigned department.",
            officerNotes: "Public Officer Notes",
            incidentSummary: "Incident Summary",
            priority: "Priority",
            urgent: "Urgent"
        },
        aboutPage: {
            mission: "Project Mission",
            lead: "Bridging the gap between citizens and governance through radical transparency and real-time accountability.",
            visionTitle: "Vision 2041",
            visionDesc: "Directly aligned with the Smart Bangladesh Vision 2041, we aim to create a paperless, transparent, and citizen-centric administrative framework.",
            a2i: "a2i Programme",
            a2iDesc: "Leveraging digital public goods standards developed by the Access to Information (a2i) programme.",
            rti: "RTI Act Compliance",
            rtiDesc: "Fully compliant with the Right to Information Act, ensuring every public record is accessible.",
            sdg: "Sustainable Impact",
            sdgDesc: "Targeting SDG 16 (Peace, Justice, and Strong Institutions) by reducing institutional corruption.",
            impact: "Expected Impact",
            delayRed: "Reduction in Bureaucratic Delays",
            auditability: "Auditability of Public Issues",
            reach: "Citizens Reached Annually",
            pitch: "Contest Pitch Summary",
            pitchText: "OpenGov is not just a complaint portal; it is an accountability engine. By making the officer's resolution time public and the citizen's voice uneditable, we create a competitive environment for excellence in public service. Our platform ensures that no file dies in a desk drawer—every report has a deadline, a face, and a public resolution.",
            download: "Download Whitepaper"
        },
        common: {
            loading: "Loading...",
            save: "Save",
            cancel: "Cancel",
            edit: "Edit",
            delete: "Delete",
            viewAll: "View All",
            submit: "Submit",
            filter: "Filter"
        },
        location: "Calculating location..."
    },
    BN: {
        nav: {
            home: "হোম",
            transparency: "স্বচ্ছতা দেওয়াল",
            services: "সেবাসমূহ",
            howItWorks: "কার্যপদ্ধতি",
            analytics: "বিশ্লেষণ",
            about: "আমাদের সম্পর্কে",
            track: "ট্র্যাক",
            report: "অভিযোগ করুন",
            dashboard: "ড্যাশবোর্ড",
            profile: "প্রোফাইল",
            logout: "লগআউট",
            login: "লগইন",
            tagline: "স্বচ্ছতা • জবাবদিহিতা • বিশ্বাস"
        },
        home: {
            heroTitle: "ওপেনগভ জবাবদিহিতা প্ল্যাটফর্ম",
            heroSubtitle: "নাগরিক অংশগ্রহণের মাধ্যমে সরকারি সেবায় স্বচ্ছতা ও জবাবদিহিতা নিশ্চিত করা।",
            getStarted: "শুরু করুন",
            trackIssue: "ট্র্যাক করুন",
            visionTitle: "আপনার নখদর্পণে স্বচ্ছতা।",
            visionDesc: "ওপেনগভ প্রতিটি নাগরিককে স্থানীয় কর্তৃপক্ষকে জবাবদিহি করার ক্ষমতা দেয়। সমস্যা রিপোর্ট করুন, রিয়েল-টাইমে তাদের সমাধান ট্র্যাক করুন এবং সরকারি কর্মকর্তাদের কর্মক্ষমতা রেট করুন।",
            learnVision: "আমাদের লক্ষ্য জানুন",
            realTime: "রিয়েল-টাইম",
            citizenLed: "নাগরিক পরিচালিত",
            verifiedRes: "যাচাইকৃত সমাধান",
            ourProcess: "আমাদের প্রক্রিয়া",
            step1: "রিপোর্ট",
            step1Desc: "ছবি এবং জিপিএস ডেটা সহ আপনার সমস্যা জমা দিন",
            step2: "যাচাই করুন",
            step2Desc: "সম্প্রদায় এবং এটুআই স্ট্যান্ডার্ড এটি যাচাই করে",
            step3: "সমাধান",
            step3Desc: "কর্মকর্তা এটি সমাধান না করা পর্যন্ত লাইভ ট্র্যাক করুন",
            viewProcess: "সম্পূর্ণ প্রক্রিয়া দেখুন",
            govInPocket: "সরকার আপনার পকেটে।",
            mobileDesc: "ঘটনাস্থল থেকে সরাসরি সমস্যা রিপোর্ট করতে, নাগরিক পুরস্কার পেতে এবং অফলাইন সেবাসমূহ অ্যাক্সেস করতে আমাদের অ্যাপ ডাউনলোড করুন।"
        },
        transparency: {
            title: "স্বচ্ছতা দেওয়াল",
            subtitle: "সরকারি কার্যক্রম এবং যাচাইকৃত সমাধানের রিয়েল-টাইম ফিড। কোন গোপনীয়তা নয়, শুধু ফলাফল।",
            searchPlaceholder: "এলাকা বা বিভাগ দ্বারা অনুসন্ধান করুন...",
            viewProof: "প্রমাণ দেখুন",
            impact: "কৌশলগত প্রভাব",
            verified: "যাচাইকৃত সমাধান"
        },
        services: {
            title: "সরকারি সেবাসমূহ",
            subtitle: "সম্পূর্ণ স্বচ্ছতার সাথে অনলাইনে সরকারি সেবা গ্রহণ করুন। রিয়েল-টাইমে আপনার আবেদনের অবস্থা ট্র্যাক করুন।",
            reportIssue: "অভিযোগ করুন"
        },
        analytics: {
            title: "প্ল্যাটফর্ম বিশ্লেষণ",
            subtitle: "সকল সরকারি বিভাগের রিয়েল-টাইম পারফরম্যান্স মেট্রিক্স।",
            resolutionRate: "সার্বিক সমাধান হার",
            responseTime: "গড় প্রতিক্রিয়া সময়",
            citizenVoices: "নাগরিক মতামত শোনা হয়েছে",
            trustIndex: "আস্থা সূচক বৃদ্ধি",
            deptPerformance: "বিভাগীয় পারফরম্যান্স",
            download: "রিপোর্ট ডাউনলোড করুন"
        },
        howItWorks: {
            title: "সহজ ও স্বচ্ছ",
            subtitle: "জবাবদিহিমূলক শাসনের জন্য চারটি পদক্ষেপ।",
            step1Title: "অভিযোগ জমা দিন",
            step1Desc: "অবস্থান, বিভাগ এবং প্রমাণ (ছবি) দিয়ে অভিযোগ ফর্মটি পূরণ করুন।",
            step2Title: "স্বয়ংক্রিয় বণ্টন",
            step2Desc: "সিস্টেমটি নিকটতম এবং সবচেয়ে প্রাসঙ্গিক কর্মকর্তার কাছে রিপোর্ট পাঠায়।",
            step3Title: "অগ্রগতি ট্র্যাক করুন",
            step3Desc: "কর্মকর্তারা আপনার সমস্যার সমাধান করার সাথে সাথে লাইভ টাইমলাইন এবং কাউন্টডাউন দেখুন।",
            step4Title: "সমাধান রেট করুন",
            step4Desc: "একবার সমাধান হলে, কর্মকর্তাদের পারফরম্যান্স রেটিং প্রভাবিত করতে পরিষেবাটি রেট করুন।",
            readyTitle: "পরিবর্তন আনতে আপনি কি প্রস্তুত?",
            readyDesc: "স্মার্ট বাংলাদেশ গড়তে হাজার হাজার নাগরিকের সাথে যোগ দিন।",
            learnBenefits: "সুবিধাসমূহ জানুন"
        },
        footer: {
            tagline: "স্বচ্ছতা, জবাবদিহিতা এবং নাগরিক নেতৃত্বাধীন উদ্ভাবনের মাধ্যমে স্মার্ট বাংলাদেশের শাসনব্যবম্মাকে নতুনভাবে সংজ্ঞায়িত করা হচ্ছে।",
            platform: "প্ল্যাটফর্ম",
            support: "সহায়তা",
            legal: "আইনি",
            privacy: "গোপনীয়তা নীতি",
            terms: "ব্যবহারের শর্তাবলী",
            help: "সহায়তা কেন্দ্র",
            contact: "যোগাযোগ করুন",
            rights: "সর্বস্বত্ব সংরক্ষিত।",
            location: "অফিসের অবস্থান"
        },
        login: {
            title: "স্বাগতম",
            subtitle: "নাগরিক এবং কর্মকর্তাদের জন্য নিরাপদ প্রবেশাধিকার।",
            citizen: "নাগরিক",
            officer: "কর্মকর্তা",
            admin: "এডমিন",
            email: "ইমেইল ঠিকানা",
            password: "পাসওয়ার্ড",
            submit: "লগইন করুন",
            noAccount: "অ্যাকাউন্ট নেই?",
            register: "এখানে নিবন্ধন করুন"
        },
        register: {
            title: "অ্যাকাউন্ট তৈরি করুন",
            subtitle: "জবাবদিহিতা নিশ্চিত করতে ৫ মিলিয়নেরও বেশি নাগরিকের সাথে যোগ দিন।",
            fullName: "পূর্ণ নাম",
            nid: "জাতীয় পরিচয়পত্র (এনআইডি)",
            submit: "অ্যাকাউন্ট তৈরি করুন",
            alreadyAccount: "আগে থেকেই অ্যাকাউন্ট আছে?",
            login: "এখানে লগইন করুন",
            success: "অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে! অনুগ্রহ করে লগইন করুন।",
            errorPassword: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"
        },
        stats: {
            resolved: "সমাধানকৃত সমস্যা",
            pending: "অপেক্ষমান অনুরোধ",
            depts: "সক্রিয় বিভাগ",
            satisfaction: "সন্তুষ্টির হার"
        },
        dashboard: {
            citizen: "নাগরিক ড্যাশবোর্ড",
            officer: "কর্মকর্তা ড্যাশবোর্ড",
            admin: "এডমিন ড্যাশবোর্ড",
            hello: "হ্যালো",
            trackContribution: "একটি উন্নত সমাজের জন্য আপনার অবদান ট্র্যাক করুন।",
            myProfile: "আমার প্রোফাইল",
            newReport: "নতুন রিপোর্ট",
            totalReports: "মোট রিপোর্ট",
            resolvedIssues: "সমাধানকৃত সমস্যা",
            inProgress: "চলমান",
            impactScore: "প্রভাব স্কোর",
            recentActivity: "সাম্প্রতিক কার্যক্রম",
            rateService: "রেট দিন",
            joinProject: "প্রকল্পে যোগ দিন",
            volunteering: "কমিউনিটি ভলান্টিয়ারিং",
            pendingTasks: "অপেক্ষমান কাজ",
            dueToday: "আজকের কাজ",
            totalResolved: "মোট সমাধানকৃত",
            assignedTasks: "বরাদ্কৃত কাজ",
            inspect: "তদন্ত করুন",
            update: "আপডেট",
            performance: "পারফরম্যান্স বিশ্লেষণ",
            resSpeed: "সমাধানের গতি",
            citizenRating: "নাগরিক রেটিং",
            highPriority: "উচ্চ অগ্রাধিকার",
            slaMet: "এসএলএ পূরণ",
            dept: "বিভাগ",
            adminTools: "প্রশাসনিক সরঞ্জাম",
            systemStatus: "সিস্টেমের অবস্থা",
            totalUsers: "মোট ব্যবহারকারী",
            activeReports: "সক্রিয় রিপোর্ট",
            avgResolution: "গড় সমাধানের সময়",
            manageUsers: "ব্যবহারকারী পরিচালনা",
            globalSettings: "গ্লোবাল সেটিংস",
            logs: "কার্যকলাপ লগ",
            exportData: "ডেটা এক্সপোর্ট",
            totalOfficers: "মোট কর্মকর্তা",
            activeServices: "সক্রিয় সেবাসমূহ",
            escalatedDisputes: "বর্ধিত বিবাদ",
            serviceManagement: "সেবা পরিচালনা",
            officerVerification: "কর্মকর্তা যাচাইকরণ",
            flaggedReports: "চিহ্নিত রিপোর্ট",
            addService: "সেবা যোগ করুন",
            confirmAddition: "নিশ্চিত করুন"
        },
        profile: {
            loginRequired: "প্রোফাইল দেখতে লগইন করুন।",
            success: "প্রোফাইল সফলভাবে আপডেট করা হয়েছে!",
            address: "ঠিকানা",
            phone: "ফোন নম্বর"
        },
        report: {
            title: "একটি অভিযোগ জমা দিন",
            subtitle: "আপনার মতামত গুরুত্বপূর্ণ। সরকারি সেবা, অবকাঠামো বা দুর্নীতি সম্পর্কে অভিযোগ জমা দিন। আমরা নিশ্চিত করি যে আপনার রিপোর্ট সঠিক কর্তৃপক্ষের কাছে পৌঁছায়।",
            issueTitle: "অভিযোগের শিরোনাম *",
            titlePlaceholder: "উদাঃ মিরপুরে ভাঙা রাস্তা",
            dept: "বিভাগ *",
            selectDept: "বিভাগ নির্বাচন করুন",
            desc: "বিস্তারিত বিবরণ *",
            descPlaceholder: "ঘটনা সম্পর্কে বিস্তারিত...",
            location: "অবস্থান (শহর/এলাকা)",
            locPlaceholder: "উদাঃ ঢাকা, গুলশান-২",
            evidence: "প্রমাণ (ছবি/পিডিএফ)",
            uploadText: "আপলোড করতে ক্লিক করুন বা ড্র্যাগ করে আনুন",
            maxSize: "সর্বোচ্চ ৫ মেগাবাইট (জেপিজি, পিএনজি, পিডিএফ)",
            anon: "বেনামে জমা দিন",
            anonDesc: "আপনার পরিচয় জনসাধারণের কাছ থেকে গোপন রাখা হবে।",
            submitButton: "অভিযোগ জমা দিন",
            error: "অনুগ্রহ করে সব প্রয়োজনীয় ঘর পূরণ করুন।",
            success: "অভিযোগ সফলভাবে জমা হয়েছে!"
        },
        track: {
            title: "আপনার অভিযোগ ট্র্যাক করুন",
            subtitle: "রিয়েল-টাইম অগ্রগতি দেখতে আপনার ৮-সংখ্যার ট্র্যাক আইডি লিখুন।",
            placeholder: "উদাঃ OG-৮২৯১০",
            button: "ট্র্যাক",
            trackId: "ট্র্যাক আইডি",
            deadline: "সমাধানের সময়সীমা",
            remaining: "৪৮ ঘণ্টা বাকি",
            timeline: "অবস্থার টাইমলাইন",
            resolvedRejected: "সমাধানকৃত / প্রত্যাখ্যাত",
            awaiting: "অর্পিত বিভাগ থেকে চূড়ান্ত যাচাইকরণের জন্য অপেক্ষা করা হচ্ছে।",
            officerNotes: "সরকারি কর্মকর্তার মন্তব্য",
            incidentSummary: "ঘটনার সারাংশ",
            priority: "অগ্রাধিকার",
            urgent: "জরুরি"
        },
        aboutPage: {
            mission: "প্রকল্পের লক্ষ্য",
            lead: "বৈপ্লবিক স্বচ্ছতা এবং রিয়েল-টাইম জবাবদিহিতার মাধ্যমে নাগরিক ও শাসনের মধ্যে দূরত্ব দূর করা।",
            visionTitle: "রূপকল্প ২০৪১",
            visionDesc: "স্মার্ট বাংলাদেশ রূপকল্প ২০৪১-এর সাথে সরাসরি সামঞ্জস্য রেখে, আমরা একটি কাগজবিহীন, স্বচ্ছ এবং নাগরিক-কেন্দ্রিক প্রশাসনিক কাঠামো তৈরির লক্ষ্য রাখি।",
            a2i: "এটুআই প্রোগ্রাম",
            a2iDesc: "এক্সেস টু ইনফরমেশন (এটুআই) প্রোগ্রাম দ্বারা তৈরি ডিজিটাল পাবলিক গুডস স্ট্যান্ডার্ড ব্যবহার করা হচ্ছে।",
            rti: "আরটিআই অ্যাক্ট পালন",
            rtiDesc: "তথ্য অধিকার আইনের সাথে সম্পূর্ণ সামঞ্জস্যপূর্ণ, প্রতিটি পাবলিক রেকর্ড অ্যাক্সেসযোগ্য হওয়া নিশ্চিত করে।",
            sdg: "স্থায়ী প্রভাব",
            sdgDesc: "প্রাতিষ্ঠানিক দুর্নীতি হ্রাসের মাধ্যমে এসডিজি ১৬ (শান্তি, ন্যায়বিচার এবং শক্তিশালী প্রতিষ্ঠান) লক্ষ্য করা হচ্ছে।",
            impact: "প্রত্যাশিত প্রভাব",
            delayRed: "আমলাতান্ত্রিক বিলম্ব হ্রাস",
            auditability: "জনসাধারণের সমস্যার অডিটযোগ্যতা",
            reach: "বার্ষিক ৫ মিলিয়নেরও বেশি নাগরিকের কাছে পৌঁছানো",
            pitch: "প্রতিযোগিতার পিচ সারসংক্ষেপ",
            pitchText: "ওপেনগভ কেবল একটি অভিযোগ পোর্টাল নয়; এটি একটি জবাবদিহিতার ইঞ্জিন। কর্মকর্তার সমাধানের সময় প্রকাশ্য করে এবং নাগরিকের কণ্ঠস্বর অপরিবর্তনীয় করে, আমরা সরকারি সেবায় শ্রেষ্ঠত্বের জন্য একটি প্রতিযোগিতামূলক পরিবেশ তৈরি করি। আমাদের প্ল্যাটফর্ম নিশ্চিত করে যে কোনও ফাইল ড্রয়ারে পড়ে থাকবে না—প্রতিটি রিপোর্টের একটি সময়সীমা, একজন দায়িত্বশীল ব্যক্তি এবং একটি প্রকাশ্য সমাধান থাকবে।",
            download: "হোয়াইটপেপার ডাউনলোড করুন"
        },
        common: {
            loading: "লোড হচ্ছে...",
            save: "সংরক্ষণ করুন",
            cancel: "বাতিল করুন",
            edit: "সম্পাদনা",
            delete: "মুছে ফেলুন",
            viewAll: "সব দেখুন",
            submit: "জমা দিন",
            filter: "ফিল্টার"
        },
        location: "অবস্থান গণনা করা হচ্ছে..."
    }
};

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(localStorage.getItem('lang') || 'EN');

    useEffect(() => {
        localStorage.setItem('lang', lang);
    }, [lang]);

    const t = (key) => {
        const keys = key.split('.');
        let result = dictionary[lang];
        for (const k of keys) {
            result = result ? result[k] : null;
        }
        return result || key;
    };

    const toggleLanguage = () => {
        setLang(prev => (prev === 'EN' ? 'BN' : 'EN'));
    };

    return (
        <LanguageContext.Provider value={{ lang, t, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
