/* ============================================================
   Wina Bwangu Web App - Client-Side Prototype
   Assignment Logbook Exercise 2

   Everything the app does lives in this one file, in sections:

     1. Reference data from the case study
     2. The 308 transactions from Appendix 1
    2b. Agent accounts, signing in and signing up
     3. Small helper functions
     4. Toast messages and error messages
     5. Filling the dropdowns and reference tables
     6. Tab navigation
     7. The capture form reacting to the user
     8. Validation
     9. Saving a transaction
    10. The register table
    11. The dashboard
    12. Starting everything up

   The file runs top to bottom when the page loads. Sections 1
   to 11 only DEFINE things; section 12 is what actually runs.
   ============================================================ */


/* ============================================================
   SECTION 1 - REFERENCE DATA FROM THE CASE STUDY

   These three objects are the ERD from Logbook 1 written as
   JavaScript. Keeping them here means the booth list, the rates
   and the limits exist in exactly one place.
   ============================================================ */

/* Zambian standard VAT. The case study asks for "amount after
   tax" but never states a rate, so this is an assumption - and
   it is applied to the COMMISSION the company earns, not to the
   customer's money, because the customer's money is not income.

   It is a named constant so changing it is a one-line edit. */
const TAX_RATE = 0.16;


/* Table 1 of the case study: which location each booth stands at.
   Stored as an object so LOCATIONS["Wina3"] answers instantly. */
const LOCATIONS = {
  Wina1: "Lusaka CPD",
  Wina2: "Libala",
  Wina3: "Kabwata",
  Wina4: "Mandevu",
  Wina5: "Woodlands",
  Wina6: "Matero East"
};


/* Table 2: each service, its monthly credit limit, and how much
   the company earns per kwacha transacted. */
const SERVICES = {
  "Airtel Money": { limit: 350000, rate: 0.05  },
  "MTN Money":    { limit: 160000, rate: 0.06  },
  "Zamtel Money": { limit: 70000,  rate: 0.045 },
  "Zanaco":       { limit: 80000,  rate: 0.035 },
  "FNB":          { limit: 80000,  rate: 0.04  }
};


/* Which services each booth actually offers.

   This is the BOOTH_SERVICE bridge table from the ERD. It is the
   single reason the service dropdown can be filtered by booth
   with a lookup instead of six hard-coded if-statements. */
const OFFERINGS = {
  Wina1: ["Airtel Money", "MTN Money", "Zamtel Money", "Zanaco", "FNB"],
  Wina2: ["Airtel Money", "MTN Money", "Zamtel Money", "FNB"],
  Wina3: ["Airtel Money", "MTN Money", "Zamtel Money", "Zanaco", "FNB"],
  Wina4: ["Airtel Money", "MTN Money", "Zamtel Money"],
  Wina5: ["Airtel Money", "MTN Money", "Zanaco", "FNB"],
  Wina6: ["Airtel Money", "MTN Money", "Zamtel Money"]
};


/* ============================================================
   SECTION 2 - THE 308 TRANSACTIONS FROM APPENDIX 1

   Only four pieces of information are stored per transaction.
   The location and the rate are NOT stored, because they can
   always be looked up from the booth and the service. Storing
   them as well would mean the same fact lives in two places,
   and two places can disagree.
   ============================================================ */
