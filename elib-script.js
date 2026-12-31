
document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.getElementById("bookSearch");
  const searchButton = document.getElementById("searchButton");
  const clearButton = document.getElementById("clearSearch");
  const categoryButtons = document.querySelectorAll(".category-card");

  const bookGrid = document.getElementById("bookGrid");
  const browserTitle = document.getElementById("browserTitle");
  const browserDescription = document.getElementById("browserDescription");
  const browserBreadcrumb = document.getElementById("browserBreadcrumb");
  const backButton = document.getElementById("backButton");
  const emptyMessage = document.getElementById("emptyMessage");

  let currentLevel = "home";
  let currentCategory = "";
  let currentSubcategory = "";
  let currentBook = null;

  // Add book titles and PDF links here in the future.
  // Leave pdf as an empty string when no PDF is available.

  const libraryData = [
    {
      name: "Odia Literature",
      icon: "📚",
      cover: "odia-cover",
      subcategories: [
        "ଗଦ୍ୟ (Prose)",
        "ପଦ୍ୟ (Poetry)",
        "ଗଳ୍ପ (Stories)",
        "ଉପନ୍ୟାସ (Novels)",
        "ନାଟକ (Drama)",
        "ପ୍ରବନ୍ଧ (Essays)",
        "ଜୀବନୀ (Biographies)"
      ],
        books: {
        "ଗଳ୍ପ (Stories)": [
          {
            title: "କୃପଣ ବାପା (The Miserly Father)",
            pdf: "https://neoliterate.ciil.org/digitize/data/files/Odiya/s116-odiya.pdf",
            cover: "images/miserly-father-cover.png"
          },
          {
            title: "ଭସା ବାଦଲର ଛାଇ",
            author: "ଶ୍ରୀ କାର୍ତ୍ତିକେଶ୍ୱର ଲେଙ୍କା",
            publisher: "Binapani Prakashan",
            price: "₹90"
          },
          {
            title: "ସେମାନଙ୍କ ଶ୍ରେଷ୍ଠଗଳ୍ପ",
            author: "Kishore Panigrahi (Translator)",
            publisher: "Timepass, Bhubaneswar",
            price: "₹125"
          },
          {
            title: "ମରଣ ସହ ହାତାହାତି",
            author: "Dr. Mahapatra Anandashankar Mishra",
            publisher: "Bidya Bharati, Balasore",
            price: "₹90"
          },
          {
            title: "ମନୋଜ ଦାସଙ୍କ କଥା ଓ କାହାଣୀ",
            author: "Manoj Das",
            publisher: "Friends’ Publishers, Cuttack",
            price: "₹250"
          },
          {
            title: "କାହିବାକୁ ଲାଜ",
            author: "Dr. Choudhury Satyabrata Nanda",
            publisher: "S.B. Publications, Cuttack",
            price: "₹100"
          },
          {
            title: "ଇମୋଜି",
            author: "Lipsa Patel",
            publisher: "Aditya Bharat, Cuttack",
            price: "₹160"
          },
          {
            title: "ଶ୍ରେଷ୍ଠ ଗଳ୍ପ",
            author: "Arya Yajnadatta",
            publisher: "AGRADUTA, Cuttack",
            price: "₹300"
          },
          {
            title: "ନଚିକେତାର ହାଟ",
            author: "Uttam Kumar Pradhan",
            publisher: "Apurba, Bhubaneswar",
            price: "₹150"
          },
          {
            title: "ଭାରତର ଶ୍ରେଷ୍ଠ ଲୋକକାହାଣୀ",
            author: "Dr. Ramesh Patri",
            publisher: "Bolangir Student’s Store",
            price: "₹150"
          },
          {
            title: "ଶିବଦାସ",
            author: "Rajendra Rouli",
            publisher: "Aditya Bharat, Cuttack",
            price: "₹160"
          },
          {
            title: "ଲଘୁକଥା",
            author: "Yogesh Bansidhar Mishra",
            publisher: "Bansidhar Paribar",
            price: "₹40"
          },
          {
            title: "ଘାସଫୁଲ",
            author: "Sarat Kumar Dash",
            publisher: "Pen in Books",
            price: "₹199"
          },
          {
            title: "ନିର୍ଜନ ଦ୍ୱୀପ",
            author: "Amaresh Biswal"
          },
          {
            title: "ମାଙ୍କଡ଼ ବୈଦ୍ୟ",
            author: "Sushree Daulat Pandey",
            notes: "Translated/edited by Dr. Sanatan Mohanty"
          },
          {
            title: "ଛାଇ ମଣିଷ",
            author: "Annapurna Mohanty",
            publisher: "Padatika, Cuttack",
            price: "₹160"
          },
          {
               title: "କେତେ ଲୋକ କେତେ ଦୁଃଖ",
            author: "Rabinarayan Dash",
            publisher: "Pen in Books, Bhubaneswar",
            edition: "2020"
          },
          {
            title: "ଡାଇନୋସର ୪",
            author: "Rabindranath Mahjee",
            price: "₹50",
            notes: "Publisher details unclear; title to be verified"
          },
          {
            title: "ଜାପାନ ଜାତକ",
            author: "Radhanath Rath",
            publisher: "Orissa Multi Media, Bidanasi, Cuttack",
            edition: "4th edition, 2020",
            price: "₹100"
          },
          {
            title: "ଭୂତ କାହାଣୀ",
            author: "ପଣ୍ଡିତ ଶ୍ରୀରାମ ଶର୍ମା ଆଚାର୍ଯ୍ୟ",
            edition: "Reprint 2009",
            price: "₹10"
          },
          {
            title: "ଶେକ୍ସପିଅର କାହାଣୀ [ପ୍ରଥମ ଖଣ୍ଡ]",
            price: "₹30",
            notes: "Publication details need verification"
          }
         ],
        "ଉପନ୍ୟାସ (Novels)": [
          {
            title: "ରାଜନନ୍ଦିନୀ",
            englishTitle: "Rajanandini",
            author: "Sanjukta Mohapatra",
            publisher: "Not visible in catalogue",
            numberOfBooks: 1,
            condition: "GOOD",
            notes: "Publication details incomplete"
          },
          {
            title: "ଟମ୍ ସୟର",
            englishTitle: "Tom Sawyer",
            author: "Original: Mark Twain; Translator: Prof. Sridhar Das",
            publisher: "Granthamandir, Cuttack",
            price: "₹75",
            numberOfBooks: 1,
            condition: "GOOD",
            notes: "Odia translation"
          },
          {
            title: "ଦର୍ପଚୂର୍ଣ୍ଣ",
            englishTitle: "Darpachurna",
            author: "Original: Saratchandra; Translated by Sheikh Karim",
            publisher: "AROHEE, Kalyani Nagar, Cuttack",
            price: "₹45",
            numberOfBooks: 1,
            condition: "GOOD"
          }
        ],
        "ପଦ୍ୟ (Poetry)": [
          {
            title: "କିଛି ଛିଣ୍ଡା କାଗଜ ର ବାସ୍ନା",
            englishTitle: "Kichhi Chhinda Kagajara Basna",
            author: "Rabinarayan Dash",
            publisher: "Chandrabhaga Prakashani",
            edition: "2nd edition, 2015",
            numberOfBooks: 1,
            condition: "GOOD"
          }
             ],
        "ନାଟକ (Drama)": [
          {
            title: "ବିଶ୍ୱର ମଞ୍ଚାୟନ: ଓଡ଼ିଆ ରାଜନୈତିକ ନାଟକ",
            author: "Dr. Arjun Kar",
            publisher: "Bidya Bharati, Balasore",
            edition: "First edition 2010; print 2020",
            price: "₹300",
            numberOfBooks: 1,
            condition: "GOOD",
            notes: "ISBN differs between cover/back and inside page; verify"
          }
               ],
        "ପ୍ରବନ୍ଧ (Essays)": [
          {
            title: "ଆଶାର କିମିଆ ଓ ଅନ୍ୟାନ୍ୟ ପ୍ରବନ୍ଧ",
            englishTitle: "Ashara Kimia O Anyanya Prabandha",
            author: "Dr. Padarabinda Rath",
            publisher: "Lipika, Nizigarh Kurukhi, Puri",
            edition: "1st edition, 2018",
            price: "₹200",
            numberOfBooks: 1,
            condition: "GOOD",
            notes: "ISBN 978-81-89778-81-1"
          }
              ],
        "ଜୀବନୀ (Biographies)": [
          {
            title: "ମହିମା ଭକ୍ତ ଭୀମ ଭୋଇ",
            author: "ଉତ୍କଳ ଶ୍ରୀ ସଚ୍ଚିଦାନନ୍ଦ ପରିଡ଼ା",
            numberOfBooks: 3,
            condition: "GOOD",
            notes: "Biography / Religious; classification provisional"
          }
        ]
      }
    },
    {
      name: "English Literature",
      icon: "📖",
      cover: "english-cover",
      subcategories: [
              "Prose",
        "Poetry",
        "Stories",
        "Novels",
        "Drama",
        "Essays",
        "Grammar / Reference"
      ],
         books: {
        "Grammar / Reference": [
          {
            title: "Higher Secondary Practical English Grammar",
            englishTitle: "Higher Secondary Practical English Grammar",
            author: "R. N. Panda",
            publisher: "Banirupa, Banka Bazar, Cuttack-2",
            edition: "9th edition 1993; 10th edition 1994; Reprint 1995",
            price: "₹55",
            numberOfBooks: 1
          }
        ]
      }
    },
    {
      name: "Mathematics",
      icon: "➗",
      cover: "maths-cover",
      subcategories: [
        "Arithmetic",
        "Algebra",
        "Geometry",
        "Mensuration",
        "Statistics"
      ],
      books: {}
    },
    {
      name: "Science",
      icon: "🔬",
      cover: "science-cover",
      subcategories: [
        "Physics",
        "Chemistry",
        "Biology",
        "Environment"
      ],
           books: {
        "Environment": [
          {
            title: "ଆମ ଜୀବନ ଓ ପରିବେଶ",
            englishTitle: "Ama Jibana O Paribesha",
            author: "Sushant Kishore Mahanti",
            publisher: "Creative, Balasore",
            edition: "2020",
            price: "₹120",
            numberOfBooks: 1,
            condition: "GOOD"
          }
               ],
        "Biology": [
          {
            title: "ଔଷଧୀୟ ବୃକ୍ଷଲତା",
            englishTitle: "Oushadhya Brukhyalata",
            author: "Rajakrushna Mohanty",
            publisher: "Konark Publishers, Cuttack",
            edition: "2nd edition, 2021",
            price: "₹270",
            numberOfBooks: 1,
            condition: "GOOD"
          },
          {
            title: "ଚାରିଗୋଡ଼ିଆଙ୍କ ଚାଲିଚଳନା",
            englishTitle: "Charigodianka Chhalichalana",
            author: "Padarabinda Mohapatra",
            publisher: "GYANA-BIGYANIKA, Cuttack",
            edition: "1st edition, 2018",
            price: "₹48",
            numberOfBooks: 1,
            condition: "GOOD",
            notes: "Edited by Manorama Mohapatra; ISBN 978-93-81756-53-9"
          }
        ]
      }
    },
    {
      name: "History",
      icon: "🏛️",
      cover: "history-cover",
      subcategories: [
        "Ancient History",
        "Medieval History",
        "Modern History",
        "Indian History",
        "World History"
      ],
      books: {}
    },
    {
      name: "Geography",
      icon: "🌍",
      cover: "geography-cover",
      subcategories: [
        "Physical Geography",
        "Indian Geography",
        "World Geography",
        "Human Geography"
      ],
      books: {}
    },
    {
      name: "General Knowledge",
      icon: "💡",
      cover: "geography-cover",
      subcategories: [
        "India",
        "World",
        "Current Affairs",
        "Sports",
        "Science and Technology"
      ],
      books: {}
    },
    {
      name: "Reference Books",
      icon: "📕",
      cover: "history-cover",
      subcategories: [
             "Dictionaries",
        "Encyclopedias",
        "Atlases",
        "Yearbooks",
        "Religion / Philosophy",
        "English Grammar",
        "Office Administration / Drafting",
        "Letter Writing / Language Skills",
        "English Essays and Letter Writing"
          ],
              books: {
          "Religion / Philosophy": [
            {
              title: "ବ୍ରହ୍ମଜ୍ଞାନ ଓ ଭକ୍ତିଯୋଗ – ଦ୍ୱିତୀୟ ଖଣ୍ଡ",
              englishTitle: "Brahmajñana O Bhaktiyoga – Vol. 2",
              author: "ବ୍ରହ୍ମାବଧୂତ ଜ୍ଞାନସେନ ବାବା",
              publisher: "Compiled and published by ଶ୍ରୀ ସଚ୍ଚିଦାନନ୍ଦ ପରିଡ଼ା and ଭକ୍ତ ମହିମା ସମାଜ ମହିମାଗାଦି, ଯୋରନ୍ଦା",
              numberOfBooks: 1
            }
          ]
        }
    },
    {
          
      name: "Magazine",
      icon:  "📘",
      cover: "history-cover",
      subcategories: [
        "School Magazine",
        "Literary Magazine",
        "Monthly Magazine",
        "OSSTA Magazine",
        "Science Magazine"
      ],
      books: {}
    },
       {
      name: "Children's Books",
      icon: "🧒",
      cover: "odia-cover",
      subcategories: [
        "Stories",
        "Poems",
        "Picture Books",
        "Moral Stories"
      ],
      books: {}
    },
    {
      name: "Others & References",
      icon: "📂",
      cover: "geography-cover",
      subcategories: [
        "Educational Materials",
        "Manuals",
        "Reports",
        "Miscellaneous"
      ],
          books: {}
    },
    {
      name: "Biography",
      icon: "👤",
      cover: "history-cover",
    subcategories: [
    "Translated biographical stories"
],
      books: {}
    }
  ];

  // LOAD PUBLIC LIBRARY BOOKS FROM SUPABASE
  async function loadSupabaseLibrary() {
    const SUPABASE_URL = "https://tpnsjuajpsrclzbyqldt.supabase.co";
    const SUPABASE_KEY = "sb_publishable_BJJsT6hN4F1wHIrncc-mFw_YaAvaPZx";

    try {
      const publicClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY,
        {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
          }
        }
      );

      const { data, error } = await publicClient
  .from("library_books")
  .select("*")
  .eq("is_deleted", false)
  .order("book_id", { ascending: true });
      
      if (error) throw error;
      if (!data || data.length === 0) return false;
  // REMOVE DUPLICATE BOOK IDs FROM WEBSITE DISPLAY
