import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronDown, Plus, Search, MessageCircle } from 'lucide-react';
import './styles/FAQ.css';

/* ── FAQ Data ── */
const faqData = [
  {
    category: 'Menu & Customization',
    items: [
      {
        q: 'What are the gravy and patty options for the Julian Breakfast?',
        a: 'We offer a variety of choices to suit your preference! For the gravy, you can choose between Pork or Beef. For the patties, we have Pork, Chicken, or Beef.',
      },
      {
        q: 'Can I change the eggs in my breakfast set from fried eggs to scrambled eggs?',
        a: 'Certainly! We are happy to customize your eggs. Just let our staff know your preference when ordering.',
      },
      {
        q: 'Is it possible to order the French Toast without any filling?',
        a: 'Yes, absolutely! We can prepare the French Toast plain (without filling) for you upon request.',
      },
    ],
  },
  {
    category: 'General Information',
    items: [
      {
        q: 'What is Qulture Lounge & Restaurant?',
        a: 'Qulture Lounge & Restaurant is an exclusive American Southern brunch and dinner spot located in Pattaya, Thailand. By day, our Cafe serves delicious breakfast and brunch. By night, our Bar transforms into a vibrant lounge offering handcrafted cocktails, wood-fired BBQ dinners, and live music.',
      },
      {
        q: 'Where are you located?',
        a: (
          <>
            We actually have two locations right on the same block in Pattaya!
            <ul className="faq-item__answer-list">
              <li><strong>Qulture Lounge &amp; Cafe</strong> (Breakfast/Brunch): 29/1130 M.12 Nongprue Bang Lamung, Chonburi 20150</li>
              <li><strong>Qulture Lounge &amp; Bar</strong> (Cocktails/Dinner): 29/1108 M.12 Nongprue, Bang Lamung, Chonburi 20150</li>
            </ul>
          </>
        ),
        searchText: 'We actually have two locations right on the same block in Pattaya Qulture Lounge Cafe Breakfast Brunch Bar Cocktails Dinner Nongprue Bang Lamung Chonburi',
      },
      {
        q: 'What are your opening hours?',
        a: (
          <>
            Our hours depend on whether you are visiting the Cafe or the Bar:
            <ul className="faq-item__answer-list">
              <li><strong>Cafe</strong> (Breakfast/Brunch): Monday – Saturday, 8:00 AM – 5:00 PM</li>
              <li><strong>Bar</strong> (Cocktails/Dinner): Tuesday – Sunday, 3:00 PM – 11:00 PM</li>
            </ul>
          </>
        ),
        searchText: 'Our hours depend on whether you are visiting the Cafe or the Bar Cafe Breakfast Brunch Monday Saturday 8 AM 5 PM Bar Cocktails Dinner Tuesday Sunday 3 PM 11 PM',
      },
      {
        q: 'Who is the chef behind the food at Qulture?',
        a: 'Our incredible menus are curated by Chef Brandon! He brings a true, authentic taste of the US to Pattaya, specializing in American Southern comfort food, wood-fired Santa Maria style BBQ, and elevated dinner dishes.',
      },
    ],
  },
  {
    category: 'Food, Drinks & Orders',
    items: [
      {
        q: 'What kind of food do you serve?',
        a: 'We offer the ultimate authentic American dining experience, curated by Chef Brandon. For brunch, you can enjoy classics like Real American Pancakes, French Toast, and Evelyn\'s Fried Chicken. For dinner, our menu features items like wood-fire Santa Maria style BBQ, fantastic wing appetizers, and black garlic mushroom pasta.',
      },
      {
        q: 'Do you serve alcohol?',
        a: 'Yes! Our Bar location features an extensive American-inspired handcrafted cocktail selection alongside our dinner menu.',
      },
      {
        q: 'Do you offer takeout or delivery?',
        a: 'Yes! If you want to enjoy our authentic American Southern cuisine from the comfort of your home, you can place a takeout order. Please contact the Cafe or Bar directly via phone or WhatsApp to place your order.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept cash, major credit cards, and standard Thai QR code bank transfers for your convenience.',
      },
      {
        q: 'What are the signature dishes at Qulture Lounge & Cafe?',
        a: (
          <>
            The Cafe features several fan-favorite and signature dishes, including:
            <ul className="faq-item__answer-list">
              <li><strong>Qulture&apos;s Famous Stuffed French Toast</strong> – Fresh Brioche bread stuffed with cream cheesecake topping and grilled with brown sugar and cinnamon.</li>
              <li><strong>Real American Breakfast</strong> – A classic platter with scrambled eggs, Jimmy Dean style sausage patties, bacon, hash brown, homestyle potatoes, and whole grain toast.</li>
              <li><strong>Real Homemade American Pancakes</strong> – Authentic American pancakes available in Original, Buttered Pecan, Banana Nut, or Nutella Chocolate Chip.</li>
              <li><strong>American Southern Style Oxtails</strong> – A best-seller featuring slow-braised oxtails with brown gravy, served over your choice of mash potatoes or rice.</li>
            </ul>
          </>
        ),
        searchText: 'The Cafe features several fan-favorite and signature dishes including Famous Stuffed French Toast Real American Breakfast Pancakes Southern Style Oxtails Brioche cream cheesecake scrambled eggs sausage patties bacon hash brown',
      },
      {
        q: 'What are the signature menu items at Qulture Lounge & Bar?',
        a: (
          <>
            When visiting the Bar for dinner, our most popular and signature items include:
            <ul className="faq-item__answer-list">
              <li><strong>Premium Steaks</strong> – Including the Aus Wagyu Ribeye and Aus Ribeye.</li>
              <li><strong>Blackened Grilled Salmon/Sea Bass</strong> – Served with a white wine lemon butter sauce over mashed potatoes with a side of broccoli.</li>
              <li><strong>Chicken Wings</strong> – Served with your choice of wet or dry sauce, or sauce on the side.</li>
            </ul>
          </>
        ),
        searchText: 'When visiting the Bar for dinner our most popular and signature items include Premium Steaks Wagyu Ribeye Blackened Grilled Salmon Sea Bass white wine lemon butter Chicken Wings wet dry sauce',
      },
    ],
  },
  {
    category: 'Reservations, Events & Contact',
    items: [
      {
        q: 'Do I need to make a reservation?',
        a: (
          <>
            While walk-ins are welcome, we highly recommend booking a table in advance, especially for our special events or weekend brunches. You can reserve a spot for both the Cafe and the Bar directly through our website:
            <ul className="faq-item__answer-list">
              <li><a className="faq-item__link" href="https://qulturelounge.com/bar-reservations/" target="_blank" rel="noopener noreferrer">Bar Reservations</a></li>
              <li><a className="faq-item__link" href="https://qulturelounge.com/cafe-reservations/" target="_blank" rel="noopener noreferrer">Cafe Reservations</a></li>
            </ul>
          </>
        ),
        searchText: 'While walk-ins are welcome we highly recommend booking a table in advance reservation Bar Cafe website',
      },
      {
        q: 'Do you host live music or events?',
        a: 'Absolutely. Qulture Lounge is "more than just a cafe, it\'s a vibe." We regularly host events such as Jazz Thursdays, brunch parties, and live music nights.',
      },
      {
        q: 'Can I host a private event, birthday, or party at Qulture?',
        a: (
          <>
            Yes, Qulture Lounge &amp; Restaurant is a fantastic venue for celebrations! Whether it&apos;s a private brunch party at the Cafe or a lively dinner gathering at the Bar, we would love to host you. Please email us at{' '}
            <a className="faq-item__link" href="mailto:Info@qulturelounge.com">Info@qulturelounge.com</a>{' '}
            or message us on WhatsApp to discuss your event details.
          </>
        ),
        searchText: 'Yes Qulture Lounge Restaurant is a fantastic venue for celebrations private brunch party Cafe dinner gathering Bar email Info qulturelounge WhatsApp event birthday',
      },
      {
        q: 'How can I contact Qulture Lounge?',
        a: (
          <>
            You can reach out to us via phone, WhatsApp, or email:
            <ul className="faq-item__answer-list">
              <li><strong>Cafe Phone/WhatsApp:</strong>{' '}<a className="faq-item__link" href="tel:0801429870">080-142-9870</a></li>
              <li><strong>Bar Phone/WhatsApp:</strong>{' '}<a className="faq-item__link" href="tel:0801429175">080-142-9175</a></li>
              <li><strong>Email:</strong>{' '}<a className="faq-item__link" href="mailto:Info@qulturelounge.com">Info@qulturelounge.com</a></li>
            </ul>
          </>
        ),
        searchText: 'You can reach out to us via phone WhatsApp email Cafe 080-142-9870 Bar 080-142-9175 Info qulturelounge',
      },
    ],
  },
];