const TRANSACTIONS = [
  { id: "WB0000001", booth: "Wina1", service: "Airtel Money", amount: 964 },
  { id: "WB0000002", booth: "Wina1", service: "MTN Money",    amount: 220 },
  { id: "WB0000003", booth: "Wina2", service: "MTN Money",    amount: 582 },
  { id: "WB0000004", booth: "Wina3", service: "Zamtel Money", amount: 349 },
  { id: "WB0000005", booth: "Wina4", service: "Airtel Money", amount: 328 },
  { id: "WB0000006", booth: "Wina3", service: "MTN Money",    amount: 192 },
  { id: "WB0000007", booth: "Wina3", service: "Zanaco",       amount: 1519 },
  { id: "WB0000008", booth: "Wina4", service: "Zamtel Money", amount: 1113 },
  { id: "WB0000009", booth: "Wina1", service: "FNB",          amount: 1999 },
  { id: "WB0000010", booth: "Wina3", service: "Airtel Money", amount: 3810 },
  { id: "WB0000011", booth: "Wina6", service: "Zamtel Money", amount: 3270 },
  { id: "WB0000012", booth: "Wina3", service: "Zanaco",       amount: 1092 },
  { id: "WB0000013", booth: "Wina2", service: "Airtel Money", amount: 1056 },
  { id: "WB0000014", booth: "Wina3", service: "Airtel Money", amount: 509 },
  { id: "WB0000015", booth: "Wina5", service: "FNB",          amount: 34 },
  { id: "WB0000016", booth: "Wina2", service: "MTN Money",    amount: 1658 },
  { id: "WB0000017", booth: "Wina5", service: "Zamtel Money", amount: 2167 },
  { id: "WB0000018", booth: "Wina3", service: "Airtel Money", amount: 2594 },
  { id: "WB0000019", booth: "Wina4", service: "Airtel Money", amount: 3656 },
  { id: "WB0000020", booth: "Wina3", service: "Airtel Money", amount: 4030 },
  { id: "WB0000021", booth: "Wina3", service: "Zanaco",       amount: 989 },
  { id: "WB0000022", booth: "Wina3", service: "Airtel Money", amount: 4081 },
  { id: "WB0000023", booth: "Wina4", service: "Airtel Money", amount: 925 },
  { id: "WB0000024", booth: "Wina2", service: "MTN Money",    amount: 2312 },
  { id: "WB0000025", booth: "Wina3", service: "Zanaco",       amount: 3280 },
  { id: "WB0000026", booth: "Wina4", service: "Airtel Money", amount: 90 },
  { id: "WB0000027", booth: "Wina5", service: "FNB",          amount: 2556 },
  { id: "WB0000028", booth: "Wina3", service: "Zanaco",       amount: 673 },
  { id: "WB0000029", booth: "Wina4", service: "MTN Money",    amount: 4185 },
  { id: "WB0000030", booth: "Wina1", service: "Zanaco",       amount: 412 },
  { id: "WB0000031", booth: "Wina1", service: "MTN Money",    amount: 310 },
  { id: "WB0000032", booth: "Wina2", service: "MTN Money",    amount: 4248 },
  { id: "WB0000033", booth: "Wina3", service: "Airtel Money", amount: 4105 },
  { id: "WB0000034", booth: "Wina4", service: "Airtel Money", amount: 1147 },
  { id: "WB0000035", booth: "Wina3", service: "Zamtel Money", amount: 1815 },
  { id: "WB0000036", booth: "Wina3", service: "Zanaco",       amount: 1653 },
  { id: "WB0000037", booth: "Wina4", service: "Airtel Money", amount: 1045 },
  { id: "WB0000038", booth: "Wina1", service: "FNB",          amount: 4364 },
  { id: "WB0000039", booth: "Wina3", service: "MTN Money",    amount: 2822 },
  { id: "WB0000040", booth: "Wina6", service: "Airtel Money", amount: 2046 },
  { id: "WB0000041", booth: "Wina3", service: "Zamtel Money", amount: 1985 },
  { id: "WB0000042", booth: "Wina2", service: "MTN Money",    amount: 3023 },
  { id: "WB0000043", booth: "Wina3", service: "Airtel Money", amount: 3728 },
  { id: "WB0000044", booth: "Wina5", service: "MTN Money",    amount: 58 },
  { id: "WB0000045", booth: "Wina2", service: "Airtel Money", amount: 2744 },
  { id: "WB0000046", booth: "Wina5", service: "FNB",          amount: 1654 },
  { id: "WB0000047", booth: "Wina3", service: "Airtel Money", amount: 1331 },
  { id: "WB0000048", booth: "Wina4", service: "Airtel Money", amount: 801 },
  { id: "WB0000049", booth: "Wina3", service: "MTN Money",    amount: 967 },
  { id: "WB0000050", booth: "Wina3", service: "MTN Money",    amount: 1988 },
  { id: "WB0000051", booth: "Wina3", service: "Airtel Money", amount: 3646 },
  { id: "WB0000052", booth: "Wina4", service: "Airtel Money", amount: 54 },
  { id: "WB0000053", booth: "Wina2", service: "Zamtel Money", amount: 2121 },
  { id: "WB0000054", booth: "Wina3", service: "Zanaco",       amount: 564 },
  { id: "WB0000055", booth: "Wina4", service: "Airtel Money", amount: 1011 },
  { id: "WB0000056", booth: "Wina5", service: "FNB",          amount: 2950 },
  { id: "WB0000057", booth: "Wina3", service: "Zanaco",       amount: 57 },
  { id: "WB0000058", booth: "Wina4", service: "Airtel Money", amount: 2382 },
  { id: "WB0000059", booth: "Wina1", service: "MTN Money",    amount: 349 },
  { id: "WB0000060", booth: "Wina1", service: "Airtel Money", amount: 2479 },
  { id: "WB0000061", booth: "Wina2", service: "Airtel Money", amount: 1537 },
  { id: "WB0000062", booth: "Wina3", service: "Zamtel Money", amount: 2802 },
  { id: "WB0000063", booth: "Wina4", service: "Airtel Money", amount: 1290 },
  { id: "WB0000064", booth: "Wina3", service: "MTN Money",    amount: 4331 },
  { id: "WB0000065", booth: "Wina3", service: "Zanaco",       amount: 1338 },
  { id: "WB0000066", booth: "Wina4", service: "Airtel Money", amount: 1477 },
  { id: "WB0000067", booth: "Wina1", service: "Airtel Money", amount: 3430 },
  { id: "WB0000068", booth: "Wina3", service: "MTN Money",    amount: 451 },
  { id: "WB0000069", booth: "Wina6", service: "Airtel Money", amount: 80 },
  { id: "WB0000070", booth: "Wina3", service: "Zanaco",       amount: 2002 },
  { id: "WB0000071", booth: "Wina2", service: "Airtel Money", amount: 3235 },
  { id: "WB0000072", booth: "Wina3", service: "MTN Money",    amount: 4156 },
  { id: "WB0000073", booth: "Wina5", service: "Airtel Money", amount: 22 },
  { id: "WB0000074", booth: "Wina2", service: "Airtel Money", amount: 2156 },
  { id: "WB0000075", booth: "Wina5", service: "MTN Money",    amount: 2267 },
  { id: "WB0000076", booth: "Wina3", service: "Zamtel Money", amount: 2419 },
  { id: "WB0000077", booth: "Wina4", service: "Airtel Money", amount: 1691 },
  { id: "WB0000078", booth: "Wina3", service: "Airtel Money", amount: 2736 },
  { id: "WB0000079", booth: "Wina3", service: "MTN Money",    amount: 4282 },
  { id: "WB0000080", booth: "Wina3", service: "Zamtel Money", amount: 2331 },
  { id: "WB0000081", booth: "Wina4", service: "Airtel Money", amount: 1405 },
  { id: "WB0000082", booth: "Wina2", service: "Airtel Money", amount: 945 },
  { id: "WB0000083", booth: "Wina3", service: "Zanaco",       amount: 688 },
  { id: "WB0000084", booth: "Wina4", service: "Airtel Money", amount: 189 },
  { id: "WB0000085", booth: "Wina5", service: "FNB",          amount: 3787 },
  { id: "WB0000086", booth: "Wina3", service: "Zanaco",       amount: 3407 },
  { id: "WB0000087", booth: "Wina4", service: "Airtel Money", amount: 1105 },
  { id: "WB0000088", booth: "Wina6", service: "Airtel Money", amount: 174 },
  { id: "WB0000089", booth: "Wina2", service: "MTN Money",    amount: 1440 },
  { id: "WB0000090", booth: "Wina6", service: "Airtel Money", amount: 3344 },
  { id: "WB0000091", booth: "Wina2", service: "Airtel Money", amount: 2676 },
  { id: "WB0000092", booth: "Wina2", service: "Airtel Money", amount: 812 },
  { id: "WB0000093", booth: "Wina3", service: "Zanaco",       amount: 4224 },
  { id: "WB0000094", booth: "Wina3", service: "Airtel Money", amount: 592 },
  { id: "WB0000095", booth: "Wina3", service: "Airtel Money", amount: 1662 },
  { id: "WB0000096", booth: "Wina2", service: "Airtel Money", amount: 1915 },
  { id: "WB0000097", booth: "Wina3", service: "Airtel Money", amount: 1866 },
  { id: "WB0000098", booth: "Wina6", service: "MTN Money",    amount: 4320 },
  { id: "WB0000099", booth: "Wina2", service: "Airtel Money", amount: 228 },
  { id: "WB0000100", booth: "Wina6", service: "Airtel Money", amount: 3318 },
  { id: "WB0000101", booth: "Wina2", service: "Airtel Money", amount: 3615 },
  { id: "WB0000102", booth: "Wina2", service: "Airtel Money", amount: 4156 },
  { id: "WB0000103", booth: "Wina3", service: "Zamtel Money", amount: 1401 },
  { id: "WB0000104", booth: "Wina3", service: "Airtel Money", amount: 2014 },
  { id: "WB0000105", booth: "Wina3", service: "MTN Money",    amount: 3475 },
  { id: "WB0000106", booth: "Wina2", service: "MTN Money",    amount: 2452 },
  { id: "WB0000107", booth: "Wina3", service: "Zanaco",       amount: 1720 },
  { id: "WB0000108", booth: "Wina2", service: "Airtel Money", amount: 118 },
  { id: "WB0000109", booth: "Wina3", service: "MTN Money",    amount: 779 },
  { id: "WB0000110", booth: "Wina4", service: "Airtel Money", amount: 1623 },
  { id: "WB0000111", booth: "Wina3", service: "Airtel Money", amount: 2679 },
  { id: "WB0000112", booth: "Wina3", service: "Zanaco",       amount: 1976 },
  { id: "WB0000113", booth: "Wina4", service: "Airtel Money", amount: 974 },
  { id: "WB0000114", booth: "Wina1", service: "Airtel Money", amount: 2911 },
  { id: "WB0000115", booth: "Wina3", service: "Zanaco",       amount: 279 },
  { id: "WB0000116", booth: "Wina6", service: "Airtel Money", amount: 3646 },
  { id: "WB0000117", booth: "Wina3", service: "MTN Money",    amount: 855 },
  { id: "WB0000118", booth: "Wina2", service: "Airtel Money", amount: 1412 },
  { id: "WB0000119", booth: "Wina3", service: "Airtel Money", amount: 2137 },
  { id: "WB0000120", booth: "Wina5", service: "FNB",          amount: 1800 },
  { id: "WB0000121", booth: "Wina2", service: "Airtel Money", amount: 1219 },
  { id: "WB0000122", booth: "Wina5", service: "FNB",          amount: 3582 },
  { id: "WB0000123", booth: "Wina3", service: "Airtel Money", amount: 760 },
  { id: "WB0000124", booth: "Wina4", service: "MTN Money",    amount: 2308 },
  { id: "WB0000125", booth: "Wina1", service: "Zamtel Money", amount: 1941 },
  { id: "WB0000126", booth: "Wina3", service: "Airtel Money", amount: 2068 },
  { id: "WB0000127", booth: "Wina6", service: "MTN Money",    amount: 4242 },
  { id: "WB0000128", booth: "Wina3", service: "Airtel Money", amount: 2587 },
  { id: "WB0000129", booth: "Wina2", service: "Zamtel Money", amount: 4196 },
  { id: "WB0000130", booth: "Wina3", service: "Airtel Money", amount: 1463 },
  { id: "WB0000131", booth: "Wina5", service: "FNB",          amount: 2199 },
  { id: "WB0000132", booth: "Wina2", service: "Airtel Money", amount: 2956 },
  { id: "WB0000133", booth: "Wina5", service: "FNB",          amount: 1663 },
  { id: "WB0000134", booth: "Wina3", service: "Airtel Money", amount: 2525 },
  { id: "WB0000135", booth: "Wina4", service: "Airtel Money", amount: 4404 },
  { id: "WB0000136", booth: "Wina3", service: "MTN Money",    amount: 1012 },
  { id: "WB0000137", booth: "Wina3", service: "Airtel Money", amount: 69 },
  { id: "WB0000138", booth: "Wina3", service: "Airtel Money", amount: 4241 },
  { id: "WB0000139", booth: "Wina4", service: "MTN Money",    amount: 3379 },
  { id: "WB0000140", booth: "Wina2", service: "MTN Money",    amount: 3255 },
  { id: "WB0000141", booth: "Wina3", service: "Zanaco",       amount: 1705 },
  { id: "WB0000142", booth: "Wina4", service: "Airtel Money", amount: 1039 },
  { id: "WB0000143", booth: "Wina5", service: "FNB",          amount: 254 },
  { id: "WB0000144", booth: "Wina3", service: "MTN Money",    amount: 870 },
  { id: "WB0000145", booth: "Wina4", service: "MTN Money",    amount: 772 },
  { id: "WB0000146", booth: "Wina1", service: "Zamtel Money", amount: 1791 },
  { id: "WB0000147", booth: "Wina3", service: "Airtel Money", amount: 3320 },
  { id: "WB0000148", booth: "Wina4", service: "Airtel Money", amount: 4185 },
  { id: "WB0000149", booth: "Wina1", service: "MTN Money",    amount: 100 },
  { id: "WB0000150", booth: "Wina3", service: "MTN Money",    amount: 3794 },
  { id: "WB0000151", booth: "Wina6", service: "Airtel Money", amount: 498 },
  { id: "WB0000152", booth: "Wina3", service: "Airtel Money", amount: 2566 },
  { id: "WB0000153", booth: "Wina2", service: "Airtel Money", amount: 4459 },
  { id: "WB0000154", booth: "Wina3", service: "Airtel Money", amount: 3916 },
  { id: "WB0000155", booth: "Wina5", service: "FNB",          amount: 528 },
  { id: "WB0000156", booth: "Wina2", service: "FNB",          amount: 2067 },
  { id: "WB0000157", booth: "Wina5", service: "FNB",          amount: 1119 },
  { id: "WB0000158", booth: "Wina3", service: "Airtel Money", amount: 1209 },
  { id: "WB0000159", booth: "Wina4", service: "Airtel Money", amount: 1950 },
  { id: "WB0000160", booth: "Wina3", service: "MTN Money",    amount: 1268 },
  { id: "WB0000161", booth: "Wina3", service: "Zanaco",       amount: 1066 },
  { id: "WB0000162", booth: "Wina3", service: "Airtel Money", amount: 4419 },
  { id: "WB0000163", booth: "Wina4", service: "Airtel Money", amount: 2065 },
  { id: "WB0000164", booth: "Wina2", service: "FNB",          amount: 2663 },
  { id: "WB0000165", booth: "Wina3", service: "Airtel Money", amount: 2075 },
  { id: "WB0000166", booth: "Wina4", service: "Zamtel Money", amount: 3284 },
  { id: "WB0000167", booth: "Wina5", service: "Airtel Money", amount: 425 },
  { id: "WB0000168", booth: "Wina3", service: "Zanaco",       amount: 1856 },
  { id: "WB0000169", booth: "Wina4", service: "Airtel Money", amount: 405 },
  { id: "WB0000170", booth: "Wina1", service: "FNB",          amount: 608 },
  { id: "WB0000171", booth: "Wina1", service: "Zamtel Money", amount: 4143 },
  { id: "WB0000172", booth: "Wina3", service: "Airtel Money", amount: 681 },
  { id: "WB0000173", booth: "Wina6", service: "MTN Money",    amount: 4405 },
  { id: "WB0000174", booth: "Wina3", service: "Airtel Money", amount: 3980 },
  { id: "WB0000175", booth: "Wina2", service: "Zamtel Money", amount: 2510 },
  { id: "WB0000176", booth: "Wina3", service: "Airtel Money", amount: 2807 },
  { id: "WB0000177", booth: "Wina5", service: "FNB",          amount: 474 },
  { id: "WB0000178", booth: "Wina2", service: "Airtel Money", amount: 75 },
  { id: "WB0000179", booth: "Wina5", service: "FNB",          amount: 2581 },
  { id: "WB0000180", booth: "Wina3", service: "Airtel Money", amount: 3938 },
  { id: "WB0000181", booth: "Wina4", service: "Airtel Money", amount: 3419 },
  { id: "WB0000182", booth: "Wina3", service: "MTN Money",    amount: 1047 },
  { id: "WB0000183", booth: "Wina3", service: "Airtel Money", amount: 205 },
  { id: "WB0000184", booth: "Wina3", service: "Airtel Money", amount: 495 },
  { id: "WB0000185", booth: "Wina4", service: "MTN Money",    amount: 3107 },
  { id: "WB0000186", booth: "Wina2", service: "MTN Money",    amount: 2597 },
  { id: "WB0000187", booth: "Wina3", service: "Zanaco",       amount: 3049 },
  { id: "WB0000188", booth: "Wina4", service: "Airtel Money", amount: 2713 },
  { id: "WB0000189", booth: "Wina5", service: "FNB",          amount: 1727 },
  { id: "WB0000190", booth: "Wina3", service: "MTN Money",    amount: 2060 },
  { id: "WB0000191", booth: "Wina4", service: "MTN Money",    amount: 268 },
  { id: "WB0000192", booth: "Wina1", service: "Zamtel Money", amount: 2327 },
  { id: "WB0000193", booth: "Wina3", service: "Airtel Money", amount: 3027 },
  { id: "WB0000194", booth: "Wina4", service: "Airtel Money", amount: 897 },
  { id: "WB0000195", booth: "Wina1", service: "MTN Money",    amount: 2275 },
  { id: "WB0000196", booth: "Wina3", service: "MTN Money",    amount: 1246 },
  { id: "WB0000197", booth: "Wina6", service: "Airtel Money", amount: 2768 },
  { id: "WB0000198", booth: "Wina3", service: "Airtel Money", amount: 3082 },
  { id: "WB0000199", booth: "Wina2", service: "Airtel Money", amount: 4307 },
  { id: "WB0000200", booth: "Wina3", service: "Airtel Money", amount: 3664 },
  { id: "WB0000201", booth: "Wina5", service: "FNB",          amount: 3274 },
  { id: "WB0000202", booth: "Wina2", service: "FNB",          amount: 2854 },
  { id: "WB0000203", booth: "Wina5", service: "FNB",          amount: 1253 },
  { id: "WB0000204", booth: "Wina3", service: "Airtel Money", amount: 812 },
  { id: "WB0000205", booth: "Wina4", service: "Airtel Money", amount: 962 },
  { id: "WB0000206", booth: "Wina3", service: "MTN Money",    amount: 2219 },
  { id: "WB0000207", booth: "Wina3", service: "Zanaco",       amount: 4407 },
  { id: "WB0000208", booth: "Wina3", service: "Airtel Money", amount: 3825 },
  { id: "WB0000209", booth: "Wina4", service: "Airtel Money", amount: 2162 },
  { id: "WB0000210", booth: "Wina2", service: "FNB",          amount: 883 },
  { id: "WB0000211", booth: "Wina3", service: "Airtel Money", amount: 1506 },
  { id: "WB0000212", booth: "Wina4", service: "Zamtel Money", amount: 394 },
  { id: "WB0000213", booth: "Wina5", service: "Airtel Money", amount: 4272 },
  { id: "WB0000214", booth: "Wina3", service: "Zanaco",       amount: 4187 },
  { id: "WB0000215", booth: "Wina4", service: "Airtel Money", amount: 913 },
  { id: "WB0000216", booth: "Wina1", service: "FNB",          amount: 3651 },
  { id: "WB0000217", booth: "Wina1", service: "Zamtel Money", amount: 1000 },
  { id: "WB0000218", booth: "Wina3", service: "Airtel Money", amount: 839 },
  { id: "WB0000219", booth: "Wina6", service: "MTN Money",    amount: 1851 },
  { id: "WB0000220", booth: "Wina3", service: "Airtel Money", amount: 1341 },
  { id: "WB0000221", booth: "Wina2", service: "Zamtel Money", amount: 3150 },
  { id: "WB0000222", booth: "Wina3", service: "Airtel Money", amount: 3050 },
  { id: "WB0000223", booth: "Wina5", service: "FNB",          amount: 4489 },
  { id: "WB0000224", booth: "Wina2", service: "Airtel Money", amount: 3432 },
  { id: "WB0000225", booth: "Wina5", service: "FNB",          amount: 136 },
  { id: "WB0000226", booth: "Wina3", service: "Airtel Money", amount: 2318 },
  { id: "WB0000227", booth: "Wina4", service: "Airtel Money", amount: 4327 },
  { id: "WB0000228", booth: "Wina3", service: "MTN Money",    amount: 1653 },
  { id: "WB0000229", booth: "Wina3", service: "Airtel Money", amount: 20 },
  { id: "WB0000230", booth: "Wina3", service: "Airtel Money", amount: 1219 },
  { id: "WB0000231", booth: "Wina4", service: "MTN Money",    amount: 1508 },
  { id: "WB0000232", booth: "Wina2", service: "MTN Money",    amount: 1205 },
  { id: "WB0000233", booth: "Wina3", service: "Zanaco",       amount: 1589 },
  { id: "WB0000234", booth: "Wina4", service: "Airtel Money", amount: 1280 },
  { id: "WB0000235", booth: "Wina5", service: "FNB",          amount: 335 },
  { id: "WB0000236", booth: "Wina3", service: "MTN Money",    amount: 2268 },
  { id: "WB0000237", booth: "Wina4", service: "MTN Money",    amount: 2815 },
  { id: "WB0000238", booth: "Wina1", service: "Zamtel Money", amount: 4414 },
  { id: "WB0000239", booth: "Wina3", service: "Airtel Money", amount: 654 },
  { id: "WB0000240", booth: "Wina4", service: "Airtel Money", amount: 2180 },
  { id: "WB0000241", booth: "Wina1", service: "MTN Money",    amount: 2869 },
  { id: "WB0000242", booth: "Wina3", service: "MTN Money",    amount: 3757 },
  { id: "WB0000243", booth: "Wina6", service: "Airtel Money", amount: 2038 },
  { id: "WB0000244", booth: "Wina3", service: "Airtel Money", amount: 1344 },
  { id: "WB0000245", booth: "Wina2", service: "Airtel Money", amount: 526 },
  { id: "WB0000246", booth: "Wina3", service: "Airtel Money", amount: 192 },
  { id: "WB0000247", booth: "Wina5", service: "FNB",          amount: 866 },
  { id: "WB0000248", booth: "Wina2", service: "FNB",          amount: 3568 },
  { id: "WB0000249", booth: "Wina5", service: "FNB",          amount: 729 },
  { id: "WB0000250", booth: "Wina3", service: "Airtel Money", amount: 3331 },
  { id: "WB0000251", booth: "Wina4", service: "Airtel Money", amount: 336 },
  { id: "WB0000252", booth: "Wina3", service: "MTN Money",    amount: 976 },
  { id: "WB0000253", booth: "Wina3", service: "Zanaco",       amount: 89 },
  { id: "WB0000254", booth: "Wina3", service: "Airtel Money", amount: 630 },
  { id: "WB0000255", booth: "Wina4", service: "Airtel Money", amount: 3161 },
  { id: "WB0000256", booth: "Wina2", service: "FNB",          amount: 4200 },
  { id: "WB0000257", booth: "Wina3", service: "Airtel Money", amount: 3887 },
  { id: "WB0000258", booth: "Wina4", service: "Zamtel Money", amount: 4421 },
  { id: "WB0000259", booth: "Wina5", service: "Airtel Money", amount: 1863 },
  { id: "WB0000260", booth: "Wina3", service: "Zanaco",       amount: 2465 },
  { id: "WB0000261", booth: "Wina4", service: "Airtel Money", amount: 3775 },
  { id: "WB0000262", booth: "Wina1", service: "FNB",          amount: 2897 },
  { id: "WB0000263", booth: "Wina1", service: "Zamtel Money", amount: 3994 },
  { id: "WB0000264", booth: "Wina3", service: "Airtel Money", amount: 586 },
  { id: "WB0000265", booth: "Wina6", service: "MTN Money",    amount: 2562 },
  { id: "WB0000266", booth: "Wina3", service: "Airtel Money", amount: 3867 },
  { id: "WB0000267", booth: "Wina2", service: "Zamtel Money", amount: 4208 },
  { id: "WB0000268", booth: "Wina3", service: "Airtel Money", amount: 4471 },
  { id: "WB0000269", booth: "Wina5", service: "FNB",          amount: 303 },
  { id: "WB0000270", booth: "Wina2", service: "Airtel Money", amount: 4261 },
  { id: "WB0000271", booth: "Wina5", service: "FNB",          amount: 1122 },
  { id: "WB0000272", booth: "Wina3", service: "Airtel Money", amount: 1396 },
  { id: "WB0000273", booth: "Wina4", service: "Airtel Money", amount: 905 },
  { id: "WB0000274", booth: "Wina3", service: "MTN Money",    amount: 4002 },
  { id: "WB0000275", booth: "Wina3", service: "Airtel Money", amount: 1591 },
  { id: "WB0000276", booth: "Wina3", service: "Airtel Money", amount: 3353 },
  { id: "WB0000277", booth: "Wina4", service: "MTN Money",    amount: 3364 },
  { id: "WB0000278", booth: "Wina2", service: "MTN Money",    amount: 4129 },
  { id: "WB0000279", booth: "Wina3", service: "Zanaco",       amount: 1003 },
  { id: "WB0000280", booth: "Wina4", service: "Airtel Money", amount: 2475 },
  { id: "WB0000281", booth: "Wina5", service: "FNB",          amount: 3597 },
  { id: "WB0000282", booth: "Wina3", service: "MTN Money",    amount: 1659 },
  { id: "WB0000283", booth: "Wina4", service: "MTN Money",    amount: 4163 },
  { id: "WB0000284", booth: "Wina1", service: "Zamtel Money", amount: 487 },
  { id: "WB0000285", booth: "Wina3", service: "Airtel Money", amount: 3790 },
  { id: "WB0000286", booth: "Wina4", service: "Airtel Money", amount: 2186 },
  { id: "WB0000287", booth: "Wina1", service: "MTN Money",    amount: 1894 },
  { id: "WB0000288", booth: "Wina3", service: "MTN Money",    amount: 1458 },
  { id: "WB0000289", booth: "Wina6", service: "Airtel Money", amount: 875 },
  { id: "WB0000290", booth: "Wina3", service: "Airtel Money", amount: 189 },
  { id: "WB0000291", booth: "Wina2", service: "Airtel Money", amount: 4479 },
  { id: "WB0000292", booth: "Wina3", service: "Airtel Money", amount: 3733 },
  { id: "WB0000293", booth: "Wina5", service: "FNB",          amount: 640 },
  { id: "WB0000294", booth: "Wina2", service: "FNB",          amount: 413 },
  { id: "WB0000295", booth: "Wina5", service: "FNB",          amount: 880 },
  { id: "WB0000296", booth: "Wina3", service: "Airtel Money", amount: 2921 },
  { id: "WB0000297", booth: "Wina4", service: "Airtel Money", amount: 3428 },
  { id: "WB0000298", booth: "Wina3", service: "MTN Money",    amount: 4103 },
  { id: "WB0000299", booth: "Wina3", service: "Zanaco",       amount: 2610 },
  { id: "WB0000300", booth: "Wina3", service: "Airtel Money", amount: 3813 },
  { id: "WB0000301", booth: "Wina4", service: "Airtel Money", amount: 1899 },
  { id: "WB0000302", booth: "Wina2", service: "FNB",          amount: 1284 },
  { id: "WB0000303", booth: "Wina3", service: "Airtel Money", amount: 2928 },
  { id: "WB0000304", booth: "Wina4", service: "Zamtel Money", amount: 301 },
  { id: "WB0000305", booth: "Wina5", service: "Airtel Money", amount: 3672 },
  { id: "WB0000306", booth: "Wina3", service: "Zanaco",       amount: 1542 },
  { id: "WB0000307", booth: "Wina4", service: "Airtel Money", amount: 2001 },
  { id: "WB0000308", booth: "Wina1", service: "FNB",          amount: 3166 }
];