const uniqueData = [];
const seenBookIds = new Set();

data.forEach(function (row) {
  const id = String(row.book_id || "").trim().toUpperCase();

  if (id && seenBookIds.has(id)) return;

  if (id) seenBookIds.add(id);
  uniqueData.push(row);
});
  // UPDATE LIVE CATEGORY BOOK COUNTS
const categoryCounts = {};

uniqueData.forEach(function (row) {
    const raw = String(row.main_category || "").trim();
    const lower = raw.toLowerCase();
    let categoryName = "Others & References";
if (String(row.book_id || "").trim().toUpperCase() === "KGKHS-LIB-0199") {
  categoryName = "Mathematics";
}
    else if (
        raw === "ପ୍ରବନ୍ଧ" ||
        raw === "ଅନ୍ୟ" ||
        raw === "ଅନ୍ୟାନ୍ୟ" ||
        lower === "biography" ||
        lower === "biography / social studies"
    ) {
        categoryName = "Others & References";
    } else if (lower.includes("biography / history")) {
        categoryName = "History";
    } else if (
        lower.includes("biography / literature") ||
        lower.includes("odia") ||
        raw.includes("ଓଡ଼ିଆ")
    ) {
        categoryName = "Odia Literature";
    } else if (
        lower.includes("biography / science") ||
        lower === "science"
    ) {
        categoryName = "Science";
    } else if (lower === "reference books") {
        categoryName = "Reference Books";
          } else if (lower.includes("magazine")) {
        categoryName = "Magazine";
    } else if (lower.includes("children")) {
        categoryName = "Children's Books";
    } else if (lower.includes("english")) {
        categoryName = "English Literature";
    } else if (lower.includes("mathematics")) {
        categoryName = "Mathematics";
    } else if (lower.includes("geography")) {
        categoryName = "Geography";
    } else if (lower.includes("history")) {
        categoryName = "History";
    } else if (lower.includes("general knowledge")) {
        categoryName = "General Knowledge";
    }

    categoryCounts[categoryName] =
        (categoryCounts[categoryName] || 0) + 1;
});
categoryButtons.forEach(function (button) {
    const categoryName = button.dataset.category;
    let countElement = button.querySelector(".category-count");

    if (!countElement) {
        countElement = document.createElement("small");
        countElement.className = "category-count";
        button.appendChild(countElement);
    }

    const count = categoryName === "All Books"
        ? uniqueData.length
        : (categoryCounts[categoryName] || 0);

    countElement.textContent = count + " Books";
});
const targetCategories = [
    "Odia Literature",
    "Reference Books",
    "Science",
    "Biography",
    "Others & References",
    "General Knowledge",
    "Mathematics",
    
];

      targetCategories.forEach(name => {
        const category = libraryData.find(
          item => item.name === name
        );

        if (category) {
  if (name === "Geography") {
    category.books = {};
  } else {
    category.subcategories = [];
    category.books = {};
  }
        }
        
      });

      uniqueData.forEach(row => {
      
const originalCategory = String(
  row.main_category || ""
).trim();

const normalizedCategory = originalCategory
  .toLowerCase()
  .replace(/[^a-z0-9]/g, "");

let categoryName = originalCategory;

if (String(row.book_id || "").trim().toUpperCase() === "KGKHS-LIB-0199") {
  categoryName = "Mathematics";
}

// Categories belonging to Others & References
else if (
  originalCategory === "ପ୍ରବନ୍ଧ" ||
  originalCategory === "ଅନ୍ୟ" ||
  originalCategory === "ଅନ୍ୟାନ୍ୟ" ||
  normalizedCategory === "biography" ||
  normalizedCategory.includes("biographysocialstudies")
) {
  categoryName = "Others & References";

} else if (normalizedCategory.includes("biographyhistory")) {
  categoryName = "History";

} else if (normalizedCategory.includes("biographyliterature")) {
categoryName = "Biography";
} else if (normalizedCategory.includes("biographyscience")) {
  categoryName = "Science";

} else if (normalizedCategory.includes("odia")) {
  categoryName = "Odia Literature";

} else if (normalizedCategory.includes("reference")) {
  categoryName = "Reference Books";

} else if (normalizedCategory.includes("science")) {
  categoryName = "Science";

} else if (normalizedCategory.includes("history")) {
  categoryName = "History";

} else if (normalizedCategory.includes("geography")) {
  categoryName = "Geography";

} else if (normalizedCategory.includes("generalknowledge")) {
  categoryName = "General Knowledge";

} else if (normalizedCategory.includes("english")) {
  categoryName = "English Literature";
} else if (normalizedCategory.includes("magazine")) {
  categoryName = "Magazine";
} else if (normalizedCategory.includes("mathematics")) {
  categoryName = "Mathematics";

} else if (normalizedCategory.includes("children")) {
  categoryName = "Children's Books";

} else if (normalizedCategory.includes("other")) {
  categoryName = "Others & References";
}
const category = libraryData.find(item =>
  item.name.toLowerCase().replace(/[^a-z0-9]/g, "") ===
  categoryName.toLowerCase().replace(/[^a-z0-9]/g, "")
);

if (!category) {
  console.warn("Unmapped library category:", originalCategory,
    "Book ID:", row.book_id);
  return;
}

const rawSubcategory =
  String(row.subcategory || "Unclassified")
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .trim();

const subcategoryKey = rawSubcategory.toLowerCase();

const existingSubcategory = category.subcategories.find(item =>
  String(item)
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase() === subcategoryKey
);

const subcategory = existingSubcategory || rawSubcategory;

if (!category.books[subcategory]) {
  category.books[subcategory] = [];

  if (!existingSubcategory) {
    category.subcategories.push(subcategory);
  }
}


        category.books[subcategory].push({
          bookId: row.book_id,
          title: row.title_odia || row.title_english || "Untitled",
          englishTitle: row.title_english || "",
          author: row.author || "",
          publisher: row.publisher || "",
          edition: row.edition_year_price || row.edition || "",
          price: row.price === null ? "" : "₹" + row.price,
          numberOfBooks: row.quantity,
          condition: row.condition || "",
          notes: row.notes || "",
          pdf: row.pdf_url || "",
cover: row.cover_url || "",
ebookAvailable: row.ebook_available === true
        });
      });

      console.log(
        "Supabase Library loaded:",
        data.length,
        "records"
      );

      return true;

    } catch (error) {
      console.error("Supabase Library loading failed:", error);
      return false;
    }
  }
  window.loadSupabaseLibrary = loadSupabaseLibrary;
  function showHome() {

    currentLevel = "home";
    currentCategory = "";
    currentSubcategory = "";
    currentBook = null;

    browserTitle.textContent = "Featured Resources";
    browserDescription.textContent =
      "Choose a collection to explore its subcategories and books.";

    browserBreadcrumb.textContent = "Digital Library";
    backButton.hidden = true;

    bookGrid.innerHTML = "";

    libraryData.forEach(function (category) {

      const card = document.createElement("article");
      card.className = "book-card browser-card";

      card.innerHTML = `
        <div class="book-cover ${category.cover}">
          ${category.icon}
        </div>
        <div class="book-info">
          <span class="book-category">LIBRARY COLLECTION</span>
          <h3>${category.name}</h3>
          <p>Explore subcategories and available books.</p>
        </div>
      `;

      card.addEventListener("click", function () {
        showSubcategories(category.name);
      });

      bookGrid.appendChild(card);

    });

    emptyMessage.hidden = true;
  }

  function showSubcategories(categoryName) {

    const category = libraryData.find(function (item) {
      return item.name === categoryName;
    });

    if (!category) return;

    currentLevel = "subcategory";
    currentCategory = categoryName;
    currentSubcategory = "";
    currentBook = null;

    browserTitle.textContent = categoryName;
    browserDescription.textContent =
      "Choose a subcategory to see the available books.";

    browserBreadcrumb.textContent =
      "Digital Library  ›  " + categoryName;

    backButton.hidden = false;
    bookGrid.innerHTML = "";

    const uniqueSubcategories = [...new Set(category.subcategories)]
  .sort((a, b) => a.localeCompare(b, undefined, {
    sensitivity: "base",
    numeric: true
  }));
uniqueSubcategories.forEach(function (subcategory) {

      const card = document.createElement("article");
      card.className = "book-card browser-card";

      card.innerHTML = `
        <div class="book-cover ${category.cover}">
          ${category.icon}
        </div>
        <div class="book-info">
          <span class="book-category">${categoryName}</span>
          <h3>${subcategory}</h3>
         <p>${(category.books[subcategory] || []).length} Books</p>
<p>Tap to explore books in this section.</p>
        </div>
      `;

      card.addEventListener("click", function () {
        showBooks(categoryName, subcategory);
      });

      bookGrid.appendChild(card);

    });

    emptyMessage.hidden = true;
  }

  function showBooks(categoryName, subcategory) {

    const category = libraryData.find(function (item) {
      return item.name === categoryName;
    });

    currentLevel = "books";
    currentCategory = categoryName;
    currentSubcategory = subcategory;

    browserTitle.textContent = subcategory;
    browserDescription.textContent =
      "Available book titles will appear here.";

    browserBreadcrumb.textContent =
      "Digital Library  ›  " + categoryName + "  ›  " + subcategory;

    backButton.hidden = false;
    bookGrid.innerHTML = "";

    const books = category.books[subcategory] || [];

    books.forEach(function (book) {

      const card = document.createElement("article");
      card.className = "book-card browser-card";

      card.innerHTML = `
      <div class="book-cover ${category.cover}">${book.cover ? `<img src="${book.cover}" alt="${book.title} cover" style="width:100%;height:100%;object-fit:cover;">` : "📚"}</div>
        <div class="book-info">
          <span class="book-category">${categoryName}</span>
          <h3>${book.title}</h3>
          <p>Tap to check PDF availability.</p>
        </div>
      `;

      card.addEventListener("click", function () {
        showBookDetails(book);
      });

      bookGrid.appendChild(card);

    });

    emptyMessage.textContent = books.length === 0
      ? "No books have been added to this section yet. Please visit again later."
      : "";

    emptyMessage.hidden = books.length !== 0;
  }

  function showBookDetails(book) {

    currentLevel = "detail";
    currentBook = book;

    browserTitle.textContent = book.title;
    browserDescription.textContent =
      "Complete book catalogue information.";

    browserBreadcrumb.textContent =
      "Digital Library  ›  " + currentCategory +
      "  ›  " + currentSubcategory + "  ›  " + book.title;

    backButton.hidden = false;
    bookGrid.innerHTML = "";

    const card = document.createElement("article");
    card.className = "book-card browser-card";

    const info = document.createElement("div");
    info.className = "book-info";

    if (book.cover) {
      const coverImage = document.createElement("img");
      coverImage.src = book.cover;
      coverImage.alt = book.title + " cover";
      coverImage.style.width = "180px";
      coverImage.style.height = "240px";
      coverImage.style.objectFit = "contain";
      coverImage.style.display = "block";
      coverImage.style.margin = "0 auto 15px";
      info.appendChild(coverImage);
    }

    const heading = document.createElement("h3");
    heading.textContent = book.title;
    info.appendChild(heading);

   
    const details = [
  ["Book ID", book.bookId],
  ["Author", book.author],
      ["Publisher", book.publisher],
      ["Edition", book.edition],
      ["Price", book.price],
      ["Copies Available", book.numberOfBooks],
      ["Condition", book.condition],
      ["Additional Information", book.notes]
    ];

    details.forEach(function (item) {
      if (item[1] !== undefined && item[1] !== "") {
        const row = document.createElement("p");
        row.textContent = item[0] + ": " + item[1];
        info.appendChild(row);
      }
    });

    const status = document.createElement("p");

    if (book.pdf) {
      status.textContent = "PDF is available.";

      const link = document.createElement("a");
      link.href = book.pdf;
      link.target = "_blank";
      link.rel = "noopener";
      link.className = "pdf-link";
      link.textContent = "Open / Download PDF";

      info.appendChild(status);
      info.appendChild(link);

    } else {
      status.textContent =
        "PDF not available yet. Please visit again later.";
      info.appendChild(status);
    }

    card.appendChild(info);
    bookGrid.appendChild(card);

    emptyMessage.hidden = true;
  }
  function goBack() {

    if (currentLevel === "detail") {
      showBooks(currentCategory, currentSubcategory);
    } else if (currentLevel === "books") {
      showSubcategories(currentCategory);
    } else {
      showHome();
    }

  }

  categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const selected = button.dataset.category;

      categoryButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      if (selected === "All Books") {
        showHome();
      } else {
        const category = libraryData.find(function (item) {
          return item.name === selected ||
            (selected === "Others" &&
             item.name === "Others & References");
        });

        if (category) {
          showSubcategories(category.name);
        }
      }

    });

  });

  backButton.addEventListener("click", goBack);

  function searchLibrary() {

    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      showHome();
      return;
    }

    currentLevel = "home";
    browserTitle.textContent = "Search Results";
    browserDescription.textContent =
      "Matching categories, sections and book titles.";

    browserBreadcrumb.textContent = "Digital Library  ›  Search";
    backButton.hidden = false;
    bookGrid.innerHTML = "";

    let count = 0;

    libraryData.forEach(function (category) {

      if (category.name.toLowerCase().includes(query)) {
        const card = makeSearchCard(
          category.name,
          "Library collection",
          function () {
            showSubcategories(category.name);
          },
          category.cover,
          category.icon
        );
        bookGrid.appendChild(card);
        count++;
      }

      category.subcategories.forEach(function (subcategory) {

        if (subcategory.toLowerCase().includes(query)) {
          const card = makeSearchCard(
            subcategory,
            category.name,
            function () {
              showBooks(category.name, subcategory);
            },
            category.cover,
            category.icon
          );
          bookGrid.appendChild(card);
          count++;
        }

        const books = category.books[subcategory] || [];

        books.forEach(function (book) {

         if (
  String(book.bookId || "").toLowerCase().includes(query) ||
  book.title.toLowerCase().includes(query) ||
  String(book.englishTitle || "").toLowerCase().includes(query)
) {
            const card = makeSearchCard(
              book.title,
              subcategory,
              function () {
                currentCategory = category.name;
                currentSubcategory = subcategory;
                showBookDetails(book);
              },
              category.cover,
              "📘"
            );
            bookGrid.appendChild(card);
            count++;
          }

        });

      });

    });

    emptyMessage.textContent = "No matching resources found.";
    emptyMessage.hidden = count !== 0;
  }

  function makeSearchCard(title, label, action, cover, icon) {

    const card = document.createElement("article");
    card.className = "book-card browser-card";

    card.innerHTML = `
      <div class="book-cover ${cover}">${icon}</div>
      <div class="book-info">
        <span class="book-category">${label}</span>
        <h3>${title}</h3>
        <p>Tap to explore.</p>
      </div>
    `;

    card.addEventListener("click", action);

    return card;
  }

  searchButton.addEventListener("click", searchLibrary);

  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") searchLibrary();
  });

  searchInput.addEventListener("input", searchLibrary);

  clearButton.addEventListener("click", function () {

    searchInput.value = "";

    categoryButtons.forEach(function (button) {
      button.classList.remove("active");
    });

    showHome();

  });

  
  // KGKHS OPEN DIGITAL BOOKS

  const openDigitalResources = {
    "Odia Books": [
      {
        title: "ପଦ୍ମପାଖୁଡ଼ା (Padmapakhuda)",
        author: "Padma Charan Pattanaik",
        type: "Poetry",
        year: "1936",
        source: "Odiapedia / Odia Bibhaba",
        url: "https://odiapedia.com/library/padmapakhuda-1936"
      },
      {
        title: "ପୁଷ୍ପମାଳା (Puspamala)",
        author: "Fakir Mohan Senapati",
        type: "Poetry",
        year: "1894",
        source: "Odiapedia",
        url: "https://odiapedia.com/library/puspamala-1894"
      },
      {
        title: "କବିତାବଳୀ (Kabitabali)",
        author: "Radhanath Ray",
        type: "Poetry",
        year: "1924",
        source: "Odiapedia / Odia Bibhaba",
        url: "https://odiapedia.com/library/kabitabali-1924"
      },
      {
        title: "ଲକ୍ଷ୍ମୀକାନ୍ତ ମହାପାତ୍ରଙ୍କ ଶ୍ରେଷ୍ଠ ଗଳ୍ପ",
        author: "Laxmikanta Mohapatra",
        type: "Stories",
        year: "2012 scan",
        source: "Odiapedia / Odia Bibhaba",
        url: "https://odiapedia.com/library/lakshmikanta-mahapatranka-srestha-galpa-2012"
      },
      {
        title: "ଓଡ଼ିଆଙ୍କ କାନ୍ଦଣା (Odianka Kandana)",
        author: "Kuntala Kumari Sabat",
        type: "Poetry",
        year: "1936",
        source: "Odiapedia",
        url: "https://odiapedia.com/library/odianka-kandana-1936"
      }
       ],

     "Question Banks": {
       "Class VIII": [],
       "Class IX": [],
       "Class X": [
         {
           title: "Class X – MIL Odia Question Bank",
           author: "KGKHS Beldandia",
           type: "Short and Long Questions",
           year: "Class X",
           source: "KGKHS Digital Library",
           url: "https://kgkhs1992-bld.github.io/class-x-mil-odia-question-bank.pdf"
         },
         {
           title: "Class X – Second Language English (SLE) Question Bank",
           author: "KGKHS Beldandia",
           type: "Objective, Short and Long Questions",
           year: "Class X",
           source: "KGKHS Digital Library",
           url: "https://kgkhs1992-bld.github.io/class-x-sle-english-question-bank.pdf"
         }
         
         ,
         {
           title: "Class X – Mathematics Question Bank",
           author: "KGKHS Beldandia",
           type: "Model Question Set",
           year: "Class X",
           source: "KGKHS Digital Library",
           url: "https://kgkhs1992-bld.github.io/Mathematics.pdf"
         },
         {
           title: "Class X – General Science Question Bank",
           author: "KGKHS Beldandia",
           type: "Model Question Set",
           year: "Class X",
           source: "KGKHS Digital Library",
           url: "https://kgkhs1992-bld.github.io/General_Science.pdf"
         },
         {
           title: "Class X – Social Science Question Bank",
           author: "KGKHS Beldandia",
           type: "Model Question Set",
           year: "Class X",
           source: "KGKHS Digital Library",
           url: "https://kgkhs1992-bld.github.io/Social_Science.pdf"
         },
         {
           title: "Class X – Third Language Hindi Question Bank",
           author: "KGKHS Beldandia",
           type: "Model Question Set",
           year: "Class X",
           source: "KGKHS Digital Library",
           url: "https://kgkhs1992-bld.github.io/Third_Language_Hindi.pdf"
         },
         {
           title: "Class X – Third Language Sanskrit Question Bank",
           author: "KGKHS Beldandia",
           type: "Model Question Set",
           year: "Class X",
           source: "KGKHS Digital Library",
           url: "https://kgkhs1992-bld.github.io/Third_Language_Sanskrit.pdf"
         }

       ]
     },

    
"English Books": {
  "Class VIII": [
    {
      title: "Feathered Friend – English VIII",
      author: "KGKHS Beldandia",
      type: "Odia Translation & Vocabulary Guide",
      year: "Class VIII",
      source: "KGKHS Digital Library",
      url: "https://kgkhs1992-bld.github.io/Feathered_Friend_English_VIII.pdf"
    },
    {
      title: "Stories by English Authors: England",
      author: "Charles Reade and others",
      type: "Supplementary Short Stories",
      year: "Class VIII",
      source: "Project Gutenberg",
      url: "https://www.gutenberg.org/ebooks/6039"
    },
    {
      title: "Three Hundred Aesop's Fables",
      author: "Aesop (Translated by George Fyler Townsend)",
      type: "Fables and Moral Stories",
      year: "Class VIII",
      source: "Project Gutenberg",
      url: "https://www.gutenberg.org/ebooks/21"
    }
  ],
  "Class IX": [
    {
      title: "Short Stories for High Schools",
      author: "Rosa Mary Redding Mikels",
      type: "Supplementary Short Stories",
      year: "Class IX",
      source: "Project Gutenberg",
      url: "https://www.gutenberg.org/ebooks/50543"
    },
    {
      title: "A Book of English Prose",
      author: "Percy Lubbock",
      type: "English Prose Reader",
      year: "Class IX",
      source: "Project Gutenberg",
      url: "https://www.gutenberg.org/ebooks/19811"
    }
  ],
  "Class X": [
    {
      title: "A Collection of Short-Stories",
      author: "L. A. Pittenger (Editor)",
      type: "Supplementary Short Stories",
      year: "Class X",
      source: "Project Gutenberg",
      url: "https://www.gutenberg.org/ebooks/12732"
    }
      ]
    },

    "Patrika / Magazines": [
      {
        title: "ଅବିସ୍ମରଣୀୟ ଅଭିଯାତ୍ରୀ",
        author: "Karua Gadadhar Kar High School, Beldandia",
        type: "School Commemorative Magazine – Odia and English",
        year: "2026",
        source: "KGKHS Digital Library",
        url: "https://kgkhs1992-bld.github.io/Digital-Magazines/Abismaraniya%20Abhijatri-.pdf"
      }
    ]
  };

  const openDigitalButtons =
    document.querySelectorAll(".open-digital-card");

  const openDigitalTitle =
    document.getElementById("openDigitalTitle");

  const openDigitalMessage =
    document.getElementById("openDigitalMessage");

  const openDigitalBookGrid =
    document.getElementById("openDigitalBookGrid");

  
  openDigitalButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const selectedCategory = button.dataset.openCategory;

      openDigitalTitle.textContent = selectedCategory;
      openDigitalBookGrid.innerHTML = "";

      openDigitalButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

    if (selectedCategory === "English Books" || selectedCategory === "Question Banks") {
      const classes = openDigitalResources[selectedCategory];
     openDigitalMessage.textContent =
  "Select your class to explore available resources.";
        Object.keys(classes).forEach(function (className) {

          const card = document.createElement("article");
          card.className = "open-digital-resource-card";

          const title = document.createElement("h4");
          title.textContent = className;

          const description = document.createElement("p");
         description.textContent = "Explore class resources.";
          card.appendChild(title);
          card.appendChild(description);

          card.addEventListener("click", function () {

          openDigitalTitle.textContent =
  selectedCategory + " – " + className;
            openDigitalBookGrid.innerHTML = "";

            const books = classes[className];

            openDigitalMessage.textContent =
              books.length
                ?"Available resources."
             :  "New resources will be added to this class soon."
            books.forEach(function (book) {

              const bookCard = document.createElement("article");
              bookCard.className = "open-digital-resource-card";

              const heading = document.createElement("h4");
              heading.textContent = book.title;

              const author = document.createElement("p");
              author.textContent = "Author: " + book.author;

              const type = document.createElement("p");
              type.textContent = book.type;

              const source = document.createElement("p");
              source.textContent = "Source: " + book.source;

              const link = document.createElement("a");
              link.href = book.url;
              link.target = "_blank";
              link.rel = "noopener noreferrer";
              link.className = "pdf-link";
              link.textContent = "Open / Read Book";

              bookCard.appendChild(heading);
              bookCard.appendChild(author);
              bookCard.appendChild(type);
              bookCard.appendChild(source);
              bookCard.appendChild(link);

              openDigitalBookGrid.appendChild(bookCard);

            });

          });

          openDigitalBookGrid.appendChild(card);

        });

        return;
      }

      const resources = openDigitalResources[selectedCategory] || [];

      if (resources.length === 0) {
        openDigitalMessage.textContent =
          "New resources will be added to this category after verification.";
        return;
      }

      openDigitalMessage.textContent =
        resources.length + " verified reading resources. Select a book to read.";

      resources.forEach(function (book) {

        const card = document.createElement("article");
        card.className = "open-digital-resource-card";

        const title = document.createElement("h4");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const type = document.createElement("p");
        type.textContent = book.type + " | " + book.year;

        const source = document.createElement("p");
        source.textContent = "Source: " + book.source;

        const link = document.createElement("a");
        link.href = book.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "pdf-link";
        link.textContent = "Open / Read Book";

        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(type);
        card.appendChild(source);
        card.appendChild(link);

        openDigitalBookGrid.appendChild(card);

      });

    });

  });

  // END KGKHS OPEN DIGITAL BOOKS


 loadSupabaseLibrary().then(function () {
  showHome();
}).catch(function (error) {
  console.error("Library startup error:", error);
  showHome();
});

});