/* ── Helpers ── */
function getSearchableText(item) {
  return (
    item.q + ' ' + (item.searchText || (typeof item.a === 'string' ? item.a : ''))
  ).toLowerCase();
}

/* ── Components ── */

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="faq-item">
      <button className="faq-item__question" type="button" onClick={onToggle}>
        <span className="faq-item__question-text">{item.q}</span>
        <span className={`faq-item__question-icon${isOpen ? ' faq-item__question-icon--open' : ''}`}>
          <Plus size={18} strokeWidth={2.5} />
        </span>
      </button>
      <div className={`faq-item__answer-wrapper${isOpen ? ' faq-item__answer-wrapper--open' : ''}`}>
        <div className="faq-item__answer">{item.a}</div>
      </div>
    </div>
  );
}

function FAQCategory({ category, items, openItems, onToggleItem, defaultOpen }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="faq-category">
      <button
        className="faq-category__header"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="faq-category__name">{category}</span>
        <span className={`faq-category__icon${isOpen ? ' faq-category__icon--open' : ''}`}>
          <ChevronDown size={20} />
        </span>
      </button>
      <div className="faq-category__divider" />
      <div className={`faq-category__items${isOpen ? ' faq-category__items--open' : ''}`}>
        {items.map((item, idx) => {
          const key = `${category}-${idx}`;
          return (
            <FAQItem
              key={key}
              item={item}
              isOpen={!!openItems[key]}
              onToggle={() => onToggleItem(key)}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ── Main Page ── */

export default function FAQ() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (key) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Filter FAQ data based on search query
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return faqData;

    const query = searchQuery.toLowerCase();
    return faqData
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          getSearchableText(item).includes(query)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [searchQuery]);

  const hasResults = filteredData.length > 0;

  return (
    <div className="faq-page">
      {/* Nav Bar */}
      <div className="faq-navbar">
        <button
          className="faq-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="faq-navbar__title">FAQ</span>
      </div>

      {/* Search */}
      <div className="faq-search">
        <div className="faq-search__wrapper">
          <Search size={18} className="faq-search__icon" />
          <input
            className="faq-search__input"
            type="text"
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Body */}
      <div className="faq-body">
        {hasResults ? (
          <>
            {filteredData.map((section, idx) => (
              <FAQCategory
                key={section.category}
                category={section.category}
                items={section.items}
                openItems={openItems}
                onToggleItem={toggleItem}
                defaultOpen={!!searchQuery.trim() || idx === 0}
              />
            ))}

            {/* Contact CTA */}
            {!searchQuery.trim() && (
              <div className="faq-cta">
                <h3 className="faq-cta__title">Still have questions?</h3>
                <p className="faq-cta__desc">
                  Our team is ready to help you with anything.
                </p>
                <button
                  className="faq-cta__btn"
                  type="button"
                  onClick={() => navigate('/chat')}
                >
                  <MessageCircle size={18} />
                  Chat with us
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="faq-no-results">
            <p>No matching questions found.</p>
            <p>Try a different search term or chat with us for help.</p>
          </div>
        )}
      </div>
    </div>
  );
}