/* ============================================================
   SECTION 2b - AGENT ACCOUNTS AND SIGNING IN

   Everything to do with the login screen lives here.

   IMPORTANT, and worth saying in the write-up: all of this runs
   in the browser, in a file anyone can read with View Source.
   It demonstrates the sign-in FLOW; it is not security. Real
   authentication belongs on the server, where the user can
   neither read the credentials nor bypass the check. That is
   one of the clearest reasons Exercise 3 exists.
   ============================================================ */

/* The agents the company issued credentials to. */
const ISSUED_AGENTS = [
  { username: "amal",    password: "wina2026",    name: "Amal Mohamed Ali", booth: "Wina1" },
  { username: "chanda",  password: "libala21",    name: "Chanda Mulenga",   booth: "Wina2" },
  { username: "mwila",   password: "kabwata21",   name: "Mwila Phiri",      booth: "Wina3" },
  { username: "bwalya",  password: "mandevu21",   name: "Bwalya Zulu",      booth: "Wina4" },
  { username: "natasha", password: "woodlands21", name: "Natasha Banda",    booth: "Wina5" },
  { username: "kelvin",  password: "matero21",    name: "Kelvin Tembo",     booth: "Wina6" }
];

/* Where accounts created through sign-up are kept. */
const STORAGE_KEY = "winaAccounts";

