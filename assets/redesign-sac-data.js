/* Agathos redesign concept: public data copied from agathos.be on 21/12/2026 for the Campaign and Support a Cause pages.
   Source: the site's public API (campaign 1, its goal summary and linked projects; projects/public ONGOING 24 + COMPLETED 33;
   organizations/public/list 28; cause counts; organisations per category and per country). Only fields the live cards show are kept. fundVariant follows the card rule on agathos.be (first project fund: goal > 0 goal-based, goal 0 goal-less, no fund not-required); trust lists the project trust marks.
   Images are in assets/img/redesign/sac/ and assets/img/redesign/campaign-banner-*.jpg. */
window.AGX = {
 "fetched": "2026-12-21",
 "source": "agathos.be public API",
 "causeLabels": {
  "ANIMAL": "Animal Welfare",
  "ARTS": "Creative Media & Arts",
  "CHILDREN": "Children & Youth",
  "COMMUNITY": "Community-building",
  "DIFFERENTLY_ABLED": "Differently-abled",
  "EDUCATION": "Education",
  "ELDERLY": "Elderly",
  "ENVIRONMENT": "Environment",
  "HOUSING": "Housing",
  "FOODSECURITY": "Food Security",
  "WOMEN": "Women",
  "MEDICAL": "Medical",
  "DISABILITY": "Disability",
  "MENTALHEALTH": "Mental Health",
  "POVERTY": "Poverty Alleviation",
  "SPORTS": "Sports",
  "TECHNOLOGY": "Technology",
  "WATER_SANITATION": "Water & Sanitation",
  "LEGACY": "Legacy",
  "MISSIONS_EVANGELISM": "Missions & Evangelism",
  "MARRIAGE_FAMILY": "Marriage & Family",
  "MARKETPLACE_INNOVATION": "Marketplace & Innovation",
  "DISCIPLESHIP": "Discipleship",
  "WORSHIP_PRAYER": "Worship & Prayer",
  "FAMILIES": "Families",
  "GENDER": "Gender Equality",
  "HEALTHCARE": "Healthcare",
  "HUMANITARIAN": "Humanitarian"
 },
 "campaign": {
  "id": 1,
  "status": "ONGOING",
  "title": "Hidden Causes. Visible Impact.",
  "subtitle": "Where faith finds the forgotten.\nA collective movement by a group of Christian Leaders who serve or support social & community charities to reflect God’s heart.",
  "eyebrow": "IMPACT GIVING FOR THE HIDDEN",
  "aboutTitle": "Where faith finds the forgotten",
  "aboutParas": [
   "A widow carries her grief where no one can see it.\nA young man stops believing the debt will ever end.\nA mother promises her daughter, one last time, that she will stay clean.\nAn old man nurses a wound his son left behind.\nA former offender sits at a family table, not sure he belongs.",
   "The feed rarely finds them. Their stories rarely go viral.\nThat is where we go. We gather what’s scattered, lift the work that is missed in busyness, and knock on the doors of hearts that no one alone can reach. And the hidden become visible. The person nobody was looking for, finally found."
  ],
  "faq": {
   "href": "https://docs.google.com/presentation/d/e/2PACX-1vQNCqpzw52rfarPHg3pLz7M2pKasfpbFEj9b1s5xd2SFNpyZD0Rzktbri5faeY7vw/pub?start=false&loop=false&delayms=3000",
   "text": "Frequently Asked Questions about the campaign"
  },
  "startDate": "2026-09-27",
  "showGoal": false,
  "spotlightId": 130753,
  "linkedIds": [
   130753,
   125703,
   110602
  ],
  "summary": {
   "funded": 6881,
   "goal": 0,
   "donors": 29,
   "causes": 3
  },
  "banner": {
   "desktop": "campaign-banner-desktop.jpg",
   "mobile": "campaign-banner-mobile.jpg"
  }
 },
 "totals": {
  "ONGOING": 24,
  "COMPLETED": 33,
  "ORGS": 28
 },
 "projects": [
  {
   "id": 94501,
   "title": "Inspiring & Equipping the Church to Care for Creation (OFW General Fund 2027-28)",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "ENVIRONMENT"
   ],
   "goal": 300000,
   "currency": "SGD",
   "raised": 0,
   "donors": 0,
   "daysToGo": 741,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 455,
   "userName": "ourfathersworld",
   "img": "sac/p-94501.jpg",
   "orgName": "Our Father's World",
   "orgLogo": "sac/o-455-l.jpg",
   "fundVariant": "goal-based",
   "trust": [
    "CHARITY_REGISTERED"
   ]
  },
  {
   "id": 130753,
   "title": "HCSA Community Services",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": "SGD",
   "raised": 1340,
   "donors": 6,
   "daysToGo": 314,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": true,
   "orgId": 853,
   "userName": "hcsa",
   "img": "sac/p-130753.jpg",
   "orgName": "HCSA Community Services",
   "orgLogo": "sac/o-853-l.jpg",
   "fundVariant": "goal-less",
   "trust": [
    "CHARITY_REGISTERED"
   ]
  },
  {
   "id": 116053,
   "title": "An Unprecedented Opportunity: The Asah'EL Bible Translation Program in Southeast Asia",
   "country": "United States",
   "city": "United States",
   "causes": [
    "DISCIPLESHIP"
   ],
   "goal": 272000,
   "currency": "SGD",
   "raised": 500,
   "donors": 1,
   "daysToGo": 375,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 103,
   "userName": "wholeword",
   "img": "sac/p-116053.jpg",
   "orgName": "Whole Word Institute",
   "orgLogo": "sac/o-103-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 125703,
   "title": "Run for Life 2026 - No Child Runs Alone!",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "CHILDREN"
   ],
   "goal": 0,
   "currency": "SGD",
   "raised": 1030,
   "donors": 4,
   "daysToGo": 314,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": true,
   "orgId": 702,
   "userName": "lifecommunity",
   "img": "sac/p-125703.jpg",
   "orgName": "Life Community Ltd",
   "orgLogo": "sac/o-702-l.jpg",
   "fundVariant": "goal-less",
   "trust": [
    "CHARITY_REGISTERED"
   ]
  },
  {
   "id": 110603,
   "title": "Cambodia, Svay Rieng: Reaching a province for Jesus",
   "country": "Cambodia",
   "city": "Svay Rieng",
   "causes": [
    "MISSIONS_EVANGELISM"
   ],
   "goal": 55000,
   "currency": "SGD",
   "raised": 1830,
   "donors": 4,
   "daysToGo": 10,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 203,
   "userName": "anneorah",
   "img": "sac/p-110603.jpg",
   "orgName": "FIRE AND RAIN INTERNATIONAL MINISTRIES ",
   "orgLogo": "sac/o-203-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 110602,
   "title": "Championing Hope Together",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "POVERTY"
   ],
   "goal": 0,
   "currency": "SGD",
   "raised": 4511,
   "donors": 19,
   "daysToGo": 314,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 652,
   "userName": "adullamlifecounselling",
   "img": "sac/p-110602.jpg",
   "orgName": "Adullam Life Counselling",
   "orgLogo": "sac/o-652-l.jpg",
   "fundVariant": "goal-less",
   "trust": [
    "CHARITY_REGISTERED"
   ]
  },
  {
   "id": 102475,
   "title": "Nepal Flash Flood Relief Program ",
   "country": "Nepal",
   "city": "Rasuwa District",
   "causes": [
    "HUMANITARIAN"
   ],
   "goal": 74000,
   "currency": "SGD",
   "raised": 17417,
   "donors": 65,
   "daysToGo": 262,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 574,
   "userName": "ncfn",
   "img": "sac/p-102475.jpg",
   "orgName": "National Churches Fellowship of Nepal ",
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 88211,
   "title": "2026/2027 Operating Expenses - Help us keep going!",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "CHILDREN"
   ],
   "goal": 250000,
   "currency": "SGD",
   "raised": 2438,
   "donors": 10,
   "daysToGo": 222,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 71,
   "userName": "thetreasureboxsg",
   "img": "sac/p-88211.jpg",
   "orgName": "The Treasure Box Singapore",
   "orgLogo": "sac/o-71-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 94504,
   "title": "Children’s Ministry Dedication Service and Carnival 2027: “I’m A Child of God Too!”",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "CHILDREN"
   ],
   "goal": 14350,
   "currency": "SGD",
   "raised": 40,
   "donors": 1,
   "daysToGo": 222,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 71,
   "userName": "thetreasureboxsg",
   "img": "sac/p-94504.jpg",
   "orgName": "The Treasure Box Singapore",
   "orgLogo": "sac/o-71-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 69302,
   "title": "[Children's Storybook] If God is good, why does He allow bad things to happen?",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "MARRIAGE_FAMILY"
   ],
   "goal": 16000,
   "currency": "SGD",
   "raised": 550,
   "donors": 3,
   "daysToGo": 222,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 71,
   "userName": "thetreasureboxsg",
   "img": "sac/p-69302.jpg",
   "orgName": "The Treasure Box Singapore",
   "orgLogo": "sac/o-71-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 94502,
   "title": "Children's Ministry Learning Management System and Professional Training Curriculum",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "CHILDREN"
   ],
   "goal": 48300,
   "currency": "SGD",
   "raised": 300,
   "donors": 3,
   "daysToGo": 222,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 71,
   "userName": "thetreasureboxsg",
   "img": "sac/p-94502.jpg",
   "orgName": "The Treasure Box Singapore",
   "orgLogo": "sac/o-71-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 94503,
   "title": "[Family devotional guide] Love Never Fails: A Year-long Exploration of 1 Corinthians 13",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "FAMILIES"
   ],
   "goal": 11300,
   "currency": "SGD",
   "raised": 50,
   "donors": 1,
   "daysToGo": 222,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 71,
   "userName": "thetreasureboxsg",
   "img": "sac/p-94503.jpg",
   "orgName": "The Treasure Box Singapore",
   "orgLogo": "sac/o-71-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 72357,
   "title": "Turning Barriers into Bridges",
   "country": "United States",
   "city": "United Staes",
   "causes": [
    "DISCIPLESHIP"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": 375,
   "status": "ONGOING",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": 81,
   "userName": "royeyre",
   "img": null,
   "orgName": "SIL Global",
   "orgLogo": "sac/o-81-l.jpg",
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 61307,
   "title": "The Now Testament",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "ARTS"
   ],
   "goal": 50000,
   "currency": "SGD",
   "raised": 2853,
   "donors": 12,
   "daysToGo": 375,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "tnt_jariskoh",
   "img": "sac/p-61307.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 61310,
   "title": "A Bible Movement in Every Language",
   "country": "United States",
   "city": "Dallas",
   "causes": [
    "MISSIONS_EVANGELISM"
   ],
   "goal": 6500000,
   "currency": "SGD",
   "raised": 47499,
   "donors": 35,
   "daysToGo": 191,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "everylanguage",
   "img": null,
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 49155,
   "title": "Missions Seed Fund",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 3000000,
   "currency": "SGD",
   "raised": 219360,
   "donors": 207,
   "daysToGo": 375,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 152,
   "userName": "antioch21_singapore",
   "img": "sac/p-49155.jpg",
   "orgName": "Antioch21",
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 49156,
   "title": "Antioch21 General Fund",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 400000,
   "currency": "SGD",
   "raised": 30502,
   "donors": 92,
   "daysToGo": 375,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 152,
   "userName": "antioch21_singapore",
   "img": "sac/p-49156.jpg",
   "orgName": "Antioch21",
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 57703,
   "title": "From Loss to Leadership: How One Widow's Journey Inspired A Movement",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "MENTALHEALTH"
   ],
   "goal": 450000,
   "currency": "SGD",
   "raised": 11650,
   "donors": 16,
   "daysToGo": 375,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "melodyhopeherd",
   "img": "sac/p-57703.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 54406,
   "title": "International Community School Singapore: Sponsor Scholarships for Missionary Kids",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "EDUCATION"
   ],
   "goal": 480000,
   "currency": "SGD",
   "raised": 100,
   "donors": 1,
   "daysToGo": 375,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "ics",
   "img": "sac/p-54406.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 42901,
   "title": "Noah's Ark Church (Batam): Supporting Orphans in Need",
   "country": "Indonesia",
   "city": "Batam",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": 10,
   "status": "ONGOING",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "nac",
   "img": "sac/p-42901.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 47701,
   "title": "Living Waters Village: Providing children education, healthcare, and the love of Christ",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 100000,
   "currency": "SGD",
   "raised": 16140,
   "donors": 23,
   "daysToGo": 70,
   "status": "ONGOING",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "agathos",
   "img": "sac/p-47701.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 41103,
   "title": "Carmichael Girls Hostel in Bardiya, Nepal",
   "country": "Nepal",
   "city": "Bardiya",
   "causes": [
    "EDUCATION"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": 338,
   "status": "ONGOING",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": 413,
   "userName": "paulmok",
   "img": "sac/p-41103.jpg",
   "orgName": "The Peace Child Ministry",
   "orgLogo": "sac/o-413-l.jpg",
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 39401,
   "title": "Sabah Schools",
   "country": "Malaysia",
   "city": "Kota Kinabalu",
   "causes": [
    "EDUCATION"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": 10,
   "status": "ONGOING",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "jameslo",
   "img": "sac/p-39401.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 30052,
   "title": "Remembering Joe",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "LEGACY"
   ],
   "goal": 0,
   "currency": "SGD",
   "raised": 0,
   "donors": 0,
   "daysToGo": 35438,
   "status": "ONGOING",
   "pageType": "LEGACY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "tt",
   "img": "sac/p-30052.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-less",
   "trust": []
  },
  {
   "id": 124751,
   "title": "Sayang Kalimantan 2026",
   "country": "Indonesia",
   "city": "Kalimantan",
   "causes": [
    "HUMANITARIAN"
   ],
   "goal": 80000,
   "currency": "SGD",
   "raised": 79508,
   "donors": 267,
   "daysToGo": -20,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "wallytham",
   "img": "sac/p-124751.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 66086,
   "title": "Christian Outreach Teams @ Campsites for Displaced Families",
   "country": "Cambodia",
   "city": "Cambodia",
   "causes": [
    "MISSIONS_EVANGELISM"
   ],
   "goal": 50000,
   "currency": "SGD",
   "raised": 1700,
   "donors": 8,
   "daysToGo": -143,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 80,
   "userName": "lovecambodia",
   "img": "sac/p-66086.jpg",
   "orgName": "Love Cambodia",
   "orgLogo": "sac/o-80-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 66085,
   "title": "Providing Humanitarian Aid - For Cambodia Displaced Families",
   "country": "Cambodia",
   "city": "Cambodia",
   "causes": [
    "HUMANITARIAN"
   ],
   "goal": 50000,
   "currency": "SGD",
   "raised": 4465,
   "donors": 12,
   "daysToGo": -143,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": 80,
   "userName": "lovecambodia",
   "img": "sac/p-66085.jpg",
   "orgName": "Love Cambodia",
   "orgLogo": "sac/o-80-l.jpg",
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 54405,
   "title": "Build a school, empower generations - Siloam Vocational and Life Skills Training Institute",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -265,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "siloamxperience",
   "img": null,
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 57051,
   "title": "Help us raise leaders with a heart in Vietnam (SAL Scholarship)",
   "country": "Vietnam",
   "city": "Ho Chi Minh City",
   "causes": [
    "EDUCATION"
   ],
   "goal": 9000,
   "currency": "SGD",
   "raised": 0,
   "donors": 0,
   "daysToGo": -355,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "nhocares",
   "img": "sac/p-57051.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 49159,
   "title": "YWAM – Oral Manuscript Translation (OMT) – Phase 1",
   "country": "Nepal",
   "city": "Nepal",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 900000,
   "currency": "SGD",
   "raised": 1120,
   "donors": 9,
   "daysToGo": -114,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "lighthouse",
   "img": "sac/p-49159.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 53951,
   "title": "Healing Through Aquariums: A Mental Health Project for Injured Migrant Workers",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 6050,
   "currency": "SGD",
   "raised": 10301,
   "donors": 4,
   "daysToGo": -426,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "aquatic_eden_sg",
   "img": "sac/p-53951.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 49158,
   "title": "Investing in Emerging Leaders for Community Impact",
   "country": "Cambodia",
   "city": "Phnom Penh",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -355,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "sgpraxeis",
   "img": "sac/p-49158.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 52851,
   "title": "In Loving Memory of our little warrior Baby Gideon",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "LEGACY"
   ],
   "goal": 1,
   "currency": "SGD",
   "raised": 38053,
   "donors": 105,
   "daysToGo": -533,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "gdsamaritan",
   "img": "sac/p-52851.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 49152,
   "title": "Small Steps, Big Dreams: In support of the GRIT Project",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 20000,
   "currency": "SGD",
   "raised": 18721,
   "donors": 64,
   "daysToGo": -555,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": true,
   "orgId": null,
   "userName": "dj_ho",
   "img": "sac/p-49152.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 47702,
   "title": "The Living Room",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -355,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "thelastresort",
   "img": "sac/p-47702.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 46302,
   "title": "SG500",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -300,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "timothywongkc",
   "img": "sac/p-46302.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 41107,
   "title": "Young Adult Transitions Book",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": "SGD",
   "raised": 0,
   "donors": 0,
   "daysToGo": -143,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "graceworks",
   "img": "sac/p-41107.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-less",
   "trust": []
  },
  {
   "id": 37705,
   "title": "The Earthkeepers Series, Book 1",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -578,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "graceworks",
   "img": "sac/p-37705.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 41102,
   "title": "One For Jesus",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 200000,
   "currency": "SGD",
   "raised": 110,
   "donors": 11,
   "daysToGo": -416,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "oneforjesus",
   "img": "sac/p-41102.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 37715,
   "title": "E7K Fathering Movement",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 100000,
   "currency": "SGD",
   "raised": 50,
   "donors": 1,
   "daysToGo": -416,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "elijah7000",
   "img": "sac/p-37715.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": [
    "AGATHOS_VERIFIED"
   ]
  },
  {
   "id": 40351,
   "title": "Flood Crisis in Chiang Mai, Thailand",
   "country": "Thailand",
   "city": "Chiang Mai",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -720,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "eugenew",
   "img": "sac/p-40351.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 37716,
   "title": "24/7 Legacy Relay",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 24700,
   "currency": "SGD",
   "raised": 8012,
   "donors": 46,
   "daysToGo": -770,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "fcasg",
   "img": "sac/p-37716.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 37701,
   "title": "Urban Wheat Project (Kathmandu)",
   "country": "Nepal",
   "city": "Kathmandu",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -720,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "sgpraxeis",
   "img": "sac/p-37701.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 37054,
   "title": "Survey on Parenthood",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -781,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "cultivatesg",
   "img": "sac/p-37054.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 37053,
   "title": "Heartbeat Project",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -751,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "heartbeatproject",
   "img": "sac/p-37053.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 34766,
   "title": "Journeying with the forcibly displaced communities towards holistic health",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "HEALTHCARE"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -539,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "habibisingapore",
   "img": null,
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 37051,
   "title": "Special Needs Centre in Kurdistan Region of Iraq",
   "country": "Iraq",
   "city": "Zakho",
   "causes": [
    "HEALTHCARE"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -539,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "habibisingapore",
   "img": "sac/p-37051.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 35959,
   "title": "Fathering Movement in Siem Reap, Cambodia",
   "country": "Cambodia",
   "city": "Siem Reap",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -720,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "elijah7000",
   "img": "sac/p-35959.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 33456,
   "title": "World Refugee Day Singapore 2024",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -919,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "worldrefugeedaysg",
   "img": "sac/p-33456.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 33454,
   "title": "Tell Me Your Story!",
   "country": "Vietnam",
   "city": "Hanoi",
   "causes": [
    "MENTALHEALTH"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -720,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "michaelohk",
   "img": "sac/p-33454.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 33451,
   "title": "Join Ezra as he follows God's calling to become a missionary pilot serving with MAF",
   "country": "Australia",
   "city": "Mareeba",
   "causes": [
    "EDUCATION"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -904,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "mafsingapore",
   "img": "sac/p-33451.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 16751,
   "title": "Walking with GRIT",
   "country": "Singapore",
   "city": "Singapore ",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 20000,
   "currency": "SGD",
   "raised": 25286,
   "donors": 99,
   "daysToGo": -1193,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": true,
   "orgId": null,
   "userName": "pearlynt",
   "img": "sac/p-16751.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 37711,
   "title": "Once Upon a Time in Vietnam",
   "country": "Vietnam",
   "city": "Vietnam",
   "causes": [
    "ARTS"
   ],
   "goal": 0,
   "currency": null,
   "raised": 0,
   "donors": 0,
   "daysToGo": -720,
   "status": "COMPLETED",
   "pageType": "INTRODUCTORY",
   "taxDeduction": false,
   "orgId": null,
   "userName": "stonetablefilms",
   "img": "sac/p-37711.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "not-required",
   "trust": []
  },
  {
   "id": 11351,
   "title": "Support for our Migrant Worker friends",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "FOODSECURITY"
   ],
   "goal": 0,
   "currency": "SGD",
   "raised": 0,
   "donors": 0,
   "daysToGo": -1331,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "daniellong",
   "img": "sac/p-11351.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-less",
   "trust": []
  },
  {
   "id": 8951,
   "title": "Love Turkiye",
   "country": "Turkiye",
   "city": "Gaziantep",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 10000,
   "currency": "SGD",
   "raised": 1781,
   "donors": 13,
   "daysToGo": -1270,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "jojopoof",
   "img": "sac/p-8951.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 8952,
   "title": "Special Celebratory Meal at Chen Su Lan Methodist Children's Home",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "CHILDREN"
   ],
   "goal": 2000,
   "currency": "SGD",
   "raised": 2150,
   "donors": 15,
   "daysToGo": -1385,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "dj_ho",
   "img": "sac/p-8952.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  },
  {
   "id": 4701,
   "title": "The Giving Tree 2023",
   "country": "Singapore",
   "city": "Singapore",
   "causes": [
    "COMMUNITY"
   ],
   "goal": 2000,
   "currency": "SGD",
   "raised": 453.1,
   "donors": 23,
   "daysToGo": -1086,
   "status": "COMPLETED",
   "pageType": "APPEAL",
   "taxDeduction": false,
   "orgId": null,
   "userName": "changeourworld",
   "img": "sac/p-4701.jpg",
   "orgName": null,
   "orgLogo": null,
   "fundVariant": "goal-based",
   "trust": []
  }
 ],
 "orgs": [
  {
   "id": 803,
   "name": "Megavoice Asia Pacific",
   "registeredCharity": false,
   "about": "MegaVoice envisions a collaborative partnership with local churches in Singapore, equipping them with practical, accessible tools for evangelism, discipleship and church planting across Asia. Our audio players serve every generation, from children to the elderly, enabling those who have never had the opportunity to attend school, people with limited literacy, disabilities, and communities in remote locations to hear and engage with God's Word in their heart language. We already have strong connections with churches in Singapore who are using MegaVoice audio-Bibles to support church planting and outreach in various parts of Asia. Churches are also discovering the value of these devices beyond Scripture, using them to share vital information about health, education and community support. MegaVoice devices are utilised and distributed in Singapore through partners including the Bible Society and Cru. We see MegaVoice as a vital resource for the Singapore Christian community as it embraces its calling to be an Antioch church—reaching beyond its borders to serve, equip and strengthen communities of faith across Asia.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-803-b.jpg",
   "logo": "sac/o-803-l.jpg"
  },
  {
   "id": 752,
   "name": "A Rocha Singapore",
   "registeredCharity": false,
   "about": "A Rocha Singapore is part of a global family of conservation organizations working together to live out God's calling to care for creation and equip others to do likewise.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-752-b.jpg",
   "logo": "sac/o-752-l.jpg"
  },
  {
   "id": 702,
   "name": "Life Community Ltd",
   "registeredCharity": true,
   "about": "At Life Community Ltd., we believe every child can become the best that they can be — whatever the circumstances they were born into. For children from low-income and vulnerable families, hardship rarely stays outside the home. Financial strain, a parent's incarceration, or neglect can leave deep emotional wounds — making it harder for a child to build the confidence, resilience and grit they need to thrive, and setting them back early in life. Founded in 1996 by Dr Tan Kok Beng, who was himself given a lifeline out of difficult beginnings, Life Community was built on a simple belief: that early intervention can change a child's outcomes. Each year, we walk alongside more than 800 children, youth and families through five core programmes rooted in care and mentoring, supported by a committed community of volunteers. An Institution of a Public Character, an NCSS member and a three-time winner of the Charity Transparency Award (2022–2024), we are committed to doing this work well, and for the long haul. Our promise to every child is a steady one: a caring mentor, a safe space, and the foundation to reach their fullest potential.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-702-b.jpg",
   "logo": "sac/o-702-l.jpg"
  },
  {
   "id": 653,
   "name": "Dignity for Children Foundation",
   "registeredCharity": true,
   "about": "Every child deserves the chance to dream, learn, and grow — regardless of where they were born or what circumstances they were born into. Dignity for Children Foundation is a Malaysia-based organization giving that chance to some of Kuala Lumpur's most vulnerable children and youth: those from urban poor backgrounds, stateless and refugee communities, and rural indigenous populations, many of whom would otherwise have no access to consistent, quality education. Our aim: To nurture and empower world changers through transformative education. Since our founding in 1998, Dignity has walked alongside more than 12,000 children and young people, believing that every one of them has the potential to become a world changer — not despite their circumstances, but because of the resilience those circumstances have already taught them. Our work is built on a simple conviction: transformative education is one of the most powerful tools we have to break cycles of poverty and open up real futures. Each year, Dignity serves around 2,200 children aged 2 to 18 through a holistic, child-centered learning environment that runs from Preschool all the way through Secondary school. We don't just teach academic subjects — we nurture children academically, socially, and emotionally, recognising that a child who feels safe, seen, and supported is a child who can truly learn. Our programmes are structured to grow with each child: 1. Preschool Programme (ages 2–6), laying the foundations of curiosity and confidence 2. Primary Programme (ages 7–14), spanning Lower, Middle, and Upper Primary 3. Secondary Programme (ages 13–18), covering Lower and Upper Secondary, alongside our Skills Training and Education Programme (STEP) — 13 different vocational and skills-based classes that give older youth practical pathways into employment and independence",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 152,
   "name": "Antioch21",
   "registeredCharity": false,
   "about": "Antioch21 is a national missions movement relaunched in 2022 under the leadership of the late Joseph Chean, with roots reaching back to its inception in 2003 by the late Pastor Rick Seaward. Our purpose is to strengthen the missions ecosystem of the Church in Singapore, so that together, we contribute to the fulfilment of the Great Commission.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 352,
   "name": "Set The Captives Free ",
   "registeredCharity": true,
   "about": "Set The Captives Free (STCF) is a humanitarian organization founded in 2024 to comfort those suffering from war, inspired by Isaiah 61:3: \"To comfort all who mourn, To console all who mourn in Zion.\" During the war, STCF distributed financial grants as \"gifts of comfort\" to those in need. Since the war's end, the organization has shifted its focus from humanitarian needs to mental health support for those affected by trauma. For the past two years, STCF has sponsored Project Nera, a one-week retreat in Switzerland for young Israeli women, dedicated to post-trauma support and restoration. The name \"Nera\" comes from the Hebrew word for \"her candle\" in Proverbs 31:18. Looking ahead, STCF plans to host retreats and conferences in Israel for individuals struggling with PTSD, depression, anxiety, bipolar disorder, eating disorders, addiction, and other mental health challenges that create a form of inner \"captivity.\"",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 402,
   "name": "Catholic AIDS Response Effort",
   "registeredCharity": true,
   "about": "Catholic AIDS Response Effort (CARE) is the only shelter in Singapore set up specially to serve homeless men living with HIV providing basic necessities like lodging, food, and activities. At CARE, we believe that every person deserves to live with dignity and support, regardless of their diagnosis. For years, CARE has been serving men living with HIV/AIDS through shelter, casework, advocacy and outreach events. Besides the residents, CARE supports another group of people living with HIV, mostly foreign women married Singaporeans by providing food vouchers, rations and financial aids for school going children. Our structured programmes—ranging from residential shelter, non-residents programme to advocacy and awareness workshops—are designed to restore dignity, regain stability, rebuild confidence, and reduce stigma in the wider community. Through partnerships, dedicated staff, and committed volunteers, CARE has journeyed with countless beneficiaries, helping them regain independence and reintegrate into society. Our experiences and holistic approach ensure that every contribution directly supports meaningful, measurable change and transformations.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 854,
   "name": "Focus on the Family Singapore",
   "registeredCharity": true,
   "about": "At Focus on the Family Singapore, we believe strong families are the heart of a thriving society — and that every family, in every season, deserves support to flourish. Modern family life is under growing pressure. Couples juggle marriage and parenting with less time and more stress; young people form their ideas about love and relationships amid mixed messages; and many reach their hardest seasons without knowing where to turn. We exist to walk with them through it all. Founded in 2002 — beginning with a small team working out of our founding Director’s basement — we have since impacted millions of everyday families across Singapore. As a Christian charity with Institution of a Public Character (IPC) status, our work spans three commitments: to promote family wellbeing through trusted programmes and resources, to protect the values that strengthen families, and to partner with people and organisations to raise up family champions in every community. From courtship and marriage to parenting, youth and mental wellness, we equip families at every life stage — because when families thrive, so does the nation. Our hope is a Singapore where family is valued and prioritised, and every child has a loving home.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-854-b.jpg",
   "logo": "sac/o-854-l.jpg"
  },
  {
   "id": 412,
   "name": "Mobile Makerlab",
   "registeredCharity": false,
   "about": "We are launching a Mobile Makerlab on wheels, which brings STEM education and tools to youths in rural areas including 3D printers, robotics kits and woodworking tools. This is under The Maynger Collective, which supports entrepreneurs and startups in the Middle East & Pakistan regions.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 202,
   "name": "SAT-7",
   "registeredCharity": true,
   "about": "We support the Christians of the Middle East and North Africa in their Christian witness and lives. We beam the Good News of the Kingdom of God straight into people’s homes, into the centre of family life. We deliver Christian media for the Middle East and North Africa.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-202-b.jpg",
   "logo": "sac/o-202-l.jpg"
  },
  {
   "id": 652,
   "name": "Adullam Life Counselling",
   "registeredCharity": true,
   "about": "At Adullam Life Counselling, we help individuals and families in Singapore find their way out of debt — and toward lasting stability, wellness, and hope. Debt rarely stays contained to a single person's bank account. It seeps into families, strains relationships, and fuels anxiety and depression, often trapping people in a cycle of borrowing from one source just to repay another. For those harassed by illegal moneylenders, the fear can feel inescapable — and many who want a way out simply don't know where to begin. Since 2013, we have helped individuals and families work their way out of debt. As a registered Social Service Agency, we sit between our help-seekers and their creditors — offering counselling for both the individual and their loved ones, negotiating realistic repayment plans, and standing with those threatened by loan sharks. Working alongside partners across the sector, we support hundreds of people each year, and most go on to clear their debts and rebuild their lives. Grounded in Christian values, we serve everyone who comes to us, regardless of race, religion, or background. Whatever the circumstances, what we offer stays the same: no judgement, a steady hand through the crisis, and a genuine chance to begin again.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-652-b.jpg",
   "logo": "sac/o-652-l.jpg"
  },
  {
   "id": 552,
   "name": "AGAPE MINISTRY",
   "registeredCharity": false,
   "about": "Charlene and Denis are missionaries for 25 years. The last 17 years in Cambodia. We have 2 sons, Etienne 30 and Elliot 28. My sons live in Singapore now. Rachel is Cambodian and now 36 years old. She joined our family 12 years ago'. She is an ordained AOG pastor and an amazing worshipper. Agape Ministry has been created lately to bring back the simplicity of the Gospel of Jesus through the media. We started agapeministry.com. with teaching , videos and our 5 free books but also a link to our work In Cambodia that should encourage Christians. In 2012, the Lord impressed in our heart to start Siem Reap Prayer House in Cambodia. We are not only a Prayer House facing directly Angkor Wat, but also a House of Rescue, hosting people in need, the sick, the homeless and those in despair. We experienced by God's grace hundreds of healing and many that were oppressed been set free. We have an average of 25 to 40 people in need staying with us. We also have a ministry at the Children's Hospital Bhopa Kantha. We deliver there 140 meals every week, pray for the sick and share the Gospel to the parents and children. We organize once every 2 months 3 days of teaching at our place for 20-40 leaders and hungry Christians from villages. We also visit, teach and preach in the villages. We support village pastors. We oversee about 30 churches, some we planted, some were started by people who stayed with us. We provide help in time of crisis, lately during and after the war, also and often during the moonson floods. You can visit our websites: agapeministry.com siemreapprayerhouse.org My prayer is that we go back to the Gospel, to Jesus and simply believe His words. We are overcomplicating His Gospel, let us return to the basics and believe Him. God bless you",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-552-b.jpg",
   "logo": "sac/o-552-l.jpg"
  },
  {
   "id": 71,
   "name": "The Treasure Box Singapore",
   "registeredCharity": false,
   "about": "The Treasure Box Singapore (TTB) exists to help families grow closer to one another, and closer to God, together. Founded in 2018, TTB was born out of a conviction that the most critical space for faith formation—the home—is often under-supported. Parents love want theeir children to grow in faith, yet many feel ill-equipped, overwhelmed, or unsure how to disciple their children meaningfully in everyday life. As a result, faith is frequently outsourced to church activities rather than nurtured through daily rhythms. Scripture offers a different vision. In Deuteronomy 6, God calls parents to impress His words on their children in the ordinary moments of life—when sitting at home, walking along the road, lying down, and getting up. TTB exists to help families reclaim this biblical vision of discipleship, where parents are supported as primary spiritual nurturers and faith is formed through presence, conversation, and relationship. Our mission is to build and strengthen the space of family discipleship by creating biblically grounded, accessible resources that help families engage Scripture together. Through family devotionals, parenting resources, workshops, and talks, we equip parents to establish simple, sustainable faith practices at home for children, teens, and youth. Nevertheless, we also recognise the vital role churches play in supporting families. KidminSG, our equipping arm, serves children’s ministry practitioners by helping them rediscover their Calling, grow in Competency, and connect to a wider Community. Through training, resources, and networks, KidminSG strengthens children’s ministry so that they can more effectively partner parents. Since 2018, TTB has served thousands of families and partnered with over 100 churches and organisations across Singapore and the region. We invite you to partner with us as we move ahead—to help plant seeds of faith in homes today that will bear fruit for generations to come.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-71-b.jpg",
   "logo": "sac/o-71-l.jpg"
  },
  {
   "id": 413,
   "name": "The Peace Child Ministry",
   "registeredCharity": false,
   "about": "Who we are We are a faith based non-profit organization founded in 2018 and registered in Singapore. ( REG: 202219806D). We work hand in hand with our Nepali partners and other friends worldwide to help the poor in the area of education and medical as part of our witness to the love of Jesus Christ. Our Mission : a. To empower the poor thru education b. To help children and families improve their health and livelihood and give them a sense of hope going forward c. To facilitate people in developed countries to help the needy d. To spread the good news and plant churches",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-413-b.jpg",
   "logo": "sac/o-413-l.jpg"
  },
  {
   "id": 55,
   "name": "AFFFORDABLE PTE LTD",
   "registeredCharity": false,
   "about": "Make housing affordable. Affordable Abodes was set up to develop affordable, low-cost housing that would make it possible for Bottom-of-Pyramid (BoP) populations to have their own homes. Operating in Malaysia and Singapore, we have our sights set on improving the lives of the poor in the ASEAN region and beyond, through developing sustainable housing solutions. Beyond this, our technologies are enabling construction of dormitories, renovations and business extensions faster and at a lower cost than ever before.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 66,
   "name": "MCF Singapore",
   "registeredCharity": false,
   "about": "MCF exists to connect and encourage Christians serving in the Singapore Armed Forces, defence-related agencies, organisations and industry",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 203,
   "name": "FIRE AND RAIN INTERNATIONAL MINISTRIES ",
   "registeredCharity": false,
   "about": "Fire and Rain International — We exist to see cities and villages transformed by the gospel of Jesus Christ — through mass evangelism, healing, humanitarian aid, and raising up local leaders who can reach their own people long after we're gone. Reach the Lost, Revive the Found, Raise up Disciple Makers Right now, God is moving powerfully across Southeast Asia — and we believe this is just the beginning. Come pioneer with Jesus and be part of what He's doing!",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-203-b.jpg",
   "logo": "sac/o-203-l.jpg"
  },
  {
   "id": 452,
   "name": "Antioch for Asia Ltd.",
   "registeredCharity": false,
   "about": "SG500 Asia Cities Forum, an initiative in association with Movement.org, gathers Christian leaders and practitioners from across Asia to pray, connect, and build together toward gospel movements in Asia's cities.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-452-b.jpg",
   "logo": "sac/o-452-l.jpg"
  },
  {
   "id": 252,
   "name": "Youth With a Mission Beirut Impact",
   "registeredCharity": true,
   "about": "Youth With A Mission Beirut Impact is part of the YWAM global family of ministries, and a registered NGO in Lebanon since 2025. We run in person training programs in Arabic and English, in the areas of Christian discipleship, long-term missions equipping, trauma counseling, and biblical studies, with the aim of mobilizing more Christian workers to the Arab World. We also serve the under-privileged refugee and Muslim communities of south Beirut through youth skating programs, community counseling, sports, as well as food and aid distribution during times of war. We partner with many Lebanese Christian initiatives, including Triumphant Mercy, Horizons and No For Drugs, and are integrated with the local Christian body of Christ.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-252-b.jpg",
   "logo": "sac/o-252-l.jpg"
  },
  {
   "id": 574,
   "name": "National Churches Fellowship of Nepal ",
   "registeredCharity": true,
   "about": "National Churches Fellowship of Nepal (NCFN) is a church based coalition of indigenous churches established on 7th, January 1960 (23rd Paush 2017) as a first pioneer fellowship, having only a handful of believers then, but now it has member churches well scattered all over Nepal. The main objectives of NCFN is to strengthen the local churches, make efforts to maintain spiritual unity among its member churches in particular and with other evangelical church groups and with denominations in general. The activities of NCFN include theological education, leadership seminar, conferences, evangelism and church planting, community development and social concerns. Now there are about 6,000 churches in this fellowship. NCFN churches are situated in different parts of Nepal. NCFN has been oldest, largest, and strongest church alliance of Nepal since 1960. There are 15,00,000 to 20,00,000 believers throughout the country. Objectivies ● To maintain the unity among diversity. ● To strengthen its members with sound theological teaching. ● To build the leaders for the growing churches in Nepal. ● To help to develop indigenous churches & community through holistic service. Social service Activities: Our organization works to support the development of communities, especially people who are disadvantaged and vulnerable. We help individuals and families improve their livelihoods by providing skills training and livelihood support so they can become more self-reliant. We also support children from low-income families through scholarships and educational assistance. When disasters occur, we provide relief materials and support affected families with rehabilitation and reconstruction activities to help them recover and rebuild their lives. Through these efforts, we aim to reduce poverty and vulnerability, create better opportunities for people, and help communities become stronger, more resilient, and sustainable.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  },
  {
   "id": 455,
   "name": "Our Father's World",
   "registeredCharity": true,
   "about": "At Our Father's World, we are a mission organisation striving to inspire and equip the Church to love and care for God's world. Becoming a registered charity in 2024, we have reached thousands of people on creation care across hundreds of churches in Singapore and around Asia. Our grand vision: For the Church to live out God's heart for creation. Caring for God’s creation is not just for tree-huggers or nature-lovers, but for every Christian—because doing so is how we obey God in our stewardship, love our neighbours, and preach the gospel to all creation. Through talks, workshops, and learning experiences such as beach clean-ups and nature walks, we partner church ministries of a wide range (from children to seniors, missions to small groups) to teach the biblical basis for creation care. We also help churches take practical steps to live out this mandate through our guided discipleship journey RENEW, which provides community support, contextualised resources and bespoke consultations for integrating sustainable practices into individual discipleship, events, building management and church life. We are also building communities of practice for Christians to impact church and society.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-455-b.jpg",
   "logo": "sac/o-455-l.jpg"
  },
  {
   "id": 853,
   "name": "HCSA Community Services",
   "registeredCharity": true,
   "about": "HCSA Community Services supports vulnerable individuals and families in Singapore who face social, economic and personal challenges that may hinder their ability to lead stable, fulfilling and independent lives. Our cause is centred on giving people a future and a hope by empowering them to overcome adversity, rebuild their lives and realise their potential. Since our founding in 1996 as a halfway house supporting former drug offenders, HCSA has expanded its mission to address the diverse and evolving needs of vulnerable communities through four signature programmes: HCSA Highpoint supports ex-offenders in their journey towards rehabilitation and reintegration into society, providing transitional accommodation, recovery support, life skills development and employment assistance to help them achieve lasting independence. HCSA Dayspring supports young female trauma survivors who have experienced abuse, neglect and other forms of adversity, providing a safe and supportive environment for healing, empowerment and personal growth. HCSA SPIN empowers single-parent families to overcome challenges through counselling, parenting support, childminding, tuition and other family-strengthening services, helping parents build resilience and create better futures for their children. HCSA Academy equips ex-offenders and youth-at-risk with industry-relevant culinary skills, recognised qualifications and employment opportunities, enabling them to secure sustainable livelihoods and build meaningful careers. Across our programmes, we address the interconnected challenges of social disadvantage, trauma, family instability, unemployment, housing insecurity and social exclusion. We believe that everyone deserves a second chance and the opportunity to thrive, regardless of their circumstances or past. Ultimately, our purpose is simple: To Give a Future and a Hope.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-853-b.jpg",
   "logo": "sac/o-853-l.jpg"
  },
  {
   "id": 54,
   "name": "I AM LOGOS PTE LTD",
   "registeredCharity": false,
   "about": "I AM LOGOS is a creative entertainment transmedia company dedicated to bringing the Word of God to new audiences and new places. The company is founded on the belief that the dynamic, living power of the Word, the Logos, can be engaged through masterful modern storytelling. Hebrew 4:12 tells us that the Word (Logos) is living and powerful and we want to harness this dynamic power through creative storytelling through different media (like games, anime, film). And we are following after the footsteps of the greatest storyteller of all time, our Lord Jesus when he communicated the mysteries of the Kingdom through parables that were were relevant to the audience at that time and culture. Our mission is to craft captivating worlds, iconic characters, and rich storylines that resonate with today's audiences, inviting them to explore profound themes of truth, redemption, and purpose within thrilling narrative experiences. A key initiative in this mission is CODE-X, a game where players actively fight to \"discover the truth.\" This project exemplifies our integrated approach, combining engaging gameplay with innovative development in our proprietary AI Word Engine. We are assembling a global team of creators and warmly invite participants to join this journey, aiming for a release that fosters not only compelling entertainment but also positive, inclusive communities and enriching experiences for millions.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-54-b.jpg",
   "logo": "sac/o-54-l.jpg"
  },
  {
   "id": 855,
   "name": "Youth Guidance Outreach Services",
   "registeredCharity": true,
   "about": "Youth Guidance Outreach Services is a Singapore-based, Christian faith-based social service organisation dedicated to reaching, engaging and supporting children, youths-at-risk and their families. We believe that every young person deserves hope, meaningful relationships and opportunities to build a purposeful life, regardless of their background, circumstances or past mistakes. Our approach goes beyond addressing immediate issues. We seek to understand the circumstances surrounding each young person, strengthen their family and social support systems, and create pathways towards positive and sustainable change. Our Mission: To provide Hope to youths-at-risk and their families through Caring Relationships and Developmental Opportunities for the whole person. Our Vision: Inspiring Hope, Impacting Lives! Our journey began in 1983 as Youth Guidance under Singapore Youth for Christ. In 1996, YGOS became an independent organisation and has held Institution of a Public Character (IPC) status since 1997. YGOS recognises that young people experience different levels of vulnerability and require different forms of support throughout their developmental journey. Five Core Pillars: Preventive: Reach & Engage, Connect & Mentor, Equip & Empower Developmental: School Engagement, Social-Emotional Wellbeing, Positive Youth Development Remedial: Early Intervention, Positive Redirection & Change Rehabilitation: Reduced Reoffending, Sustained Change & Stronger Family Specialised: Addressing Emerging & Complex Youth Needs Our work is anchored in 3 important principles: Relationships before interventions. We believe positive change begins when a young person experiences genuine care, acceptance, trust and consistent support. Opportunities alongside support. Beyong helping youths overcome difficulties, we provide developmental experiences, mentoring, education, employment and meaningful community participation. Continuity beyond crisis, ensuring that they are not left unsupported",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": "sac/o-855-l.jpg"
  },
  {
   "id": 80,
   "name": "Love Cambodia",
   "registeredCharity": false,
   "about": "We are representing to Singapore the needs of Love Cambodia, the national Christian movement for unity in Cambodia. Love Cambodia brings together believers from all denominations, ministries, and churches who share a common vision and commitment to bless the nation and demonstrate the love of God. Rooted in the Gospel, the movement seeks to live out God’s Kingdom purpose by making disciples across all spheres of society and among the nations, through the power of Christ’s love. Love Cambodia is a Kingdom movement founded on prayer and anchored in the love of Christ, it embodies the unity of the Body of Christ, coming together with a shared, God-given purpose expressed through Kingdom values. A key initiative of Love Cambodia is the Annual National Christian Leaders Summit, which brings together Christian leaders from provinces across Cambodia. This gathering is designed to foster fellowship, provide spiritual encouragement, and equip and empower leaders to grow in both character and capacity, enabling them to serve more effectively and fulfill God’s calling upon their lives. Beyond the annual summit, Love Cambodia also conducts ongoing leadership training and mission initiatives, supporting pastors and church leaders in provincial communities to strengthen their leadership skills and spiritual health. Through these efforts, Love Cambodia seeks to cultivate spiritually healthy leaders and churches—so that lives may be transformed, communities renewed, and the nation blessed, ultimately becoming a blessing to the nations.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-80-b.jpg",
   "logo": "sac/o-80-l.jpg"
  },
  {
   "id": 103,
   "name": "Whole Word Institute",
   "registeredCharity": true,
   "about": "90% of the world's languages do not have the full Bible. For millions, the Old Testament is inaccessible, leaving them without the foundational truth of their Creator, the One True God and His ways. Whole Word Institute equips local translators with biblical Hebrew training so they can translate Scripture directly into Bibleless languages. Working from the original biblical languages produce translations and biblical resources that are faithful, lasting and rooted in their cultures. We are part of a global movement working to make God’s whole Word accessible to every person. Local church and translation leaders are key to reaching Bibleless places with the full Word of God. We prepare them for this work, helping them bring lasting hope to communities still waiting for Scripture. In Jerusalem, our accredited, immersive programs equip translators to serve alongside local churches, translation teams, and agencies.Our new Asah'EL program combines specialized biblical Hebrew training with a pioneering Hebrew-based, technology-assisted Bible translation tool. Our Hebrew Extension Learning Program (HELP) brings this training to Bibleless regions, led by Jerusalem-trained instructors. HELP has launched in Indonesia, the Philippines, Benin, Mozambique, South Africa and Ethiopia. 90% of graduates begin new translation work through local churches or agencies. In the last eight years, over 400 students from 60 partner organizations have participated in our programs. They're producing translations in more than 500 languages representing an estimated 550 million people. Alongside partners around the world, Whole Word Institute's goal is to see Old Testament translation underway in every language. We invite churches, organizations, and individuals to join us in this commitment: the whole Word for the whole world.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-103-b.jpg",
   "logo": "sac/o-103-l.jpg"
  },
  {
   "id": 81,
   "name": "SIL Global",
   "registeredCharity": true,
   "about": "SIL Global is a community of local organizations that walk with marginalized language communities in more than 100 countries to help them use their languages to know God, learn freely, and thrive in community. Our mission is fueled by the reality that people around the world experience hardship and discrimination in large part because of the languages they speak or sign. Mission statement Inspired by God’s love, we advocate, build capacity, and work with local communities to apply language expertise that advances meaningful development, education, and engagement with Scripture. Program & Activities We have a vast array of language solutions that allows us to tailor our approach to meet the specific needs of each context and community. BIBLE TRANSLATION: We both assist and run translation projects. We offer services like translation checking, training, and more. TRAINING: We train people in a wide range of our expertise like linguistics, education, literacy, trauma healing, and more. TECHNOLOGY DEVELOPMENT: We produce and share specialized products like fonts, analytics tools, translation software, and more. RESEARCH: We carry out research to understand people’s language and culture. We also design new solutions with communities. PUBLICATIONS: We develop, localize, and publish materials both about and in local languages. ADVOCACY: We raise awareness for communities and the language policies that support them.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": "sac/o-81-b.jpg",
   "logo": "sac/o-81-l.jpg"
  },
  {
   "id": 458,
   "name": "Singapore Centre for Global Missions",
   "registeredCharity": true,
   "about": "Singapore Centre for Global Missions (SCGM) is a Christian missions organisation that exists to help churches and believers participate more effectively in God's global mission. Rather than sending missionaries itself, SCGM primarily serves as a catalyst, trainer, connector, and resource hub for churches, mission agencies, and Christians in Singapore. SCGM also seeks to strengthen the global missions movement by connecting and serving churches and mission leaders across nations, especially in the Majority World (Asia, Africa, Latin America, and other non-Western regions), in this season.",
   "causes": [],
   "city": null,
   "country": null,
   "banner": null,
   "logo": null
  }
 ],
 "projectCauseCounts": {
  "ONGOING": [
   {
    "causeName": "COMMUNITY",
    "projectCount": 5
   },
   {
    "causeName": "CHILDREN",
    "projectCount": 4
   },
   {
    "causeName": "EDUCATION",
    "projectCount": 3
   },
   {
    "causeName": "DISCIPLESHIP",
    "projectCount": 2
   },
   {
    "causeName": "MISSIONS_EVANGELISM",
    "projectCount": 2
   },
   {
    "causeName": "ARTS",
    "projectCount": 1
   },
   {
    "causeName": "ENVIRONMENT",
    "projectCount": 1
   },
   {
    "causeName": "FAMILIES",
    "projectCount": 1
   },
   {
    "causeName": "HUMANITARIAN",
    "projectCount": 1
   },
   {
    "causeName": "LEGACY",
    "projectCount": 1
   },
   {
    "causeName": "MARRIAGE_FAMILY",
    "projectCount": 1
   },
   {
    "causeName": "MENTALHEALTH",
    "projectCount": 1
   },
   {
    "causeName": "POVERTY",
    "projectCount": 1
   }
  ],
  "COMPLETED": [
   {
    "causeName": "COMMUNITY",
    "projectCount": 21
   },
   {
    "causeName": "EDUCATION",
    "projectCount": 2
   },
   {
    "causeName": "HEALTHCARE",
    "projectCount": 2
   },
   {
    "causeName": "HUMANITARIAN",
    "projectCount": 2
   },
   {
    "causeName": "ARTS",
    "projectCount": 1
   },
   {
    "causeName": "CHILDREN",
    "projectCount": 1
   },
   {
    "causeName": "FOODSECURITY",
    "projectCount": 1
   },
   {
    "causeName": "LEGACY",
    "projectCount": 1
   },
   {
    "causeName": "MENTALHEALTH",
    "projectCount": 1
   },
   {
    "causeName": "MISSIONS_EVANGELISM",
    "projectCount": 1
   }
  ]
 },
 "orgCauseCounts": [
  {
   "causeName": "MISSIONS_EVANGELISM",
   "projectCount": 14
  },
  {
   "causeName": "DISCIPLESHIP",
   "projectCount": 11
  },
  {
   "causeName": "CHILDREN",
   "projectCount": 9
  },
  {
   "causeName": "COMMUNITY",
   "projectCount": 9
  },
  {
   "causeName": "FAMILIES",
   "projectCount": 8
  },
  {
   "causeName": "HUMANITARIAN",
   "projectCount": 6
  },
  {
   "causeName": "EDUCATION",
   "projectCount": 5
  },
  {
   "causeName": "WORSHIP_PRAYER",
   "projectCount": 4
  },
  {
   "causeName": "ENVIRONMENT",
   "projectCount": 3
  },
  {
   "causeName": "MARRIAGE_FAMILY",
   "projectCount": 2
  },
  {
   "causeName": "MENTALHEALTH",
   "projectCount": 2
  },
  {
   "causeName": "POVERTY",
   "projectCount": 2
  },
  {
   "causeName": "ARTS",
   "projectCount": 1
  },
  {
   "causeName": "HEALTHCARE",
   "projectCount": 1
  },
  {
   "causeName": "MARKETPLACE_INNOVATION",
   "projectCount": 1
  },
  {
   "causeName": "SPORTS",
   "projectCount": 1
  }
 ],
 "orgIdsByCause": {
  "MISSIONS_EVANGELISM": [
   803,
   152,
   202,
   552,
   413,
   66,
   203,
   452,
   252,
   574,
   455,
   80,
   103,
   458
  ],
  "DISCIPLESHIP": [
   803,
   71,
   66,
   203,
   452,
   252,
   455,
   54,
   80,
   103,
   81
  ],
  "CHILDREN": [
   702,
   653,
   854,
   412,
   71,
   413,
   853,
   54,
   855
  ],
  "COMMUNITY": [
   702,
   152,
   412,
   202,
   574,
   853,
   855,
   103,
   81
  ],
  "FAMILIES": [
   803,
   702,
   352,
   402,
   854,
   55,
   853,
   855
  ],
  "HUMANITARIAN": [
   352,
   552,
   203,
   252,
   574,
   80
  ],
  "EDUCATION": [
   653,
   412,
   652,
   413,
   81
  ],
  "WORSHIP_PRAYER": [
   152,
   202,
   552,
   66
  ],
  "ENVIRONMENT": [
   752,
   55,
   455
  ],
  "MARRIAGE_FAMILY": [
   854,
   71
  ],
  "MENTALHEALTH": [
   352,
   652
  ],
  "POVERTY": [
   652,
   55
  ],
  "ARTS": [
   54
  ],
  "HEALTHCARE": [
   402
  ],
  "MARKETPLACE_INNOVATION": [
   452
  ],
  "SPORTS": [
   653
  ]
 },
 "orgIdsByCountry": {
  "SG": {
   "name": "Singapore",
   "ids": [
    803,
    752,
    702,
    152,
    402,
    854,
    412,
    652,
    552,
    71,
    413,
    55,
    66,
    203,
    452,
    455,
    853,
    54,
    855,
    458
   ]
  },
  "KH": {
   "name": "Cambodia",
   "ids": [
    80
   ]
  },
  "US": {
   "name": "United States",
   "ids": [
    103,
    81
   ]
  },
  "NP": {
   "name": "Nepal",
   "ids": [
    574
   ]
  },
  "LB": {
   "name": "Lebanon",
   "ids": [
    252
   ]
  },
  "MY": {
   "name": "Malaysia",
   "ids": [
    653
   ]
  }
 }
};