// =====================================================
// KGKHS LIBRARY ADMIN - SAFE CATALOGUE MANAGEMENT
// Excel Import + Search + Edit + History + Restore
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

  const SUPABASE_URL = "https://tpnsjuajpsrclzbyqldt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_BJJsT6hN4F1wHIrncc-mFw_YaAvaPZx";
  const ADMIN_UID = "6c7b8495-76af-4d41-a05a-f57f88c7475c";

  const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  const el = id => document.getElementById(id);

  const panel = el("libraryAdminPanel");
  const toggle = el("libraryAdminToggle");
  const loginBox = el("libraryAdminLogin");
  const workspace = el("libraryAdminWorkspace");
  const loginStatus = el("libraryAdminLoginStatus");
  const uploadStatus = el("libraryAdminUploadStatus");
  const previewBox = el("libraryExcelPreview");
  const confirmButton = el("libraryConfirmButton");

  let preparedRows = [];
  let validPreview = false;
  let selectedBook = null;

  if (!panel || !toggle || !loginBox || !workspace) return;

  function message(element, text, error = false) {
    if (!element) return;
    element.textContent = text;
    element.style.color = error ? "#b00020" : "#176b35";
  }

  function makeElement(tag, text = "") {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function addField(parent, labelText, id, value = "") {
    const label = makeElement("label", labelText);
    label.style.display = "block";
    label.style.marginTop = "8px";

    const input = document.createElement("input");
    input.id = id;
    input.value = value ?? "";
    input.style.width = "100%";
    input.style.padding = "9px";
    input.style.boxSizing = "border-box";

    label.appendChild(input);
    parent.appendChild(label);
    return input;
  }

  function showWorkspace(user) {
    loginBox.hidden = true;
    workspace.hidden = false;

    const signedIn = el("libraryAdminSignedInAs");
    if (signedIn) {
      signedIn.textContent = user.email || "Authorised Admin";
    }

    createManagementTools();
  }

  async function checkAdmin() {
    const { data, error } = await client.auth.getUser();

    if (error || !data.user || data.user.id !== ADMIN_UID) {
      await client.auth.signOut();
      loginBox.hidden = false;
      workspace.hidden = true;
      return false;
    }

    showWorkspace(data.user);
    return true;
  }

  toggle.addEventListener("click", async function () {
    panel.hidden = !panel.hidden;

    if (!panel.hidden) {
      await checkAdmin();
      panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });

  // ADMIN LOGIN
  el("libraryAdminLoginButton").addEventListener("click", async function () {
    const email = el("libraryAdminEmail").value.trim();
    const password = el("libraryAdminPassword").value;

    if (!email || !password) {
      message(loginStatus, "Enter Admin email and password.", true);
      return;
    }

    message(loginStatus, "Checking Admin credentials...");

    const { data, error } = await client.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      message(loginStatus, error.message, true);
      return;
    }

    if (!data.user || data.user.id !== ADMIN_UID) {
      await client.auth.signOut();
      message(loginStatus, "This account is not authorised.", true);
      return;
    }

    message(loginStatus, "Admin login successful.");
    showWorkspace(data.user);
  });

  // LOGOUT
  el("libraryAdminLogoutButton").addEventListener("click", async function () {
    await client.auth.signOut();

    loginBox.hidden = false;
    workspace.hidden = true;
    preparedRows = [];
    validPreview = false;

    if (confirmButton) confirmButton.disabled = true;
    if (previewBox) previewBox.replaceChildren();

    message(loginStatus, "You have logged out.");
  });

  function normalise(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function getValue(row, aliases) {
    const keys = Object.keys(row);

    for (const alias of aliases) {
      const target = normalise(alias);
      const found = keys.find(key => normalise(key) === target);

      if (found !== undefined) return row[found];
    }

    return "";
  }

  function clean(value) {
    if (value === undefined || value === null) return null;
    const result = String(value).trim();
    return result === "" ? null : result;
  }

  function makeBook(row) {
    const combined = clean(getValue(row, [
      "Edition / Year / Price",
      "Edition Year Price",
      "Edition"
    ]));

    const quantityRaw = clean(getValue(row, [
      "NUMBER OF BOOKS",
      "Number of Books",
      "Quantity"
    ]));

    const explicitPdf = clean(getValue(row, [
      "PDF URL",
      "PDF Link",
      "Digital Link"
    ]));
    const coverUrl = clean(getValue(row, [
      "Cover Image URL",
      "Cover URL",
      "Book Cover URL",
      "Cover Image Link"
    ]));
    const pdfMatch = combined
      ? combined.match(/https?:\/\/[^\s]+/i)
      : null;

    const priceMatch = combined
      ? combined.match(/(?:₹|Rs\.?)\s*([\d,]+(?:\.\d{1,2})?)/i)
      : null;

    const quantity = quantityRaw === null
      ? null
      : Number(quantityRaw);
const ebookRaw = clean(getValue(row, [
    "E-book",
    "Ebook",
    "E-Book",
    "E-book Available",
    "E-book Available (Yes/No)"
]));

const ebookAvailable = /^yes$/i.test(ebookRaw)
    ? true
    : /^no$/i.test(ebookRaw)
    ? false
    : null;
    return {
      book_id: clean(getValue(row, ["Book ID", "Book_ID", "ID"])),
      title_odia: clean(getValue(row, [
        "Title (Odia / Original)",
        "Title Odia Original",
        "Odia Title",
        "Title"
      ])),
      title_english: clean(getValue(row, [
        "English / Alternate Title",
        "English Title",
        "Alternate Title"
      ])),
      author: clean(getValue(row, [
        "Author / Translator",
        "Author",
        "Translator"
      ])),
      publisher: clean(getValue(row, ["Publisher"])),
      edition: combined,
      edition_year_price: combined,
      main_category: clean(getValue(row, [
        "Main Category",
        "Category"
      ])),
      subcategory: clean(getValue(row, [
        "Subcategory",
        "Sub Category"
      ])),
      price: priceMatch
        ? Number(priceMatch[1].replace(/,/g, ""))
        : null,
      quantity,
      ebook_available: ebookAvailable,
      condition: clean(getValue(row, [
        "CONDITION OF THE BOOK",
        "Condition of Book",
        "Condition"
      ])),
     cover_url: coverUrl,
pdf_url: explicitPdf || (pdfMatch ? pdfMatch[0] : null),
      notes: clean(getValue(row, [
        "Notes / Verification",
        "Notes",
        "Verification"
      ]))
    };
  }

  // EXCEL PREVIEW
  el("libraryPreviewButton").addEventListener("click", async function () {
    validPreview = false;
    preparedRows = [];
    confirmButton.disabled = true;
    previewBox.replaceChildren();

    if (!await checkAdmin()) {
      message(uploadStatus, "Please log in as authorised Admin.", true);
      return;
    }

    const file = el("libraryExcelFile").files[0];

    if (!file) {
      message(uploadStatus, "Please select an Excel file.", true);
      return;
    }

    if (!window.XLSX) {
      message(uploadStatus, "Excel reader is unavailable. Refresh the page.", true);
      return;
    }

    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array" });

      const sheet = workbook.Sheets["Library Catalogue"] ||
        workbook.Sheets[workbook.SheetNames[0]];

      const rawRows = XLSX.utils.sheet_to_json(sheet, {
        defval: ""
      });

      if (!rawRows.length) {
        message(uploadStatus, "No book records found.", true);
        return;
      }

      preparedRows = rawRows.map(makeBook);

      const errors = [];
      const seen = new Set();

      preparedRows.forEach((book, index) => {
        const rowNumber = index + 2;

        if (!book.book_id) {
          errors.push("Row " + rowNumber + ": Book ID is missing.");
        } else if (seen.has(book.book_id)) {
          errors.push("Row " + rowNumber + ": Duplicate ID " + book.book_id);
        } else {
          seen.add(book.book_id);
        }

        if (book.quantity !== null &&
            (!Number.isInteger(book.quantity) || book.quantity < 0)) {
          errors.push("Row " + rowNumber + ": Invalid quantity.");
        }

        if (book.price !== null &&
            (!Number.isFinite(book.price) || book.price < 0)) {
          errors.push("Row " + rowNumber + ": Invalid price.");
        }
      });

      const table = document.createElement("table");
      table.style.width = "100%";
      table.style.borderCollapse = "collapse";

           const headings = [
        "Book ID",
        "Odia Title",
        "English Title",
        "Author",
        "Publisher",
        "Edition / Year / Price",
        "Main Category",
        "Subcategory",
        "Price",
        "Quantity",
        "E-book Available",
        "Condition",
        "Cover Image URL",
        "PDF URL"
      ];

      const header = document.createElement("tr");

      headings.forEach(name => {
        const th = makeElement("th", name);
        th.style.border = "1px solid #ccc";
        th.style.padding = "8px";
        header.appendChild(th);
      });

      table.appendChild(header);

      preparedRows.forEach(book => {
        const tr = document.createElement("tr");

        [
          book.book_id,
          book.title_odia,
          book.title_english,
          book.author,
          book.publisher,
          book.edition,
          book.main_category,
          book.subcategory,
          book.price === null ? "" : "₹" + book.price,
          book.quantity,
          book.ebook_available === true ? "Yes" :
          book.ebook_available === false ? "No" : "",
          book.condition,
          book.cover_url,
          book.pdf_url
        ].forEach(value => {
          const td = makeElement("td", value === null ? "" : String(value));
          td.style.border = "1px solid #ccc";
          td.style.padding = "8px";
          tr.appendChild(td);
        });

        table.appendChild(tr);
      });

      const scrollBox = document.createElement("div");
      scrollBox.style.maxHeight = "400px";
      scrollBox.style.overflow = "auto";
      scrollBox.appendChild(table);
      previewBox.appendChild(scrollBox);

      if (errors.length) {
        message(
          uploadStatus,
          "Validation failed: " + errors.length +
          " issue(s). First issue: " + errors[0],
          true
        );
        return;
      }

      validPreview = true;
      confirmButton.disabled = false;

      message(
        uploadStatus,
        "Preview successful: " + preparedRows.length +
        " records. No duplicate IDs or invalid values found."
      );

    } catch (error) {
      message(uploadStatus, "Excel reading error: " + error.message, true);
    }
  });

  // SAFE EXCEL IMPORT THROUGH SUPABASE FUNCTION
  confirmButton.addEventListener("click", async function () {
    if (!validPreview || !preparedRows.length) {
      message(uploadStatus, "Please preview the Excel file first.", true);
      return;
    }

    if (!await checkAdmin()) {
      message(uploadStatus, "Admin authorisation failed.", true);
      return;
    }

    if (!confirm(
      "Import " + preparedRows.length +
      " records? Existing matching IDs will be updated safely."
    )) return;

    confirmButton.disabled = true;
    message(uploadStatus, "Importing records. Please wait...");

    try {
      const file = el("libraryExcelFile").files[0];

      const { data, error } = await client.rpc("library_import_books", {
        p_file_name: file ? file.name : "Excel upload",
        p_rows: preparedRows
      });

      if (error) throw error;

      message(
        uploadStatus,
        "Import completed. " + JSON.stringify(data)
      );

      validPreview = false;
      preparedRows = [];

    } catch (error) {
      message(uploadStatus, "Import failed: " + error.message, true);
      confirmButton.disabled = false;
    }
  });

  // DYNAMIC SEARCH, EDIT AND HISTORY WORKSPACE
  function createManagementTools() {
    if (el("librarySafeManagementTools")) return;

    const area = document.createElement("section");
    area.id = "librarySafeManagementTools";
    area.style.marginTop = "25px";
    area.style.padding = "15px";
    area.style.border = "1px solid #ccc";
    area.style.borderRadius = "10px";

    area.appendChild(makeElement("h3", "Search and Edit Book Records"));

    const search = addField(
      area,
      "Search by Book ID or title",
      "safeLibrarySearch"
    );

    const searchButton = makeElement("button", "Search Books");
    searchButton.type = "button";
    area.appendChild(searchButton);

    const results = document.createElement("div");
    results.id = "safeLibraryResults";
    area.appendChild(results);

    const editArea = document.createElement("div");
    editArea.id = "safeLibraryEditArea";
    area.appendChild(editArea);

    area.appendChild(makeElement("h3", "Book Change History"));

    const historyArea = document.createElement("div");
    historyArea.id = "safeLibraryHistory";
    area.appendChild(historyArea);

    const historyButton = makeElement("button", "Load Import History");
    historyButton.type = "button";
    area.appendChild(historyButton);

    const importHistory = document.createElement("div");
    importHistory.id = "safeLibraryImportHistory";
    area.appendChild(importHistory);
        const recycleBinButton = makeElement("button", "View Recycle Bin");
    recycleBinButton.type = "button";
    area.appendChild(recycleBinButton);

    const recycleBinArea = document.createElement("div");
    recycleBinArea.id = "safeLibraryRecycleBin";
    area.appendChild(recycleBinArea);

    workspace.appendChild(area);

    searchButton.addEventListener("click", searchBooks);
    historyButton.addEventListener("click", loadImportHistory);
    recycleBinButton.addEventListener("click", loadRecycleBin);

    search.addEventListener("keydown", event => {
      if (event.key === "Enter") searchBooks();
    });
  }

  async function searchBooks() {
    if (!await checkAdmin()) return;

    const term = el("safeLibrarySearch").value.trim();
    const results = el("safeLibraryResults");
    results.replaceChildren();

    if (!term) {
      results.textContent = "Enter a Book ID or title.";
      return;
    }

    let query = client
  .from("library_books")
  .select("*")
  .eq("is_deleted", false)
  .limit(50);
    if (/^[a-zA-Z0-9_-]+$/.test(term)) {
      query = query.or(
        "book_id.eq." + term +
        ",title_odia.ilike.%" + term +
        "%,title_english.ilike.%" + term + "%"
      );
    } else {
      query = query.or(
        "title_odia.ilike.%" + term +
        "%,title_english.ilike.%" + term + "%"
      );
    }

    const { data, error } = await query;

    if (error) {
      results.textContent = error.message;
      return;
    }

    if (!data.length) {
      results.textContent = "No matching books found.";
      return;
    }

    data.forEach(book => {
      const button = makeElement(
        "button",
        book.book_id + " — " +
        (book.title_odia || book.title_english || "Untitled")
      );

      button.type = "button";
      button.style.display = "block";
      button.style.width = "100%";
      button.style.margin = "5px 0";
      button.style.padding = "10px";
      button.style.textAlign = "left";

      button.addEventListener("click", () => showBookEditor(book));
      results.appendChild(button);
    });
  }

  function showBookEditor(book) {
    selectedBook = book;

    const area = el("safeLibraryEditArea");
    area.replaceChildren();
    area.appendChild(makeElement("h3", "Edit Book: " + book.book_id));

     const fields = [
  ["title_odia", "Odia Title"],
  ["title_english", "English Title"],
  ["author", "Author"],
  ["publisher", "Publisher"],
  ["edition", "Edition"],
  ["edition_year_price", "Edition / Year / Price"],
  ["main_category", "Main Category"],
  ["subcategory", "Subcategory"],
  ["price", "Price"],
  ["quantity", "Quantity"],
  ["ebook_available", "E-book Available (Yes/No)"],
  ["condition", "Condition"],
  ["cover_url", "Cover Image URL"],
  ["pdf_url", "PDF URL"],
  ["notes", "Notes"]
];

    fields.forEach(([key, label]) => {
  const value = key === "ebook_available"
    ? (book[key] === true ? "Yes" : book[key] === false ? "No" : "")
    : (book[key] ?? "");

  addField(area, label, "safeEdit_" + key, value);
});

    const save = makeElement("button", "Save Correction");
    save.type = "button";
    area.appendChild(save);
    const deleteButton = makeElement("button", "Move to Recycle Bin");
    deleteButton.type = "button";
    deleteButton.style.background = "#b42318";
    deleteButton.style.color = "#ffffff";
    deleteButton.style.padding = "10px";
    deleteButton.style.margin = "8px";
    deleteButton.style.border = "none";
    deleteButton.style.borderRadius = "6px";
    area.appendChild(deleteButton);
    const status = makeElement("p", "");
    area.appendChild(status);

    const historyButton = makeElement("button", "View This Book's History");
    historyButton.type = "button";
    area.appendChild(historyButton);

    save.addEventListener("click", () => saveBookCorrection(status));
    deleteButton.addEventListener("click", () => moveBookToRecycleBin(status));
    historyButton.addEventListener("click", () => loadBookHistory(book.book_id));
  }
    async function moveBookToRecycleBin(status) {
    if (!selectedBook || !await checkAdmin()) return;

    const book = selectedBook;

    if (!confirm(
      "Move " + book.book_id +
      " to the Recycle Bin? You can restore it later."
    )) return;

    try {
      const { data: userData, error: userError } =
        await client.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Admin session not available.");
      }

      const { data, error } = await client
        .from("library_books")
        .update({
          is_deleted: true,
          deleted_at: new Date().toISOString(),
          deleted_by: userData.user.id
        })
        .eq("book_id", book.book_id)
        .eq("is_deleted", false)
        .select("book_id");

      if (error) throw error;

      if (!data || !data.length) {
        throw new Error("Book was not moved. Check database permissions.");
      }

      selectedBook = null;
      el("safeLibraryEditArea").replaceChildren();

      message(status, "Book moved to Recycle Bin successfully.");
      await searchBooks();

    } catch (error) {
      message(status, "Move failed: " + error.message, true);
    }
    }
    async function loadRecycleBin() {
    if (!await checkAdmin()) return;

    const area = el("safeLibraryRecycleBin");
    area.replaceChildren();
    area.appendChild(makeElement("h3", "Recycle Bin"));

    const { data, error } = await client
      .from("library_books")
      .select("*")
      .eq("is_deleted", true)
      .order("deleted_at", { ascending: false });

    if (error) {
      area.textContent = "Unable to load Recycle Bin: " + error.message;
      return;
    }

    if (!data || !data.length) {
      area.appendChild(makeElement("p", "Recycle Bin is empty."));
      return;
    }

    data.forEach(book => {
      const item = document.createElement("div");
      item.style.padding = "10px";
      item.style.border = "1px solid #ccc";
      item.style.margin = "8px 0";

      item.appendChild(makeElement(
        "p",
        book.book_id + " — " +
        (book.title_odia || book.title_english || "Untitled")
      ));

      const restoreButton = makeElement("button", "Restore Book");
      restoreButton.type = "button";

      restoreButton.addEventListener("click", async () => {
        if (!await checkAdmin()) return;

        if (!confirm("Restore " + book.book_id + " to the library?")) return;

        const { data: restored, error: restoreError } = await client
          .from("library_books")
          .update({
            is_deleted: false,
            deleted_at: null,
            deleted_by: null
          })
          .eq("book_id", book.book_id)
          .eq("is_deleted", true)
          .select("book_id");

        if (restoreError) {
          alert("Restore failed: " + restoreError.message);
          return;
        }

        if (!restored || !restored.length) {
          alert("Book was not restored. Check database permissions.");
          return;
        }

        alert("Book restored successfully: " + book.book_id);
        await loadRecycleBin();
      });

      item.appendChild(restoreButton);
      area.appendChild(item);
    });
    }

  async function saveBookCorrection(status) {
    if (!selectedBook || !await checkAdmin()) return;

    const keys = [
  "title_odia", "title_english", "author", "publisher",
  "edition", "edition_year_price", "main_category",
  "subcategory", "price", "quantity", "ebook_available",
  "condition", "cover_url", "pdf_url", "notes"
];

const changes = {};

keys.forEach(key => {
  const value = el("safeEdit_" + key).value.trim();

  if (value !== "") {
    if (key === "ebook_available") {
      if (/^yes$/i.test(value)) {
        changes[key] = true;
      } else if (/^no$/i.test(value)) {
        changes[key] = false;
      } else {
        throw new Error("E-book Available must be Yes or No.");
      }
    } else if (key === "price" || key === "quantity") {
      const number = Number(value);
      if (!Number.isFinite(number) || number < 0) {
        throw new Error("Invalid " + key + " value.");
      }
      changes[key] = number;
    } else {
      changes[key] = value;
    }
  }
});

    try {
      const { error } = await client
        .from("library_books")
        .update(changes)
        .eq("book_id", selectedBook.book_id);

      if (error) throw error;

      message(status, "Book correction saved successfully.");
      await window.loadSupabaseLibrary();
      await loadBookHistory(selectedBook.book_id);

    } catch (error) {
      message(status, "Save failed: " + error.message, true);
    }
  }

  async function loadBookHistory(bookId) {
    if (!await checkAdmin()) return;

    const area = el("safeLibraryHistory");
    area.replaceChildren();

    const { data, error } = await client
      .from("library_book_history")
      .select("*")
      .eq("book_id", bookId)
      .order("changed_at", { ascending: false })
      .limit(30);

    if (error) {
      area.textContent = error.message;
      return;
    }

    if (!data || !data.length) {
      area.textContent = "No history records found.";
      return;
    }

    data.forEach(record => {
      const item = document.createElement("div");
      item.style.padding = "10px";
      item.style.borderBottom = "1px solid #ddd";

      const date = record.changed_at
        ? new Date(record.changed_at).toLocaleString()
        : "Date unavailable";

      item.appendChild(makeElement("p", date + " — " + (record.action || "Change")));

      const restore = makeElement("button", "Restore This Version");
      restore.type = "button";
      item.appendChild(restore);

      restore.addEventListener("click", () => restoreBookVersion(record));

      area.appendChild(item);
    });
  }

  async function restoreBookVersion(record) {
    if (!await checkAdmin()) return;

    const oldData = record.old_data || record.old_record || record.book_data;

    if (!oldData || !oldData.book_id) {
      alert("This history record does not contain a restorable book version.");
      return;
    }

    if (!confirm(
      "Restore the previous version of " + oldData.book_id +
      "? The current version will be recorded in history."
    )) return;

    const keys = [
      "title_odia", "title_english", "author", "publisher",
      "edition", "edition_year_price", "main_category",
      "subcategory", "price", "quantity", "condition",
      "cover_url", "pdf_url", "notes"
    ];

    const restored = {};
    keys.forEach(key => {
      restored[key] = oldData[key] ?? null;
    });

    const { error } = await client
      .from("library_books")
      .update(restored)
      .eq("book_id", oldData.book_id);

    if (error) {
      alert("Restore failed: " + error.message);
      return;
    }

    alert("Previous version restored successfully.");
    await searchBooks();
    await loadBookHistory(oldData.book_id);
  }

  async function loadImportHistory() {
    if (!await checkAdmin()) return;

    const area = el("safeLibraryImportHistory");
    area.replaceChildren();

    const { data, error } = await client
      .from("library_import_history")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) {
      area.textContent = error.message;
      return;
    }

    if (!data || !data.length) {
      area.textContent = "No import history found.";
      return;
    }

    data.forEach(record => {
      const line = makeElement(
        "p",
        (record.file_name || "Excel upload") +
        " — " +
        (record.created_at
          ? new Date(record.created_at).toLocaleString()
          : "Date unavailable")
      );

      area.appendChild(line);
    });
  }

  // RESTORE EXISTING AUTHORISED SESSION
  checkAdmin();

});