/* Three wrong passwords and the button locks. */
const MAX_ATTEMPTS = 3;
let attemptsLeft = MAX_ATTEMPTS;

/* Who is signed in right now. Set by signIn(). */
let currentAgent = null;


/* Turns a password into a short scrambled string.

   This is NOT real hashing. It is reversible by anyone who
   reads this function, which is sitting right here in a file
   the browser downloads. Real systems use bcrypt or argon2 on
   the SERVER. This only keeps the stored value from being the
   password in plain sight. */
function scramble(password) {
  let value = 0;

  for (let i = 0; i < password.length; i++) {
    /* a common simple string hash: shift, subtract, add the
       character code, then force it back to a 32-bit integer */
    value = ((value << 5) - value) + password.charCodeAt(i);
    value = value & value;
  }

  return "s" + Math.abs(value).toString(36);
}


/* Reads the created accounts out of localStorage.

   Wrapped in try/catch because localStorage throws in private
   browsing mode, and JSON.parse throws if the stored text is
   damaged. Either way we return an empty list rather than
   crashing the whole page. */
function loadAccounts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}


/* Adds one account and saves the list back. Returns true if
   it worked, false if storage refused. */
function saveAccount(account) {
  const accounts = loadAccounts();
  accounts.push(account);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
    return true;
  } catch (error) {
    return false;
  }
}


/* Is this username already taken, by an issued agent or a
   previously created account? */
function usernameExists(username) {
  const taken = username.toLowerCase();

  const inIssued = ISSUED_AGENTS.some(function (a) {
    return a.username === taken;
  });

  const inCreated = loadAccounts().some(function (a) {
    return a.username === taken;
  });

  return inIssued || inCreated;
}


/* Looks for a matching account in both places.
   Returns the agent object, or null if nothing matches.

   Note the two comparisons differ: issued agents store their
   password as typed, created accounts store the scrambled
   version, so the typed password is scrambled before comparing. */
function findAccount(username, password) {
  const name = username.toLowerCase();

  const issued = ISSUED_AGENTS.find(function (a) {
    return a.username === name && a.password === password;
  });

  if (issued) return issued;

  const created = loadAccounts().find(function (a) {
    return a.username === name && a.password === scramble(password);
  });

  return created || null;
}


/* ---------- switching between the two tabs ---------- */
function openAuthPane(which) {
  const showLogin = (which === "login");

  $("tabLogin").classList.toggle("active", showLogin);
  $("tabRegister").classList.toggle("active", !showLogin);

  $("loginForm").classList.toggle("active", showLogin);
  $("registerForm").classList.toggle("active", !showLogin);
}


/* ---------- signing in ---------- */
function signIn(event) {

  /* Stops the form doing its default thing, which is to reload
     the page. A reload would wipe everything and show the login
     screen again, which looks like the app is broken. */
  event.preventDefault();

  const username = $("loginUser").value.trim().toLowerCase();
  const password = $("loginPass").value;

  clearErrors();
  let ok = true;

  if (username === "") {
    showError("loginUser", "Enter your username.");
    ok = false;
  }

  if (password === "") {
    showError("loginPass", "Enter your password.");
    ok = false;
  }

  if (!ok) {
    toast("error", "Check your details", "Fill in both fields.");
    return;
  }

  const agent = findAccount(username, password);

  /* ---- wrong details ---- */
  if (!agent) {
    attemptsLeft = attemptsLeft - 1;

    if (attemptsLeft <= 0) {
      $("signInBtn").disabled = true;
      $("signInBtn").textContent = "Locked";
      toast("error", "Too many attempts", "Reload the page to try again.");
      return;
    }

    showError("loginPass", "Username or password is incorrect.");

    toast("warn", "Sign in failed",
          attemptsLeft + (attemptsLeft === 1 ? " attempt left." : " attempts left."));

    $("loginPass").value = "";
    $("loginPass").focus();
    return;
  }

  /* ---- correct: remember the agent and open the terminal ---- */
  currentAgent = agent;

  $("agentName").textContent =
    agent.name + " - " + agent.booth + " (" + LOCATIONS[agent.booth] + ")";

  $("welcomeMsg").textContent = "Welcome " + agent.name.split(" ")[0] + "!";
  $("avatar").textContent = agent.name.split(" ").filter(Boolean).slice(0, 2)
    .map(function (w) { return w[0].toUpperCase(); }).join("");

  $("authScreen").classList.add("hidden");      /* hide the login   */
  $("appScreen").classList.remove("hidden");    /* show the app     */

  /* Pre-select the agent's own booth. They work at one booth,
     so making them choose it every time would be pointless. */
  $("booth").value = agent.booth;
  onBoothChange();

  toast("info", "Welcome, " + agent.name.split(" ")[0],
        "Signed in to " + agent.booth + " - " + LOCATIONS[agent.booth] + ".");
}


/* ---------- signing out ---------- */
function signOut() {
  currentAgent = null;
  attemptsLeft = MAX_ATTEMPTS;

  $("appScreen").classList.add("hidden");
  $("authScreen").classList.remove("hidden");

  $("loginUser").value = "";
  $("loginPass").value = "";
  $("signInBtn").disabled = false;
  $("signInBtn").textContent = "Sign in";

  clearErrors();
  openAuthPane("login");

  toast("info", "Signed out", "The terminal is locked.");
}


/* ---------- password strength ---------- */

/* Scores a password from 0 to 4. One point for each thing it
   does well: decent length, good length, mixed case, a digit,
   a symbol. */
function strengthOf(password) {
  let score = 0;

  if (password.length >= 8)  score = score + 1;
  if (password.length >= 12) score = score + 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score = score + 1;
  if (/[0-9]/.test(password)) score = score + 1;
  if (/[^A-Za-z0-9]/.test(password)) score = score + 1;

  return Math.min(score, 4);
}


/* Updates the coloured strength bar as the user types. */
function showStrength() {
  const password = $("newPass").value;
  const bar = $("meterBar");

  if (password === "") {
    bar.style.width = "0%";
    bar.className = "";
    $("strengthHint").textContent = "Use letters, numbers and a symbol.";
    return;
  }

  const score = strengthOf(password);
  const labels  = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  const classes = ["danger", "danger", "warn", "", ""];

  bar.style.width = ((score + 1) / 5 * 100) + "%";
  bar.className = classes[score];
  $("strengthHint").textContent = labels[score] + " password.";
}


/* ---------- live username availability ---------- */
function checkUsername() {
  const name = $("newUser").value.trim().toLowerCase();
  const hint = $("userHint");

  $("field-newUser").classList.remove("invalid");

  if (name.length < 3) {
    hint.textContent = "";
    return;
  }

  if (usernameExists(name)) {
    hint.textContent = "That username is taken.";
    hint.className = "hint bad";
  } else {
    hint.textContent = name + " is available.";
    hint.className = "hint good";
  }
}


/* ---------- creating an account ---------- */
function createAccount(event) {
  event.preventDefault();

  const fullname = $("fullname").value.trim();
  const username = $("newUser").value.trim().toLowerCase();
  const booth    = $("newBooth").value;
  const password = $("newPass").value;
  const confirm  = $("confirm").value;

  clearErrors();
  let ok = true;

  /* --- full name: must be at least two words --- */
  if (fullname === "") {
    showError("fullname", "Enter your full name.");
    ok = false;
  } else if (fullname.split(" ").filter(Boolean).length < 2) {
    showError("fullname", "Enter both a first and last name.");
    ok = false;
  }

  /* --- username: length, allowed characters, not taken --- */
  if (username === "") {
    showError("newUser", "Choose a username.");
    ok = false;
  } else if (username.length < 3) {
    showError("newUser", "A username is at least 3 characters.");
    ok = false;
  } else if (!/^[a-z0-9]+$/.test(username)) {
    /* ^ start, [a-z0-9]+ one or more of these, $ end.
       So the WHOLE username must be lowercase letters or digits. */
    showError("newUser", "Use lowercase letters and numbers only.");
    ok = false;
  } else if (usernameExists(username)) {
    showError("newUser", "That username is already taken.");
    ok = false;
  }

  /* --- booth --- */
  if (booth === "") {
    showError("newBooth", "Select the booth you work at.");
    ok = false;
  }

  /* --- password: length and strength --- */
  if (password === "") {
    showError("newPass", "Choose a password.");
    ok = false;
  } else if (password.length < 8) {
    showError("newPass", "A password is at least 8 characters.");
    ok = false;
  } else if (strengthOf(password) < 2) {
    showError("newPass", "Too weak - add numbers or a symbol.");
    ok = false;
  }

  /* --- confirmation must match --- */
  if (confirm === "") {
    showError("confirm", "Type the password again.");
    ok = false;
  } else if (confirm !== password) {
    showError("confirm", "The two passwords do not match.");
    ok = false;
  }

  if (!ok) {
    toast("error", "Account not created",
          "Fix the highlighted fields and try again.");
    return;
  }

  /* All checks passed - save it */
  const saved = saveAccount({
    username: username,
    password: scramble(password),        /* never stored as typed */
    name: fullname,
    booth: booth,
    createdAt: new Date().toISOString()
  });

  if (!saved) {
    toast("error", "Could not save", "This browser is blocking local storage.");
    return;
  }

  toast("info", "Account created",
        fullname + " is registered to " + booth + " - " +
        LOCATIONS[booth] + ". Sign in below.");

  /* Clear the form, then switch to the sign-in tab with the new
     username already filled in, so they only type the password. */
  $("registerForm").reset();
  showStrength();
  $("userHint").textContent = "";

  setTimeout(function () {
    openAuthPane("login");
    $("loginUser").value = username;
    $("loginPass").focus();
  }, 1200);
}


/* Fills the booth dropdown on the sign-up form.
   Same LOCATIONS object as the main form uses. */
function fillAuthBooths() {
  for (const boothId in LOCATIONS) {
    $("newBooth").add(new Option(boothId + " - " + LOCATIONS[boothId], boothId));
  }
}


/* ============================================================
   SECTION 3 - SMALL HELPER FUNCTIONS

   Short functions used everywhere else. Each does one thing.
   ============================================================ */

/* A shortcut, so we write $("booth") instead of
   document.getElementById("booth") dozens of times. */
function $(id) {
  return document.getElementById(id);
}


/* Formats a number as money: 48.2 becomes "K48.20".
   toLocaleString adds the thousands separators. */
function money(n) {
  return "K" + Number(n).toLocaleString("en-ZM", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}


/* A plain number with separators, no currency symbol. */
function num(n) {
  return Number(n).toLocaleString("en-ZM");
}


/* The four calculations the case study asks for.
   Each takes a transaction object and returns one figure. */

function rateOf(tx) {
  return SERVICES[tx.service].rate;          // looked up, not stored
}

function locationOf(tx) {
  return LOCATIONS[tx.booth];                // looked up, not stored
}

function revenueOf(tx) {
  return tx.amount * rateOf(tx);             // what the company earns
}

function taxOf(tx) {
  return revenueOf(tx) * TAX_RATE;           // VAT on that commission
}

function netOf(tx) {
  return tx.amount - taxOf(tx);              // amount after tax
}


/* How much of a service's monthly limit has been used so far.

   filter() keeps only the transactions for this service.
   reduce() adds their amounts into a running total, starting at 0.

   This is CALCULATED every time rather than stored in a variable
   we keep adding to. Slightly slower, but it can never drift out
   of step with the actual list of transactions. */
function usedBy(service) {
  return TRANSACTIONS
    .filter(function (t) { return t.service === service; })
    .reduce(function (sum, t) { return sum + t.amount; }, 0);
}


/* How much credit is left on a service this month. */
function creditRemaining(service) {
  return SERVICES[service].limit - usedBy(service);
}


/* Works out the next transaction ID: WB0000308 gives WB0000309.

   slice(2) chops off the "WB" so parseInt can read the number.
   padStart(7, "0") pads it back to seven digits.

   The next ID is derived from the data rather than kept in a
   counter variable, so it stays correct however the list grew. */
function nextId() {
  var highest = 0;

  TRANSACTIONS.forEach(function (t) {
    var n = parseInt(t.id.slice(2), 10);
    if (n > highest) highest = n;
  });

  return "WB" + String(highest + 1).padStart(7, "0");
}


/* ============================================================
   SECTION 4 - FEEDBACK: TOASTS AND FIELD ERRORS

   Two different jobs, deliberately kept separate:
     - a field error says WHAT is wrong and WHERE
     - a toast says what just HAPPENED overall
   Using only one of the two leaves the user guessing.
   ============================================================ */

/* Shows a message in the corner that removes itself after 5s.

   kind is "info", "warn" or "error" - it only sets a CSS class,
   and the stylesheet decides what colour that is. */
function toast(kind, title, message) {
  var box = document.createElement("div");
  box.className = "toast " + kind;

  /* Built with createElement and textContent rather than
     innerHTML, so text can never be treated as HTML. */
  var strong = document.createElement("strong");
  strong.textContent = title;

  var span = document.createElement("span");
  span.textContent = message;

  box.appendChild(strong);
  box.appendChild(span);
  $("toasts").appendChild(box);

  /* setTimeout schedules the removal for 5 seconds later.
     Without this, toasts would pile up and cover the form. */
  setTimeout(function () { box.remove(); }, 5000);
}


/* Marks one field as invalid and writes its message.
   The "invalid" class turns the border red AND reveals the
   message - both are handled by the stylesheet. */
function showError(fieldName, message) {
  var wrapper = $("field-" + fieldName);
  wrapper.classList.add("invalid");
  wrapper.querySelector(".error").textContent = message;
}


/* Clears every field error before re-checking. */
function clearErrors() {
  var fields = document.querySelectorAll(".field");

  fields.forEach(function (f) {
    f.classList.remove("invalid");
  });
}


/* ============================================================
   SECTION 5 - FILLING THE DROPDOWNS AND REFERENCE TABLES

   Runs once at start-up. Everything here is built from the
   data in Section 1, never typed into the HTML, so adding a
   seventh booth means editing one object and nothing else.
   ============================================================ */
function fillReference() {

  /* ---- the booth dropdowns ---- */
  for (var boothId in LOCATIONS) {
    var label = boothId + " - " + LOCATIONS[boothId];

    /* new Option(text shown, value stored) */
    $("booth").add(new Option(label, boothId));
    $("filterBooth").add(new Option(label, boothId));
  }

  /* ---- the service filter dropdown ---- */
  for (var serviceName in SERVICES) {
    $("filterService").add(new Option(serviceName, serviceName));
  }

  /* ---- the booth network table ---- */
  var boothBody = $("boothTable").querySelector("tbody");

  for (var id in LOCATIONS) {
    var row = boothBody.insertRow();
    row.insertCell().textContent = id;
    row.insertCell().textContent = LOCATIONS[id];

    /* the services, each as a small rounded tag */
    var cell = row.insertCell();
    cell.style.whiteSpace = "normal";

    OFFERINGS[id].forEach(function (service) {
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = service;
      cell.appendChild(tag);
    });
  }

  /* ---- the service limits table ---- */
  var serviceBody = $("serviceTable").querySelector("tbody");

  for (var name in SERVICES) {
    var r = serviceBody.insertRow();
    r.insertCell().textContent = name;

    var limitCell = r.insertCell();
    limitCell.className = "n";
    limitCell.textContent = num(SERVICES[name].limit);

    var rateCell = r.insertCell();
    rateCell.className = "n";
    rateCell.textContent = SERVICES[name].rate.toFixed(3);
  }
}


/* ============================================================
   SECTION 6 - TAB NAVIGATION

   This is the "fluid navigation" the assignment asks for.
   Nothing is fetched and the page never reloads - the browser
   simply stops drawing one section and starts drawing another.
   ============================================================ */
function setUpTabs() {
  var buttons = document.querySelectorAll("#tabs button");

  buttons.forEach(function (button) {

    button.onclick = function () {

      /* Step 1: switch everything OFF.
         Doing it this way means we never have to remember which
         tab was open before. */
      buttons.forEach(function (b) { b.classList.remove("active"); });
      document.querySelectorAll(".panel").forEach(function (p) {
        p.classList.remove("active");
      });

      /* Step 2: switch the clicked one ON.
         dataset.panel reads the data-panel attribute from the HTML. */
      button.classList.add("active");
      $(button.dataset.panel).classList.add("active");

      window.scrollTo(0, 0);
    };

  });
}


/* ============================================================
   SECTION 7 - THE CAPTURE FORM REACTING TO THE USER
   ============================================================ */

/* Runs when the booth dropdown changes.
   Shows the location, then rebuilds the service list. */
function onBoothChange() {
  var booth = $("booth").value;
  var serviceSelect = $("service");

  $("field-booth").classList.remove("invalid");

  /* Empty the old options FIRST. Forget this and choosing a
     second booth leaves the first booth's services underneath. */
  serviceSelect.innerHTML = "";

  $("rateOut").textContent = "-";
  $("remainingOut").textContent = "-";

  /* Nothing chosen - reset and stop here. */
  if (!booth) {
    $("locationOut").textContent = "-";
    serviceSelect.disabled = true;
    serviceSelect.add(new Option("Select a booth first", ""));
    recalculate();
    return;
  }

  /* Show the location for this booth */
  $("locationOut").textContent = LOCATIONS[booth];

  /* Fill the service dropdown with ONLY what this booth offers.
     This single lookup satisfies one of the case study's main
     requirements. */
  serviceSelect.disabled = false;
  serviceSelect.add(new Option("Select a service", ""));

  OFFERINGS[booth].forEach(function (service) {
    serviceSelect.add(new Option(service, service));
  });

  toast("info", "Booth selected",
        LOCATIONS[booth] + " offers " + OFFERINGS[booth].length +
        " of the 5 services.");

  recalculate();
}


/* Runs when the service dropdown changes.
   Shows the rate and the credit left, and warns if it is low. */
function onServiceChange() {
  var service = $("service").value;

  $("field-service").classList.remove("invalid");

  if (!service) {
    $("rateOut").textContent = "-";
    $("remainingOut").textContent = "-";
    recalculate();
    return;
  }

  var left = creditRemaining(service);

  $("rateOut").textContent = SERVICES[service].rate.toFixed(3) + " per kwacha";
  $("remainingOut").textContent = money(left);

  /* Warn before the agent types an amount they cannot process */
  if (left <= 0) {
    toast("error", "No credit left",
          service + " has used its whole monthly limit.");
  } else if (left < SERVICES[service].limit * 0.1) {
    toast("warn", "Credit running low",
          "Only " + money(left) + " left on " + service + ".");
  }

  recalculate();
}


/* Recalculates the revenue, tax and net figures.

   Called on EVERY keystroke in the amount box, which is why the
   numbers update as you type. */
function recalculate() {
  var service = $("service").value;
  var amount = parseFloat($("amount").value);

  /* A guard clause: if there is nothing valid to calculate,
     reset the display and leave early. Without this, parseFloat
     on an empty box gives NaN and the screen shows "KNaN". */
  if (!service || isNaN(amount) || amount <= 0) {
    $("calcPrincipal").textContent = money(0);
    $("calcRevenue").textContent   = money(0);
    $("calcTax").textContent       = money(0);
    $("calcNet").textContent       = money(0);
    return;
  }

  var revenue = amount * SERVICES[service].rate;
  var tax = revenue * TAX_RATE;

  $("calcPrincipal").textContent = money(amount);
  $("calcRevenue").textContent   = money(revenue);
  $("calcTax").textContent       = money(tax);
  $("calcNet").textContent       = money(amount - tax);
}


/* ============================================================
   SECTION 8 - VALIDATION

   One function, one answer: true means safe to save.

   Note it does NOT stop at the first problem. It checks
   everything and collects all the messages, so the user fixes
   all of them in one go instead of being told one at a time.
   ============================================================ */
function validate() {
  clearErrors();

  var ok = true;

  var booth   = $("booth").value;
  var service = $("service").value;
  var raw     = $("amount").value.trim();   /* trim removes stray spaces */
  var amount  = Number(raw);

  /* --- the two dropdowns --- */
  if (!booth) {
    showError("booth", "Select a booth.");
    ok = false;
  }

  if (!service) {
    showError("service", "Select a service.");
    ok = false;
  }

  /* --- the amount, checked in order from simplest to hardest --- */
  if (raw === "") {
    showError("amount", "Enter an amount.");
    ok = false;

  } else if (isNaN(amount)) {
    /* Number("abc") gives NaN. We use Number rather than
       parseFloat because parseFloat("100abc") would happily
       return 100 and let nonsense through. */
    showError("amount", "The amount must be a number.");
    ok = false;

  } else if (amount <= 0) {
    showError("amount", "The amount must be greater than zero.");
    ok = false;

  } else if (amount > 100000) {
    showError("amount", "Transactions above K100,000 need branch approval.");
    ok = false;

  } else if (service) {
    /* The important one: is there enough credit left?
       This is what stops a transaction the provider would reject. */
    var left = creditRemaining(service);

    if (amount > left) {
      showError("amount",
        "Only " + money(left) + " of credit remains on " + service + ".");
      ok = false;
    }
  }

  return ok;
}


/* ============================================================
   SECTION 9 - SAVING A TRANSACTION
   ============================================================ */
function save() {

  /* Validate first. If anything fails, say so and stop. */
  if (!validate()) {
    toast("error", "Transaction not recorded",
          "Fix the highlighted fields and try again.");
    return;
  }

  var service = $("service").value;

  /* Build the new transaction. Same four fields as the seeded
     ones, plus a flag so the register can tint the new rows. */
  var transaction = {
    id: $("txId").value,
    booth: $("booth").value,
    service: service,
    amount: Number($("amount").value),
    captured: true
  };

  /* push() adds it to the end of the array. This is the only
     place the transaction list ever grows. */
  TRANSACTIONS.push(transaction);

  toast("info", "Transaction recorded",
        transaction.id + " - " + money(transaction.amount) +
        " on " + service + " - commission " + money(revenueOf(transaction)));

  /* Warn if that transaction took the service close to its limit */
  var left = creditRemaining(service);
  if (left < SERVICES[service].limit * 0.1) {
    toast("warn", "Credit running low",
          money(left) + " left on " + service + " this month.");
  }

  resetForm();
  refresh();            /* redraw everything with the new figure */
}


/* Clears the form, ready for the next customer. */
function resetForm() {
  $("booth").value = "";
  $("amount").value = "";

  onBoothChange();      /* resets the service dropdown too */
  clearErrors();

  $("txId").value = nextId();
  recalculate();
}


/* ============================================================
   SECTION 10 - THE REGISTER TABLE

   Shows 25 rows at a time, with filters above it.
   ============================================================ */

/* Which page of the register is showing. Declared with let
   because, unlike everything else, this value changes. */
let page = 0;
const PAGE_SIZE = 25;


/* Returns only the transactions matching the current filters.
   Each condition is "no filter set OR it matches". */
function filteredTransactions() {
  var booth   = $("filterBooth").value;
  var service = $("filterService").value;
  var query   = $("filterSearch").value.trim().toLowerCase();

  return TRANSACTIONS.filter(function (t) {
    var boothOk   = !booth   || t.booth === booth;
    var serviceOk = !service || t.service === service;
    var searchOk  = !query ||
                    t.id.toLowerCase().indexOf(query) !== -1 ||
                    locationOf(t).toLowerCase().indexOf(query) !== -1;

    return boothOk && serviceOk && searchOk;
  });
}


/* Draws the visible page of the register. */
function renderRegister() {
  var rows = filteredTransactions();

  /* Work out the last page number and clamp to it, in case a
     filter just made the list shorter than the current page. */
  var lastPage = Math.max(0, Math.ceil(rows.length / PAGE_SIZE) - 1);
  if (page > lastPage) page = lastPage;

  /* slice() takes just this page's rows out of the full list */
  var visible = rows.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  /* These labels are written into each cell's data-label attribute.
     On a phone the stylesheet prints them beside each value, which
     is how the table turns into readable stacked cards. */
  var labels = ["Transaction ID", "Booth", "Location", "Service",
                "Rate", "Amount", "Revenue", "Tax", "After tax"];

  var html = "";

  visible.forEach(function (t) {
    var values = [
      t.id,
      t.booth,
      locationOf(t),
      t.service,
      rateOf(t).toFixed(3),
      num(t.amount),
      revenueOf(t).toFixed(2),
      taxOf(t).toFixed(2),
      netOf(t).toFixed(2)
    ];

    html += '<tr class="' + (t.captured ? "captured" : "") + '">';

    values.forEach(function (value, i) {
      var numberClass = (i >= 4) ? ' class="n"' : '';
      html += '<td data-label="' + labels[i] + '"' + numberClass + '>' +
              value + '</td>';
    });

    html += '</tr>';
  });

  /* Building one big string and assigning it once is far faster
     than adding 25 rows one at a time, because the browser then
     redraws once instead of 25 times. */
  $("registerTable").querySelector("tbody").innerHTML = html;

  /* the counters underneath */
  $("filterCount").textContent =
    rows.length + " of " + TRANSACTIONS.length + " transactions";

  if (rows.length === 0) {
    $("pageInfo").textContent = "No transactions match these filters.";
  } else {
    $("pageInfo").textContent = "Showing " + (page * PAGE_SIZE + 1) + " to " +
      Math.min(rows.length, (page + 1) * PAGE_SIZE) + " of " + rows.length;
  }

  $("prevPage").disabled = (page === 0);
  $("nextPage").disabled = (page >= lastPage);
}


/* ============================================================
   SECTION 11 - THE DASHBOARD

   Every figure is recalculated from the transaction list each
   time. That is slightly wasteful but it can never be wrong,
   which matters more than speed for 308 rows.
   ============================================================ */

/* Builds the HTML for one data bar.

   value and maximum decide how wide the coloured part is.
   The colour class is chosen from the percentage. */
function barRow(label, value, maximum, meta) {
  var percent = maximum ? (value / maximum * 100) : 0;
  if (percent > 100) percent = 100;

  var colour = "";
  if (percent > 90)      colour = "danger";
  else if (percent > 75) colour = "warn";

  return '<div class="barRow">' +
           '<div class="top"><span>' + label + '</span>' +
           '<b>' + percent.toFixed(1) + '%</b></div>' +
           '<div class="bar">' +
             '<i class="' + colour + '" style="width:' + percent + '%"></i>' +
           '</div>' +
           '<div class="meta">' + meta + '</div>' +
         '</div>';
}


/* The credit bars on the capture screen. */
function renderCreditBars() {
  var html = "";

  for (var name in SERVICES) {
    var used = usedBy(name);
    var limit = SERVICES[name].limit;

    html += barRow(name, used, limit,
      num(used) + " used - " + num(limit - used) + " remaining");
  }

  $("creditBars").innerHTML = html;
}


/* The whole dashboard. */
function renderDashboard() {

  /* ---- totals we are about to work out ---- */
  var totalRevenue = 0;
  var totalTax = 0;
  var totalVolume = 0;
  var totalCapital = 0;

  var perService = {};
  var perBooth = {};

  /* Start every service and booth at zero BEFORE counting.
     Without this, a service with no transactions would simply
     be missing from the dashboard instead of showing zero. */
  for (var name in SERVICES) {
    perService[name] = { used: 0, revenue: 0, tax: 0, count: 0 };
    totalCapital += SERVICES[name].limit;
  }

  for (var id in LOCATIONS) {
    perBooth[id] = { revenue: 0, count: 0 };
  }

  /* One pass through the transactions, adding each one into
     every total it belongs to. */
  TRANSACTIONS.forEach(function (t) {
    var revenue = revenueOf(t);
    var tax = taxOf(t);

    perService[t.service].used    += t.amount;
    perService[t.service].revenue += revenue;
    perService[t.service].tax     += tax;
    perService[t.service].count   += 1;

    perBooth[t.booth].revenue += revenue;
    perBooth[t.booth].count   += 1;

    totalRevenue += revenue;
    totalTax     += tax;
    totalVolume  += t.amount;
  });

  /* ---- the four summary cards ---- */
  var cards = [
    ["&#9650;", "Total revenue",          money(totalRevenue), "commission on all transactions"],
    ["&#9635;", "Total capital required", money(totalCapital), "sum of the five monthly limits"],
    ["&#9632;", "Total tax obligation",   money(totalTax),     "16% VAT on commission"],
    ["&#8646;", "Transactions",           num(TRANSACTIONS.length), "volume " + money(totalVolume)]
  ];

  var statsHtml = "";
  cards.forEach(function (card) {
    statsHtml += '<div class="stat">' +
                   '<span class="ico">' + card[0] + '</span>' +
                   '<div>' +
                     '<div class="v">' + card[2] + '</div>' +
                     '<div class="k">' + card[1] + '</div>' +
                     '<div class="u">' + card[3] + '</div>' +
                   '</div>' +
                 '</div>';
  });
  $("statCards").innerHTML = statsHtml;

  /* ---- monthly limit bars ---- */
  var limitHtml = "";
  for (var s in SERVICES) {
    limitHtml += barRow(s, perService[s].used, SERVICES[s].limit,
      "cumulative " + num(perService[s].used) +
      " - remaining " + num(SERVICES[s].limit - perService[s].used));
  }
  $("limitBars").innerHTML = limitHtml;

  /* ---- tax bars, scaled against the biggest one ---- */
  var biggestTax = 0;
  for (var s2 in perService) {
    if (perService[s2].tax > biggestTax) biggestTax = perService[s2].tax;
  }

  var taxHtml = "";
  for (var s3 in SERVICES) {
    taxHtml += barRow(s3, perService[s3].tax, biggestTax,
      money(perService[s3].tax) + " owed on " +
      money(perService[s3].revenue) + " of commission");
  }
  $("taxBars").innerHTML = taxHtml;

  /* ---- booth revenue, biggest first ---- */
  var boothList = [];
  for (var b in perBooth) {
    boothList.push({ id: b, revenue: perBooth[b].revenue, count: perBooth[b].count });
  }

  /* sort with b minus a puts the LARGEST first */
  boothList.sort(function (x, y) { return y.revenue - x.revenue; });

  var biggestRevenue = boothList.length ? boothList[0].revenue : 0;

  var boothHtml = "";
  boothList.forEach(function (b) {
    boothHtml += barRow(b.id + " - " + LOCATIONS[b.id], b.revenue, biggestRevenue,
      money(b.revenue) + " from " + b.count + " transactions");
  });
  $("boothBars").innerHTML = boothHtml;

  renderPies(perService, totalRevenue, totalCapital);
  renderFrequency();
}


/* Draws the two pie charts.

   No chart library. A CSS conic-gradient sweeps colours around
   a circle, and border-radius:50% makes the box a circle. All
   we do here is build the gradient string from the real figures. */
function renderPies(perService, totalRevenue, totalCapital) {
  var palette = ["#1e7a4c", "#b8800f", "#2f6d9e", "#8a5ba8", "#b23a2e"];
  var names = Object.keys(SERVICES);

  /* Turns a list of values into one conic-gradient string. */
  function buildPie(values) {
    var total = 0;
    values.forEach(function (v) { total += v; });

    var parts = [];
    var runningPercent = 0;

    values.forEach(function (value, i) {
      var slice = total ? (value / total * 100) : 0;

      /* each slice says "this colour, from here to there" */
      parts.push(palette[i] + " " + runningPercent + "% " +
                 (runningPercent + slice) + "%");

      runningPercent += slice;
    });

    return "conic-gradient(" + parts.join(", ") + ")";
  }

  /* Builds the coloured key under a pie. */
  function buildLegend(values) {
    var html = '<div class="legend" style="justify-content:center">';

    names.forEach(function (name, i) {
      html += '<span><i class="swatch" style="background:' + palette[i] +
              '"></i>' + name + ' - ' + money(values[i]) + '</span>';
    });

    return html + '</div>';
  }

  /* revenue earned per service, and credit float required per service */
  var revenueValues = names.map(function (n) { return perService[n].revenue; });
  var capitalValues = names.map(function (n) { return SERVICES[n].limit; });

  $("pies").innerHTML =
    '<div class="pieWrap">' +

      '<div class="pieBox">' +
        '<div class="pie" style="background:' + buildPie(revenueValues) + '"></div>' +
        '<div class="caption">Total revenue - ' + money(totalRevenue) + '</div>' +
        buildLegend(revenueValues) +
      '</div>' +

      '<div class="pieBox">' +
        '<div class="pie" style="background:' + buildPie(capitalValues) + '"></div>' +
        '<div class="caption">Total capital - ' + money(totalCapital) + '</div>' +
        buildLegend(capitalValues) +
      '</div>' +

    '</div>' +
    '<p class="note">Both pies use the same colours, so a service\'s share ' +
    'of revenue earned can be compared with its share of the credit float required.</p>';
}


/* The booth-by-service frequency table.

   A booth that does not offer a service shows a dash. A booth
   that offers it but has sold none shows 0. Those mean different
   things, so they must look different. */
function renderFrequency() {
  var services = Object.keys(SERVICES);
  var booths = Object.keys(LOCATIONS);

  var count = {};
  var highest = 0;

  /* Start at zero for every pair the booth actually offers.
     Pairs it does NOT offer are left undefined on purpose. */
  booths.forEach(function (b) {
    count[b] = {};
    OFFERINGS[b].forEach(function (s) { count[b][s] = 0; });
  });

  /* Count them */
  TRANSACTIONS.forEach(function (t) {
    if (count[t.booth][t.service] === undefined) {
      count[t.booth][t.service] = 0;
    }
    count[t.booth][t.service] += 1;
  });

  /* Find the biggest count, so the shading can be scaled to it */
  booths.forEach(function (b) {
    services.forEach(function (s) {
      if (count[b][s] > highest) highest = count[b][s];
    });
  });

  /* ---- the header row ---- */
  var html = '<thead><tr><th>Booth</th>';
  services.forEach(function (s) { html += '<th class="n">' + s + '</th>'; });
  html += '<th class="n">Total</th></tr></thead><tbody>';

  /* ---- one row per booth ---- */
  booths.forEach(function (b) {
    var rowTotal = 0;
    html += '<tr><td>' + b + ' - ' + LOCATIONS[b] + '</td>';

    services.forEach(function (s) {
      var c = count[b][s];

      if (c === undefined) {
        html += '<td class="n">-</td>';         /* not offered here */
        return;
      }

      rowTotal += c;

      /* Darker green means busier. 0.10 keeps even a zero
         faintly visible, and the rest scales with the count. */
      var shade = highest ? (0.10 + (c / highest) * 0.55) : 0.10;

      html += '<td class="n"><span class="heat" style="background:rgba(30,122,76,' +
              shade.toFixed(2) + ')">' + c + '</span></td>';
    });

    html += '<td class="n"><b>' + rowTotal + '</b></td></tr>';
  });

  /* ---- the totals row ---- */
  html += '<tr><td><b>Total</b></td>';
  services.forEach(function (s) {
    var total = TRANSACTIONS.filter(function (t) {
      return t.service === s;
    }).length;
    html += '<td class="n"><b>' + total + '</b></td>';
  });
  html += '<td class="n"><b>' + TRANSACTIONS.length + '</b></td></tr></tbody>';

  $("freqTable").innerHTML = html;
}


/* Redraws everything that depends on the transaction list.
   Called at start-up and after every save. */
function refresh() {
  $("txCount").textContent = TRANSACTIONS.length + " transactions";
  $("txId").value = nextId();

  renderCreditBars();
  renderRegister();
  renderDashboard();
}


/* ============================================================
   SECTION 12 - WIRING AND START-UP

   Everything above only DEFINED functions. These lines are
   what actually run when the page loads.
   ============================================================ */

/* ---- the capture form ---- */

/* Note: no brackets after the function name. We are handing the
   function over to be called later. Writing onBoothChange() with
   brackets would call it immediately and assign its result. */
$("booth").onchange = onBoothChange;
$("service").onchange = onServiceChange;

/* oninput fires on every keystroke, which is what makes the
   revenue and tax figures update as the agent types. */
$("amount").oninput = function () {
  $("field-amount").classList.remove("invalid");
  recalculate();
};

/* Enter in the amount box saves, same as clicking the button */
$("amount").onkeydown = function (event) {
  if (event.key === "Enter") save();
};

$("saveBtn").onclick = save;

$("clearBtn").onclick = function () {
  resetForm();
  toast("info", "Form cleared", "Ready for the next customer.");
};


/* ---- the register filters ---- */

/* page = 0 on every filter change, because the user should land
   on the first page of the new results, not page 7 of nothing. */
$("filterBooth").onchange = function () { page = 0; renderRegister(); };
$("filterService").onchange = function () { page = 0; renderRegister(); };
$("filterSearch").oninput = function () { page = 0; renderRegister(); };

$("filterReset").onclick = function () {
  $("filterBooth").value = "";
  $("filterService").value = "";
  $("filterSearch").value = "";
  page = 0;
  renderRegister();
};

$("prevPage").onclick = function () {
  if (page > 0) { page = page - 1; renderRegister(); }
};

$("nextPage").onclick = function () {
  page = page + 1;
  renderRegister();
};


/* ---- go ---- */
setUpTabs();        /* make the tabs clickable        */
fillReference();    /* build the dropdowns and tables */
refresh();          /* draw the register and dashboard */


/* ---- the sign-in screen ---- */
$("tabLogin").onclick    = function () { openAuthPane("login"); };
$("tabRegister").onclick = function () { openAuthPane("register"); };

$("loginForm").onsubmit    = signIn;
$("registerForm").onsubmit = createAccount;
$("signOutBtn").onclick    = signOut;

/* clear a field's red state as soon as the user starts fixing it */
$("loginUser").oninput = function () { $("field-loginUser").classList.remove("invalid"); };
$("loginPass").oninput = function () { $("field-loginPass").classList.remove("invalid"); };
$("fullname").oninput  = function () { $("field-fullname").classList.remove("invalid"); };
$("newBooth").onchange = function () { $("field-newBooth").classList.remove("invalid"); };
$("confirm").oninput   = function () { $("field-confirm").classList.remove("invalid"); };

$("newUser").oninput = checkUsername;

$("newPass").oninput = function () {
  $("field-newPass").classList.remove("invalid");
  showStrength();
};

/* both Show buttons share one handler; data-for says which
   input each one belongs to */
document.querySelectorAll(".peek").forEach(function (button) {
  button.onclick = function () {
    const input = $(this.dataset.for);
    const hidden = (input.type === "password");

    input.type = hidden ? "text" : "password";
    this.textContent = hidden ? "Hide" : "Show";
    input.focus();
  };
});

fillAuthBooths();   /* booth dropdown on the sign-up form */
