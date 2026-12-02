(function () {
  'use strict';

  // Version 2 storage keys ensure fresh photographic catalog loads immediately
  const STORAGE_KEY_OFFERS = 'laqta_offers_v2';
  const STORAGE_KEY_BOOKINGS = 'laqta_bookings_v2';
  const STORAGE_KEY_PROFILE = 'laqta_profile_v2';
  const STORAGE_KEY_FAVS = 'laqta_favs_v2';

  const AREAS = [
    { id: 'المختلط', label: 'المختلط', city: 'المنصورة', defaultDelivery: 15, eta: '25 - 35 دقيقة' },
    { id: 'شارع جيهان', label: 'شارع جيهان', city: 'المنصورة', defaultDelivery: 15, eta: '25 - 35 دقيقة' },
    { id: 'جامعة المنصورة', label: 'جامعة المنصورة', city: 'المنصورة', defaultDelivery: 12, eta: '20 - 30 دقيقة' },
    { id: 'دمياط', label: 'دمياط', city: 'دمياط', defaultDelivery: 20, eta: '30 - 40 دقيقة' },
    { id: 'الكل', label: 'كل المناطق (المنصورة ودمياط)', city: 'تغطية شاملة', defaultDelivery: 15, eta: '20 - 40 دقيقة' }
  ];

  const CATEGORIES = [
    { id: 'الكل', label: 'كل العروض', thumb: 'assets/hero-feast.jpg' },
    { id: 'مخبوزات وحلواني', label: 'مخبوزات وحلواني', thumb: 'assets/bakery-sultan.jpg' },
    { id: 'أكل جاهز', label: 'وجبات ساخنة', thumb: 'assets/meal-shawarma.jpg' },
    { id: 'بقالة وماركت', label: 'بقالة وخضار', thumb: 'assets/grocery-bag.jpg' },
    { id: 'عروض سريعة / قرب الصلاحية', label: 'ألبان وعروض سريعة', thumb: 'assets/dairy-box.jpg' },
    { id: 'شنطة خير', label: 'شنطة خير', thumb: 'assets/charity-bag.jpg' }
  ];

  const MERCHANT_PHOTOS = [
    { path: 'assets/bakery-sultan.jpg', label: 'مخبوزات وحلواني' },
    { path: 'assets/meal-shawarma.jpg', label: 'شاورما وفتة' },
    { path: 'assets/meal-koshary.jpg', label: 'كشري وطواجن' },
    { path: 'assets/meal-pizza.jpg', label: 'بيتزا ومقرمشات' },
    { path: 'assets/cafe-brioche.jpg', label: 'سينابون وكيك' },
    { path: 'assets/sweets-damietta.jpg', label: 'حلويات دمياطي' },
    { path: 'assets/dairy-box.jpg', label: 'ألبان وأجبان' },
    { path: 'assets/grocery-bag.jpg', label: 'بقالة طازجة' }
  ];

  const INITIAL_OFFERS = [
    // ===== المختلط (5 عروض قوية تغطي كل الأقسام) =====
    {
      id: 'off-1',
      storeName: 'مخبز وحلواني السلطان',
      title: 'بوكس مخبوزات فرنسية وحلويات شرقية آخر اليوم',
      category: 'مخبوزات وحلواني',
      area: 'المختلط',
      storeAddress: 'شارع المختلط الرئيسي - أمام بنك مصر',
      pickupWindow: '9:00 م - 11:30 م',
      deliveryEta: '25 - 35 د',
      oldPrice: 160,
      newPrice: 85,
      bagsAvailable: 4,
      rating: 4.9,
      reviewsCount: 142,
      deliveryFee: 15,
      isFlash: true,
      image: 'assets/bakery-sultan.jpg',
      items: ['🥐 3 كرواسون زبدة', '🥧 باتيه بالجبنة', '🍯 بسبوسة وكنافة بالمكسرات'],
      desc: 'تشكيلة فاخرة وطازجة من إنتاج اليوم: كرواسون فرنسي مورّق وباتيه ساخن + نصف كيلو بسبوسة باللوز وكنافة بالفستق بجودة ممتازة.'
    },
    {
      id: 'off-2',
      storeName: 'مطعم وكشري البركة',
      title: 'بوكس الغداء العائلي (2 كشري سوبر + طاجن فراخ)',
      category: 'أكل جاهز',
      area: 'المختلط',
      storeAddress: 'المختلط - متفرع من شارع عبد السلام عارف',
      pickupWindow: '5:30 م - 8:00 م',
      deliveryEta: '25 - 35 د',
      oldPrice: 150,
      newPrice: 79,
      bagsAvailable: 6,
      rating: 4.8,
      reviewsCount: 198,
      deliveryFee: 15,
      isFlash: true,
      image: 'assets/meal-koshary.jpg',
      items: ['🍲 2 علبة كشري سوبر', '🥘 طاجن مكرونة بالفراخ', '🌶️ دقة وصلصة وتقلية مقرمشة'],
      desc: 'وجبات ساخنة ومحضّرة طازجة وقت الذروة، تشمل علبتين كشري سوبر بالتقلية المقرمشة + طاجن مكرونة بالفراخ وسلطة الدقة والشطة.'
    },
    {
      id: 'off-3',
      storeName: 'ماركت أولاد الغريب',
      title: 'بوكس الألبان والأجبان المبردة (خصم النصف)',
      category: 'عروض سريعة / قرب الصلاحية',
      area: 'المختلط',
      storeAddress: 'المختلط - بجوار موقف السندوب القديم',
      pickupWindow: '6:00 م - 10:30 م',
      deliveryEta: '25 - 35 د',
      oldPrice: 220,
      newPrice: 110,
      bagsAvailable: 3,
      rating: 4.8,
      reviewsCount: 84,
      deliveryFee: 15,
      isFlash: true,
      image: 'assets/dairy-box.jpg',
      items: ['🧀 جبنة دمياطي ورومي', '🥛 زبادي وقشطة مزارع', '🍊 2 عصير طبيعي مبرد'],
      desc: 'تشكيلة أجبان بيضاء ورومي قديم وعلب زبادي مزارع وعصائر طبيعية مبردة وسليمة 100% (باقي 5 أيام على الصلاحية) بنصف الثمن.'
    },
    {
      id: 'off-4',
      storeName: 'خضار وفاكهة الطازج - المختلط',
      title: 'سلة فاكهة وخضار اليوم المختارة (3.5 كجم)',
      category: 'بقالة وماركت',
      area: 'المختلط',
      storeAddress: 'نهاية شارع المختلط - برج الياسمين',
      pickupWindow: '7:00 م - 10:00 م',
      deliveryEta: '25 - 35 د',
      oldPrice: 130,
      newPrice: 70,
      bagsAvailable: 7,
      rating: 4.7,
      reviewsCount: 65,
      deliveryFee: 15,
      isFlash: false,
      image: 'assets/produce-crate.jpg',
      items: ['🍇 فاكهة موسمية طازجة', '🍊 برتقال وجريب فروت', '🥑 فرز أول للعصائر والسلطة'],
      desc: 'سلة غنية من الفواكه والخضروات المنتقاة بعناية من توريد الصباح، مثالية للعصائر الطازجة واستخدام البيت اليومي.'
    },
    {
      id: 'off-5',
      storeName: 'مطبخ ومخبز الخير - المختلط',
      title: 'شنطة خير متكاملة (وجبة مشويات ساخنة + عيش طازج)',
      category: 'شنطة خير',
      area: 'المختلط',
      storeAddress: 'المختلط - بجوار مسجد الصالحين',
      pickupWindow: '6:30 م - 9:30 م',
      deliveryEta: '25 - 35 د',
      oldPrice: 110,
      newPrice: 50,
      bagsAvailable: 10,
      rating: 5.0,
      reviewsCount: 117,
      deliveryFee: 15,
      isFlash: false,
      image: 'assets/charity-bag.jpg',
      items: ['🍗 وجبة مشويات ساخنة', '🥖 مخبوزات وعيش طازج', '🥗 سلطات وطحينة'],
      desc: 'وجبة دافئة ومتكاملة بسعر رمزي؛ يمكنك استلامها بنفسك أو طلب توصيلها كهدية لأسرة مستحقة في نفس الحي.'
    },

    // ===== شارع جيهان =====
    {
      id: 'off-6',
      storeName: 'لا بريوش كافيه ومخبز',
      title: 'بوكس سينابون رول ودوناتس وتشيز كيك فاخر',
      category: 'مخبوزات وحلواني',
      area: 'شارع جيهان',
      storeAddress: 'شارع جيهان - أمام المستشفى التخصصي',
      pickupWindow: '9:30 م - 12:00 ص',
      deliveryEta: '25 - 35 د',
      oldPrice: 200,
      newPrice: 95,
      bagsAvailable: 3,
      rating: 4.9,
      reviewsCount: 229,
      deliveryFee: 15,
      isFlash: true,
      image: 'assets/cafe-brioche.jpg',
      items: ['🌀 2 سينابون بالصوص', '🍩 دوناتس شوكولاتة وبندق', '🍰 2 تشيز كيك بالتوت'],
      desc: 'بوكس الحلويات الأكثر طلباً في شارع جيهان: قطع سينابون دافئة بصوص الجبنة + دوناتس شوكولاتة + قطعتين تشيز كيك بالفراولة والتوت.'
    },
    {
      id: 'off-7',
      storeName: 'شاورما الدمشقي - جيهان',
      title: 'بوكس شاورما سوري وفتة ساخنة بالتومية',
      category: 'أكل جاهز',
      area: 'شارع جيهان',
      storeAddress: 'شارع جيهان - قبل بوابة الجلاء بـ 100 متر',
      pickupWindow: '10:00 م - 12:00 ص',
      deliveryEta: '25 - 35 د',
      oldPrice: 185,
      newPrice: 99,
      bagsAvailable: 5,
      rating: 4.9,
      reviewsCount: 314,
      deliveryFee: 15,
      isFlash: true,
      image: 'assets/meal-shawarma.jpg',
      items: ['🌯 2 شاورما فراخ سوري', '🍚 طبق فتة شاورما كبير', '🧄 تومية ومخلل لفت'],
      desc: '2 ساندوتش شاورما فراخ سوري محمّص على الجريل + طبق فتة شاورما بالعيش المحمّص والتومية الكريمي والمخلل السوري.'
    },
    {
      id: 'off-8',
      storeName: 'هايبر جيهان ماركت',
      title: 'بوكس سناكس وشوكولاتة وعصائر (عرض مفاجأة)',
      category: 'عروض سريعة / قرب الصلاحية',
      area: 'شارع جيهان',
      storeAddress: 'منتصف شارع جيهان - برج الأطباء',
      pickupWindow: '7:30 م - 11:00 م',
      deliveryEta: '25 - 35 د',
      oldPrice: 165,
      newPrice: 85,
      bagsAvailable: 4,
      rating: 4.7,
      reviewsCount: 93,
      deliveryFee: 15,
      isFlash: true,
      image: 'assets/snacks-box.jpg',
      items: ['🍫 ألواح شوكولاتة وبسكويت', '🧃 3 زجاجات عصير طبيعي', '🥔 مقرمشات كيتل'],
      desc: 'بوكس سناكس متكامل من شوكولاتة فاخرة وكوكيز ومقرمشات وعصائر طازجة صالحة لأسبوعين بخصم فوري 48%.'
    },
    {
      id: 'off-9',
      storeName: 'فريش ماركت جيهان',
      title: 'شنطة بقالة الفطار اليومية (توست + بيض + فاكهة)',
      category: 'بقالة وماركت',
      area: 'شارع جيهان',
      storeAddress: 'شارع جيهان - بجوار صيدلية العزبي',
      pickupWindow: '8:00 م - 11:00 م',
      deliveryEta: '25 - 35 د',
      oldPrice: 190,
      newPrice: 105,
      bagsAvailable: 6,
      rating: 4.8,
      reviewsCount: 74,
      deliveryFee: 15,
      isFlash: false,
      image: 'assets/grocery-bag.jpg',
      items: ['🍞 توست بريوش طازج', '🥚 بيض مزارع وجبن كريمي', '🍓 فراولة وعنب وبرتقال'],
      desc: 'شنطة فطار البيت الكاملة على طريقة بريدفاست: عيش توست بريوش طري + جبن ثلاجة وبيض بلدي وفاكهة موسمية.'
    },

    // ===== جامعة المنصورة =====
    {
      id: 'off-10',
      storeName: 'مخبز البوابة للطلبة',
      title: 'بوكس توفير الطلبة (6 مخبوزات ساخنة وميني بيتزا)',
      category: 'مخبوزات وحلواني',
      area: 'جامعة المنصورة',
      storeAddress: 'أمام بوابة توشكى - جامعة المنصورة',
      pickupWindow: '4:00 م - 8:30 م',
      deliveryEta: '20 - 30 د',
      oldPrice: 110,
      newPrice: 55,
      bagsAvailable: 8,
      rating: 4.8,
      reviewsCount: 260,
      deliveryFee: 12,
      isFlash: true,
      image: 'assets/student-bakery.jpg',
      items: ['🥐 كرواسون شوكولاتة', '🍕 3 ميني بيتزا بالزيتون', '🥧 باتيه بالجبنة والسمسم'],
      desc: 'بوكس ساخن ومشبع مخصص لطلبة الجامعة: باتيه بحبة البركة والسمسم + ميني بيتزا + كرواسون شوكولاتة وفطائر طازجة.'
    },
    {
      id: 'off-11',
      storeName: 'كامبس بيتزا ومكرونات',
      title: 'عرض الثنائي: 2 بيتزا وسط + باكت بطاطس مقرمشة',
      category: 'أكل جاهز',
      area: 'جامعة المنصورة',
      storeAddress: 'شارع الترعة - بجوار بوابة البارون',
      pickupWindow: '8:30 م - 11:00 م',
      deliveryEta: '20 - 30 د',
      oldPrice: 210,
      newPrice: 115,
      bagsAvailable: 4,
      rating: 4.8,
      reviewsCount: 149,
      deliveryFee: 12,
      isFlash: true,
      image: 'assets/meal-pizza.jpg',
      items: ['🍕 بيتزا تشيكن رانش', '🍅 بيتزا مارجريتا بالريحان', '🍟 باكت بطاطس ذهبية'],
      desc: 'بيتزا تشيكن رانش بالموزاريلا السايحة + بيتزا مارجريتا إيطالي بالريحان الطازج + باكت بطاطس مقرمشة تكفي فردين لـ 3.'
    },
    {
      id: 'off-12',
      storeName: 'مبادرة شنطة خير - بوابة الجامعة',
      title: 'شنطة خير للطلبة المغتربين والأسر (وجبة + مخبوزات)',
      category: 'شنطة خير',
      area: 'جامعة المنصورة',
      storeAddress: 'أمام البوابة الرئيسية لجامعة المنصورة',
      pickupWindow: '6:00 م - 9:30 م',
      deliveryEta: '20 - 30 د',
      oldPrice: 100,
      newPrice: 45,
      bagsAvailable: 12,
      rating: 4.9,
      reviewsCount: 186,
      deliveryFee: 12,
      isFlash: true,
      image: 'assets/charity-bag.jpg',
      items: ['🍖 وجبة ساخنة مشبعة', '🥖 عيش ومخبوزات طازجة', '🥫 صوصات وسلطة'],
      desc: 'وجبة متكاملة ومخبوزات طازجة بسعر التكلفة بدعم من مطاعم محيط جامعة المنصورة.'
    },

    // ===== دمياط =====
    {
      id: 'off-13',
      storeName: 'حلواني دمياط الأصيل',
      title: 'علبة مشبك وبقلاوة وحلويات دمياطي فاخرة (1 كجم)',
      category: 'مخبوزات وحلواني',
      area: 'دمياط',
      storeAddress: 'شارع الشرباصي - وسط مدينة دمياط',
      pickupWindow: '8:30 م - 11:30 م',
      deliveryEta: '30 - 40 د',
      oldPrice: 240,
      newPrice: 125,
      bagsAvailable: 5,
      rating: 4.9,
      reviewsCount: 318,
      deliveryFee: 20,
      isFlash: true,
      image: 'assets/sweets-damietta.jpg',
      items: ['🍯 مشبك دمياطي مقرمش', '🥜 بقلاوة وعش بلبل بالفستق', '🌰 هريسة باللوز المحمص'],
      desc: 'علبة حلويات دمياطية أصيلة من صواني اليوم الطازجة: مشبك بالعسل، بقلاوة بالمكسرات، هريسة باللوز، وعش بلبل بالكاجو والفستق.'
    },
    {
      id: 'off-14',
      storeName: 'ألبان ومزارع الشرباصي - دمياط',
      title: 'بوكس جبن دمياطي وألبان مزارع طازجة (50% خصم)',
      category: 'عروض سريعة / قرب الصلاحية',
      area: 'دمياط',
      storeAddress: 'كورنيش النيل - بجوار ميدان الساعة، دمياط',
      pickupWindow: '5:30 م - 9:30 م',
      deliveryEta: '30 - 40 د',
      oldPrice: 180,
      newPrice: 90,
      bagsAvailable: 4,
      rating: 4.8,
      reviewsCount: 124,
      deliveryFee: 20,
      isFlash: true,
      image: 'assets/dairy-box.jpg',
      items: ['🧀 جبن دمياطي أصلي', '🥣 قشطة بلدي وزبادي', '🍊 عصير طبيعي مبرد'],
      desc: 'جبن دمياطي بزيت الزيتون والزعتر + رومي قديم + قشطة بلدي وزبادي مزارع طازج بخصم 50% فوري.'
    },
    {
      id: 'off-15',
      storeName: 'ماركت النيل - دمياط',
      title: 'شنطة خير للعائلات (بقالة يومية ومخبوزات)',
      category: 'شنطة خير',
      area: 'دمياط',
      storeAddress: 'شارع الجلاء - دمياط',
      pickupWindow: '7:00 م - 10:00 م',
      deliveryEta: '30 - 40 د',
      oldPrice: 150,
      newPrice: 75,
      bagsAvailable: 9,
      rating: 4.7,
      reviewsCount: 78,
      deliveryFee: 20,
      isFlash: false,
      image: 'assets/grocery-bag.jpg',
      items: ['🍞 مخبوزات وتوست طازج', '🥚 بيض وأجبان يومية', '🍊 فاكهة موسمية للعائلة'],
      desc: 'شنطة متكاملة من السلع الأساسية والمخبوزات والفاكهة بسعر مخفّض للنصف لدعم الأسر في دمياط.'
    }
  ];

  // ================= STATE =================
  const state = {
    offers: loadFromStorage(STORAGE_KEY_OFFERS, INITIAL_OFFERS),
    bookings: loadFromStorage(STORAGE_KEY_BOOKINGS, []),
    favorites: loadFromStorage(STORAGE_KEY_FAVS, []),
    profile: loadFromStorage(STORAGE_KEY_PROFILE, {
      name: '',
      phone: '',
      area: 'المختلط',
      address: '',
      preferredMode: 'pickup'
    }),
    cart: [], // [{ offerId, qty }]
    selectedArea: 'المختلط',
    selectedCategory: 'الكل',
    sortBy: 'featured',
    searchQuery: '',
    activeView: 'home',

    // Single-offer checkout modal state
    activeBookingOfferId: null,
    bookingQty: 1,
    bookingMode: 'pickup',
    bookingPayment: 'cash',
    bookingNote: '',

    // Cart checkout state
    cartMode: 'pickup',
    cartPayment: 'cash',
    cartNote: '',

    // Merchant selected image
    merchantSelectedPhoto: MERCHANT_PHOTOS[0].path
  };

  state.bookingMode = state.profile.preferredMode || 'pickup';
  state.cartMode = state.profile.preferredMode || 'pickup';

  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_OFFERS, JSON.stringify(state.offers));
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(state.bookings));
      localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(state.profile));
      localStorage.setItem(STORAGE_KEY_FAVS, JSON.stringify(state.favorites));
    } catch (e) {
      // Ignore storage quota / private mode
    }
  }

  // ================= HELPERS =================
  function calcDiscount(oldPrice, newPrice) {
    if (!oldPrice || oldPrice <= newPrice) return 0;
    return Math.round(((oldPrice - newPrice) / oldPrice) * 100);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function generatePickupCode() {
    return 'LQT-' + Math.floor(1000 + Math.random() * 9000);
  }

  function paymentLabel(code) {
    if (code === 'wallet') return 'إنستاباي / محفظة إلكترونية';
    if (code === 'card') return 'بطاقة بنكية (أونلاين)';
    return 'كاش عند الاستلام';
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2900);
  }

  function getCategoryDefaultPhoto(category) {
    const map = {
      'مخبوزات وحلواني': 'assets/bakery-sultan.jpg',
      'أكل جاهز': 'assets/meal-shawarma.jpg',
      'بقالة وماركت': 'assets/grocery-bag.jpg',
      'عروض سريعة / قرب الصلاحية': 'assets/dairy-box.jpg',
      'شنطة خير': 'assets/charity-bag.jpg'
    };
    return map[category] || 'assets/bakery-sultan.jpg';
  }

  function getCartTotals() {
    let itemsCount = 0;
    let subtotal = 0;
    let origTotal = 0;
    let maxDeliveryFee = 0;
    const validItems = [];

    for (const item of state.cart) {
      const offer = state.offers.find((o) => o.id === item.offerId);
      if (!offer || offer.bagsAvailable <= 0) continue;
      const qty = Math.min(item.qty, offer.bagsAvailable);
      if (qty <= 0) continue;
      itemsCount += qty;
      subtotal += offer.newPrice * qty;
      origTotal += offer.oldPrice * qty;
      maxDeliveryFee = Math.max(maxDeliveryFee, offer.deliveryFee || 15);
      validItems.push({ offer, qty });
    }

    return {
      items: validItems,
      itemsCount,
      subtotal,
      origTotal,
      savings: Math.max(0, origTotal - subtotal),
      deliveryFee: validItems.length > 0 ? maxDeliveryFee : 0
    };
  }

  // ================= FILTERING & SORTING =================
  function getFilteredOffers(options = {}) {
    const area = options.ignoreArea ? 'الكل' : state.selectedArea;
    const cat = options.ignoreCategory ? 'الكل' : state.selectedCategory;
    const q = (state.searchQuery || '').trim().toLowerCase();

    const list = state.offers.filter((o) => {
      if (area !== 'الكل' && o.area !== area) return false;
      if (cat !== 'الكل' && o.category !== cat) return false;
      if (q) {
        const itemsText = (o.items || []).join(' ');
        const hay = `${o.title} ${o.storeName} ${o.area} ${o.category} ${o.desc} ${itemsText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sortBy === 'discount') {
      list.sort((a, b) => calcDiscount(b.oldPrice, b.newPrice) - calcDiscount(a.oldPrice, a.newPrice));
    } else if (state.sortBy === 'price-asc') {
      list.sort((a, b) => a.newPrice - b.newPrice);
    } else if (state.sortBy === 'rating') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else {
      list.sort((a, b) => (b.isFlash ? 1 : 0) - (a.isFlash ? 1 : 0) || (b.reviewsCount || 0) - (a.reviewsCount || 0));
    }

    return list;
  }

  // ================= RENDERING =================
  function renderAll() {
    renderHeaderAndModes();
    renderHeroCollage();
    renderCategories();
    renderAreaPills();
    renderFlashAndAllOffers();
    renderNearbyStores();
    renderBookings();
    renderProfileForm();
    renderMerchantPhotoPicker();
    renderMerchantPreview();
    renderFloatingCart();
  }

  function renderHeaderAndModes() {
    const areaObj = AREAS.find((a) => a.id === state.selectedArea) || AREAS[0];
    const displayArea = state.selectedArea === 'الكل' ? 'المنصورة ودمياط' : areaObj.label;
    document.getElementById('headerAreaName').textContent = displayArea;
    document.getElementById('heroAreaText').textContent = displayArea;

    const visibleOffers = getFilteredOffers({ ignoreCategory: true });
    const totalBags = visibleOffers.reduce((sum, o) => sum + Math.max(0, o.bagsAvailable), 0);
    document.getElementById('liveBagsCount').textContent = totalBags;

    // Bookings counter badges
    const bkCount = state.bookings.length;
    document.getElementById('desktopBookingsCount').textContent = bkCount;
    const mobileBadge = document.getElementById('mobileBookingsCount');
    mobileBadge.textContent = bkCount;
    mobileBadge.style.display = bkCount > 0 ? 'inline-flex' : 'none';

    // Sync fulfillment mode toggles
    const mode = state.profile.preferredMode || 'pickup';
    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === mode);
    });
    document.querySelectorAll('[data-pref-mode]').forEach((card) => {
      card.classList.toggle('selected', card.dataset.prefMode === mode);
    });
  }

  function renderHeroCollage() {
    const container = document.getElementById('heroCollage');
    // Pick 3 signature showcase dishes from current area or global bestsellers
    let pool = getFilteredOffers({ ignoreCategory: true }).filter((o) => o.bagsAvailable > 0);
    if (pool.length < 3) {
      pool = state.offers.filter((o) => o.bagsAvailable > 0);
    }
    const picks = [
      pool.find((o) => o.id === 'off-7') || pool.find((o) => o.id === 'off-2') || pool[0],
      pool.find((o) => o.id === 'off-1') || pool.find((o) => o.id === 'off-6') || pool[1],
      pool.find((o) => o.id === 'off-13') || pool.find((o) => o.id === 'off-3') || pool[2]
    ].filter(Boolean);

    // Ensure 3 unique tiles
    const unique = [];
    for (const p of [...picks, ...pool, ...state.offers]) {
      if (p && !unique.some((x) => x.id === p.id)) unique.push(p);
      if (unique.length === 3) break;
    }

    container.innerHTML = unique.map((o, idx) => {
      const disc = calcDiscount(o.oldPrice, o.newPrice);
      return `
        <div class="hero-photo-tile ${idx === 0 ? 'main-tile' : ''}" data-offer-id="${escapeHtml(o.id)}" title="اضغط لطلب ${escapeHtml(o.title)}">
          <img src="${escapeHtml(o.image)}" alt="${escapeHtml(o.title)}" loading="eager" />
          <span class="hero-tile-badge">خصم ${disc}%</span>
          <div class="hero-photo-overlay">
            <div class="hero-tile-name">${escapeHtml(o.storeName)}</div>
            <div class="hero-tile-price">
              <span>${o.newPrice} ج.م</span>
              <s>${o.oldPrice} ج.م</s>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    const areaOffers = getFilteredOffers({ ignoreCategory: true });

    grid.innerHTML = CATEGORIES.map((c) => {
      const count = c.id === 'الكل'
        ? areaOffers.length
        : areaOffers.filter((o) => o.category === c.id).length;
      return `
        <button class="cat-card ${state.selectedCategory === c.id ? 'active' : ''}" data-cat="${escapeHtml(c.id)}">
          <span class="cat-thumb">
            <img src="${escapeHtml(c.thumb)}" alt="${escapeHtml(c.label)}" loading="lazy" />
          </span>
          <span class="cat-name">${escapeHtml(c.label)}</span>
          <span class="cat-count">${count} ${count === 1 ? 'عرض' : 'عروض'}</span>
        </button>
      `;
    }).join('');
  }

  function renderAreaPills() {
    const bar = document.getElementById('areaPillsBar');
    bar.innerHTML = AREAS.map((a) => {
      const count = a.id === 'الكل'
        ? state.offers.length
        : state.offers.filter((o) => o.area === a.id).length;
      return `
        <button class="area-pill ${state.selectedArea === a.id ? 'active' : ''}" data-area-pick="${escapeHtml(a.id)}">
          ${escapeHtml(a.id === 'الكل' ? 'كل المناطق' : a.label)} (${count})
        </button>
      `;
    }).join('');
  }

  function renderOfferCardHtml(o, isPreview = false) {
    const discount = calcDiscount(o.oldPrice, o.newPrice);
    const saved = Math.max(0, o.oldPrice - o.newPrice);
    const soldOut = o.bagsAvailable <= 0;
    const urgent = o.bagsAvailable > 0 && o.bagsAvailable <= 4;
    const prefMode = state.profile.preferredMode || 'pickup';
    const isFav = state.favorites.includes(o.id);
    const photo = o.image || getCategoryDefaultPhoto(o.category);
    const items = (o.items && o.items.length > 0)
      ? o.items.slice(0, 3)
      : [o.category, 'طازج يومياً', `استلام ${o.pickupWindow}`];

    return `
      <article class="offer-card ${soldOut ? 'sold-out' : ''}" ${isPreview ? '' : `data-offer-id="${escapeHtml(o.id)}"`}>
        <div class="offer-photo-wrap">
          <img class="offer-photo" src="${escapeHtml(photo)}" alt="${escapeHtml(o.title)}" loading="lazy" />
          <div class="offer-photo-scrim"></div>

          <div class="photo-top-bar">
            <span class="discount-badge">خصم ${discount}%</span>
            <div class="photo-top-left">
              <span class="stock-pill ${urgent ? 'urgent' : ''}">
                ${urgent ? '<span class="urgent-dot"></span>' : ''}
                ${soldOut ? 'نفدت الكمية' : `باقي ${o.bagsAvailable} شنط`}
              </span>
              ${!isPreview ? `
                <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-id="${escapeHtml(o.id)}" aria-label="حفظ في المفضلة">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </button>
              ` : ''}
            </div>
          </div>

          <div class="photo-bottom-bar">
            <span class="rating-glass">
              <span class="star">★</span>
              <span>${Number(o.rating || 4.8).toFixed(1)}</span>
              <span class="rev">(${o.reviewsCount || 40})</span>
            </span>
            <span class="eta-glass">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              ${escapeHtml(o.pickupWindow)}
            </span>
          </div>
        </div>

        <div class="offer-body">
          <div class="store-meta-top">
            <span class="store-name-inline">
              <svg class="verified-check" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              ${escapeHtml(o.storeName)}
            </span>
            <span class="area-mini-badge">📍 ${escapeHtml(o.area)}</span>
          </div>

          <h3 class="offer-title">${escapeHtml(o.title)}</h3>

          <div class="meal-items-chips">
            ${items.map((it) => `<span class="meal-item-chip">${escapeHtml(it)}</span>`).join('')}
          </div>

          <div class="fulfillment-badges-row">
            <span class="f-pill ${prefMode === 'pickup' ? 'pickup-highlight' : ''}">
              🏪 من المحل: مجاني
            </span>
            <span class="f-pill ${prefMode === 'delivery' ? 'delivery-highlight' : ''}">
              🛵 دليفري: +${o.deliveryFee} ج.م
            </span>
          </div>

          <div class="offer-footer">
            <div class="price-stack">
              <div class="price-row">
                <span class="price-now">${o.newPrice} <small>ج.م</small></span>
                <span class="price-was">${o.oldPrice} ج.م</span>
              </div>
              <span class="save-tag">وفّر ${saved} ج.م الآن</span>
            </div>

            <div class="card-cta-group">
              ${!isPreview ? `
                <button type="button" class="card-quick-add" data-quick-add="${escapeHtml(o.id)}" title="أضف للسلة" aria-label="أضف للسلة" ${soldOut ? 'disabled' : ''}>+</button>
              ` : ''}
              <button class="card-order-btn" type="button" ${soldOut || isPreview ? 'disabled' : ''}>
                ${soldOut ? 'نفدت' : 'اطلب الآن'}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderFlashAndAllOffers() {
    const filtered = getFilteredOffers();
    const flashList = filtered.filter((o) => o.isFlash);
    const flashGrid = document.getElementById('flashOffersGrid');
    const allGrid = document.getElementById('allOffersGrid');
    const moreSection = document.getElementById('moreOffersSection');

    if (filtered.length === 0) {
      const fallbackAnyArea = getFilteredOffers({ ignoreArea: true });
      flashGrid.classList.remove('horizontal-mobile');
      flashGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <h3>لا توجد عروض مطابقة حالياً في «${escapeHtml(state.selectedArea)}»</h3>
          <p style="color:var(--ink-muted); max-width:380px;">جرّب تصفح كل مناطق المنصورة ودمياط أو تغيير القسم لمشاهدة باقي الوجبات الطازجة المتاحة اليوم.</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:4px;">
            ${fallbackAnyArea.length > 0 ? `<button class="btn-primary" id="showAllAreasBtn">عرض كل المناطق (${fallbackAnyArea.length} عرض)</button>` : ''}
            <button class="btn-outline" id="resetFiltersBtn">إعادة ضبط الفلاتر</button>
          </div>
        </div>
      `;
      moreSection.style.display = 'none';
      return;
    }

    flashGrid.classList.add('horizontal-mobile');
    const flashToShow = flashList.length > 0 ? flashList.slice(0, 3) : filtered.slice(0, 3);
    flashGrid.innerHTML = flashToShow.map((o) => renderOfferCardHtml(o)).join('');

    moreSection.style.display = 'block';
    const areaText = state.selectedArea === 'الكل' ? 'المنصورة ودمياط' : state.selectedArea;
    document.getElementById('allOffersSubtitle').textContent =
      `عرض ${filtered.length} ${filtered.length === 1 ? 'عرض' : 'عروض'} طازجة في ${areaText} — اختر الدليفري أو الاستلام المجاني من المحل عند الطلب`;
    allGrid.innerHTML = filtered.map((o) => renderOfferCardHtml(o)).join('');
  }

  function renderNearbyStores() {
    const grid = document.getElementById('nearbyStoresGrid');
    const list = getFilteredOffers();

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1; padding: 24px;">
          <p style="color:var(--ink-muted);">غيّر المنطقة أو الفلتر لمشاهدة المطاعم والمخابز الشريكة.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map((o) => {
      const discount = calcDiscount(o.oldPrice, o.newPrice);
      const isEmpty = o.bagsAvailable <= 0;
      const photo = o.image || getCategoryDefaultPhoto(o.category);
      return `
        <div class="store-card" data-offer-id="${escapeHtml(o.id)}">
          <div class="store-thumb">
            <img src="${escapeHtml(photo)}" alt="${escapeHtml(o.storeName)}" loading="lazy" />
            <span class="store-disc-tag">-${discount}%</span>
          </div>
          <div class="store-info">
            <div class="store-head">
              <h3 class="store-name">${escapeHtml(o.storeName)}</h3>
              <span class="store-rating">★ ${Number(o.rating || 4.8).toFixed(1)}</span>
            </div>
            <div class="store-sub">
              <span>📍 ${escapeHtml(o.area)}</span>
              <span>&bull;</span>
              <span>${escapeHtml(o.category)}</span>
              <span>&bull;</span>
              <span>🛵 +${o.deliveryFee} ج.م</span>
            </div>
            <div class="store-bottom-row">
              <span class="store-window">🕒 الاستلام: ${escapeHtml(o.pickupWindow)}</span>
              <span class="store-bags-badge ${isEmpty ? 'empty' : ''}">
                ${isEmpty ? 'نفدت الكمية' : `متاح ${o.bagsAvailable} شنط`}
              </span>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderFloatingCart() {
    const totals = getCartTotals();
    const headerBtn = document.getElementById('headerCartBtn');
    const headerCount = document.getElementById('headerCartCount');
    const headerLabel = document.getElementById('headerCartLabel');
    const bar = document.getElementById('floatingCartBar');

    headerCount.textContent = totals.itemsCount;
    headerBtn.classList.toggle('has-items', totals.itemsCount > 0);
    headerLabel.textContent = totals.itemsCount > 0 ? `${totals.subtotal} ج.م` : 'السلة';

    if (totals.itemsCount > 0 && state.activeView === 'home') {
      document.getElementById('fcbCount').textContent = totals.itemsCount;
      document.getElementById('fcbSummary').textContent = `عرض السلة • ${totals.subtotal} ج.م`;
      document.getElementById('fcbSavings').textContent = `وفّرت ${totals.savings} ج.م — اختر الدليفري أو الاستلام من المحل`;
      bar.classList.add('visible');
    } else {
      bar.classList.remove('visible');
    }
  }

  function renderBookings() {
    const listEl = document.getElementById('bookingsList');
    const count = state.bookings.length;
    const totalSaved = state.bookings.reduce((s, b) => s + (b.savedAmount || 0), 0);
    const totalBags = state.bookings.reduce((s, b) => s + (b.qty || 1), 0);

    document.getElementById('statBookingsCount').textContent = count;
    document.getElementById('statTotalSaved').textContent = `${totalSaved} ج.م`;
    document.getElementById('statBagsSaved').textContent = totalBags;

    if (count === 0) {
      listEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>
          </div>
          <h3>لا توجد طلبات حتى الآن</h3>
          <p style="color:var(--ink-muted); max-width:380px;">اطلب أول وجبة فائض طازجة واختر التوصيل الدليفري أو الاستلام المجاني من المحل لتحصل على كود استلام فوري.</p>
          <button class="btn-primary" id="emptyBookingsExploreBtn">استكشف أقوى العروض</button>
        </div>
      `;
      return;
    }

    listEl.innerHTML = state.bookings.map((b) => {
      const isDelivery = b.mode === 'delivery';
      const isCompleted = b.status === 'completed';
      const photo = b.image || 'assets/bakery-sultan.jpg';
      return `
        <article class="booking-ticket">
          <div class="ticket-top">
            <div>
              <span class="ticket-code-label">كود الطلب والاستلام</span>
              <span class="ticket-code">${escapeHtml(b.code)}</span>
            </div>
            <span class="ticket-status ${isCompleted ? 'done' : ''}">
              ${isCompleted ? 'تم الاستلام ✓' : (isDelivery ? '🛵 دليفري مؤكد' : '🏪 جاهز للاستلام من المحل')}
            </span>
          </div>

          <div class="ticket-body">
            <div class="ticket-meal-header">
              <img class="ticket-meal-img" src="${escapeHtml(photo)}" alt="${escapeHtml(b.title)}" />
              <div style="flex:1; min-width:0;">
                <h3 style="font-size:0.96rem; font-weight:800; color:var(--ink); line-height:1.35;">${escapeHtml(b.title)}</h3>
                <div style="font-size:0.8rem; color:var(--ink-muted); font-weight:600; margin-top:2px;">${escapeHtml(b.storeName)} &bull; ${escapeHtml(b.area)}</div>
              </div>
              <span style="background:var(--emerald-soft); color:var(--emerald-dark); padding:4px 10px; border-radius:999px; font-family:var(--font-display); font-size:0.74rem; font-weight:800; white-space:nowrap;">وفّرت ${b.savedAmount} ج.م</span>
            </div>

            <div class="tracker-steps">
              <div class="tracker-step done">
                <span class="tracker-dot">✓</span>
                <span>تأكيد الطلب</span>
              </div>
              <div class="tracker-step ${isCompleted ? 'done' : 'active'}">
                <span class="tracker-dot">${isCompleted ? '✓' : '2'}</span>
                <span>${isDelivery ? 'التحضير والتوصيل' : 'جاهز بالفرع'}</span>
              </div>
              <div class="tracker-step ${isCompleted ? 'done' : ''}">
                <span class="tracker-dot">${isCompleted ? '✓' : '3'}</span>
                <span>${isDelivery ? 'وصول لباب البيت' : 'استلام بالكود'}</span>
              </div>
            </div>

            <div class="ticket-meta-grid">
              <div class="ticket-meta-item">
                <span>طريقة الاستلام</span>
                <strong>${isDelivery ? `🛵 دليفري (+${b.deliveryFee} ج.م)` : '🏪 من المحل (0 ج.م)'}</strong>
              </div>
              <div class="ticket-meta-item">
                <span>طريقة الدفع</span>
                <strong>${escapeHtml(paymentLabel(b.payment))}</strong>
              </div>
              <div class="ticket-meta-item">
                <span>الكمية والإجمالي</span>
                <strong>${b.qty} شنطة &bull; ${b.totalPrice} ج.م</strong>
              </div>
              <div class="ticket-meta-item">
                <span>ميعاد الاستلام</span>
                <strong>${escapeHtml(b.pickupWindow)}</strong>
              </div>
            </div>

            <div style="font-size:0.8rem; color:var(--ink-2); background:${isDelivery ? 'var(--brand-soft)' : 'var(--emerald-soft)'}; padding:10px 12px; border-radius:12px; border:1px solid ${isDelivery ? 'var(--brand-border)' : 'var(--emerald-border)'};">
              ${isDelivery
                ? `<strong>📍 عنوان التوصيل:</strong> ${escapeHtml(b.deliveryAddress)} ${b.customerPhone ? `(${escapeHtml(b.customerPhone)})` : ''}`
                : `<strong>🏪 عنوان الفرع للاستلام:</strong> ${escapeHtml(b.storeAddress || b.area)}`}
              ${b.note ? `<div style="margin-top:4px; color:var(--ink-muted);"><strong>ملاحظة:</strong> ${escapeHtml(b.note)}</div>` : ''}
            </div>

            <div class="ticket-actions">
              <button class="btn-outline" style="flex:1; font-size:0.8rem; padding:9px 12px;" data-copy-code="${escapeHtml(b.code)}">نسخ الكود</button>
              ${!isCompleted ? `<button class="btn-dark" style="flex:1; font-size:0.8rem; padding:9px 12px;" data-complete-booking="${escapeHtml(b.id)}">تأكيد الاستلام</button>` : ''}
              ${!isCompleted ? `<button class="btn-outline" style="font-size:0.8rem; padding:9px 12px; color:var(--danger); border-color:rgba(220,38,38,0.3);" data-cancel-booking="${escapeHtml(b.id)}">إلغاء</button>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderProfileForm() {
    document.getElementById('profileName').value = state.profile.name || '';
    document.getElementById('profilePhone').value = state.profile.phone || '';
    document.getElementById('profileArea').value = state.profile.area || 'المختلط';
    document.getElementById('profileAddress').value = state.profile.address || '';
  }

  function renderMerchantPhotoPicker() {
    const picker = document.getElementById('mPhotoPicker');
    if (!picker) return;
    picker.innerHTML = MERCHANT_PHOTOS.map((p) => `
      <button type="button" class="photo-pick-item ${state.merchantSelectedPhoto === p.path ? 'selected' : ''}" data-pick-photo="${escapeHtml(p.path)}" title="${escapeHtml(p.label)}">
        <img src="${escapeHtml(p.path)}" alt="${escapeHtml(p.label)}" />
      </button>
    `).join('');
  }

  function renderMerchantPreview() {
    const storeName = document.getElementById('mStoreName').value.trim() || 'مخبز النيل الذهبي';
    const title = document.getElementById('mTitle').value.trim() || 'بوكس كرواسون زبدة وباتيه وفطائر طازجة';
    const area = document.getElementById('mArea').value || 'المختلط';
    const category = document.getElementById('mCategory').value || 'مخبوزات وحلواني';
    const pickupWindow = document.getElementById('mPickupWindow').value.trim() || '9:00 م - 11:30 م';
    const oldPrice = Number(document.getElementById('mOldPrice').value) || 180;
    const newPrice = Number(document.getElementById('mNewPrice').value) || 89;
    const bagsAvailable = Number(document.getElementById('mBags').value) || 5;
    const deliveryFee = Number(document.getElementById('mDeliveryFee').value);
    const desc = document.getElementById('mDesc').value.trim() || 'تشكيلة طازجة من منتجات اليوم بجودة ممتازة وسعر توفير حقيقي.';

    const disc = calcDiscount(oldPrice, newPrice);
    const pill = document.getElementById('liveDiscountCalc');
    if (oldPrice > newPrice && newPrice > 0) {
      pill.textContent = `نسبة التوفير: خصم ${disc}% (وفّر ${oldPrice - newPrice} ج.م)`;
    } else {
      pill.textContent = 'السعر في لقطة يجب أن يكون أقل من السعر الأصلي';
    }

    const previewObj = {
      id: 'preview',
      storeName,
      title,
      area,
      category,
      pickupWindow,
      oldPrice,
      newPrice,
      bagsAvailable,
      deliveryFee: isNaN(deliveryFee) ? 15 : deliveryFee,
      rating: 5.0,
      reviewsCount: 1,
      image: state.merchantSelectedPhoto || getCategoryDefaultPhoto(category),
      items: ['✨ عرض شريك جديد', `📦 ${bagsAvailable} شنط طازجة`, `🕒 ${pickupWindow}`],
      desc
    };

    document.getElementById('merchantLivePreview').innerHTML = renderOfferCardHtml(previewObj, true);
  }

  // ================= WORLD-CLASS PURCHASE MODAL (DELIVERY VS STORE PICKUP) =================
  function openBookingModal(offerId) {
    const offer = state.offers.find((o) => o.id === offerId);
    if (!offer) return;
    if (offer.bagsAvailable <= 0) {
      showToast('نفدت شنط هذا العرض، جرّب وجبة تانية متاحة الآن!');
      return;
    }

    state.activeBookingOfferId = offerId;
    state.bookingQty = 1;
    state.bookingMode = state.profile.preferredMode || 'pickup';
    state.bookingPayment = 'cash';
    state.bookingNote = '';

    renderBookingModalContent(offer);
    document.getElementById('bookingModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('open');
    document.body.style.overflow = '';
    state.activeBookingOfferId = null;
  }

  function renderBookingModalContent(offer) {
    const discount = calcDiscount(offer.oldPrice, offer.newPrice);
    const subtotal = offer.newPrice * state.bookingQty;
    const origTotal = offer.oldPrice * state.bookingQty;
    const savings = origTotal - subtotal;
    const isDelivery = state.bookingMode === 'delivery';
    const deliveryFee = isDelivery ? offer.deliveryFee : 0;
    const grandTotal = subtotal + deliveryFee;
    const photo = offer.image || getCategoryDefaultPhoto(offer.category);
    const items = offer.items || [];

    const sheet = document.getElementById('bookingModalSheet');
    sheet.innerHTML = `
      <!-- Full-Bleed Appetizing Dish Hero -->
      <div class="modal-food-hero">
        <img src="${escapeHtml(photo)}" alt="${escapeHtml(offer.title)}" />
        <button type="button" class="modal-hero-close" id="closeBookingModalInner" aria-label="إغلاق">&times;</button>
        <div class="photo-top-bar" style="left: 62px;">
          <span class="discount-badge">خصم ${discount}% &bull; وفّر ${offer.oldPrice - offer.newPrice} ج.م</span>
        </div>
        <div class="modal-hero-bottom">
          <div>
            <div class="modal-hero-store">
              <span>✓ ${escapeHtml(offer.storeName)}</span>
              <span>&bull;</span>
              <span>📍 ${escapeHtml(offer.area)}</span>
            </div>
            <h3 class="modal-hero-title">${escapeHtml(offer.title)}</h3>
          </div>
          <span class="rating-glass" style="flex-shrink:0;">
            <span class="star">★</span> ${Number(offer.rating || 4.8).toFixed(1)}
          </span>
        </div>
      </div>

      <div class="modal-body">
        <!-- Appetizing Description & What's Inside -->
        <div>
          <p style="font-size:0.88rem; color:var(--ink-2); line-height:1.65; margin-bottom:10px;">${escapeHtml(offer.desc)}</p>
          ${items.length ? `
            <div class="meal-items-chips">
              ${items.map((it) => `<span class="meal-item-chip" style="font-weight:700; font-size:0.78rem; padding:5px 11px;">${escapeHtml(it)}</span>`).join('')}
            </div>
          ` : ''}
        </div>

        <!-- Quantity Stepper -->
        <div class="qty-row">
          <div>
            <strong style="font-family:var(--font-display); font-size:0.92rem; color:var(--ink);">عدد الشنط / الوجبات</strong>
            <div style="font-size:0.76rem; color:var(--ink-muted); font-weight:600;">متبقي الآن ${offer.bagsAvailable} شنط طازجة فقط</div>
          </div>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" id="qtyMinusBtn" ${state.bookingQty <= 1 ? 'disabled' : ''}>&minus;</button>
            <span class="qty-val">${state.bookingQty}</span>
            <button type="button" class="qty-btn" id="qtyPlusBtn" ${state.bookingQty >= offer.bagsAvailable ? 'disabled' : ''}>+</button>
          </div>
        </div>

        <!-- PROMINENT DELIVERY VS STORE PICKUP CHOICE -->
        <div>
          <div class="fulfillment-picker-title">
            <span>كيف تحب تستلم طلبك؟</span>
            <span style="color:var(--brand); font-weight:700;">اختار الآن</span>
          </div>
          <div class="fulfillment-cards-grid">
            <button type="button" class="f-choice-card pickup-card ${!isDelivery ? 'selected' : ''}" data-modal-mode="pickup">
              <div class="f-choice-top">
                <span class="f-choice-icon">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                </span>
                <span class="f-choice-check">${!isDelivery ? '✓' : ''}</span>
              </div>
              <div class="f-choice-name">استلام من المحل بنفسك</div>
              <p class="f-choice-desc">استلم بكود فوري من الفرع خلال ${escapeHtml(offer.pickupWindow)}</p>
              <span class="f-choice-price-pill free">مجاني &bull; 0 ج.م توصيل</span>
            </button>

            <button type="button" class="f-choice-card delivery-card ${isDelivery ? 'selected' : ''}" data-modal-mode="delivery">
              <div class="f-choice-top">
                <span class="f-choice-icon">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                </span>
                <span class="f-choice-check">${isDelivery ? '✓' : ''}</span>
              </div>
              <div class="f-choice-name">توصيل دليفري لحد البيت</div>
              <p class="f-choice-desc">توصيل سريع ساخن لعنوانك خلال ${escapeHtml(offer.deliveryEta || '25 - 35 د')}</p>
              <span class="f-choice-price-pill paid">+ ${offer.deliveryFee} ج.م توصيل</span>
            </button>
          </div>
        </div>

        <!-- Contextual Pickup vs Delivery Details -->
        ${!isDelivery ? `
          <div class="pickup-info-banner">
            <div class="pickup-info-row">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span><strong>عنوان المحل:</strong> ${escapeHtml(offer.storeAddress || offer.area)}</span>
            </div>
            <div class="pickup-info-row">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span><strong>ميعاد الاستلام اليوم:</strong> ${escapeHtml(offer.pickupWindow)} &mdash; وفّرت ${offer.deliveryFee} ج.م مصاريف شحن!</span>
            </div>
          </div>
        ` : `
          <div class="delivery-form-box">
            <div class="field">
              <label for="modalDeliveryAddress">عنوان التوصيل بالتفصيل *</label>
              <input type="text" id="modalDeliveryAddress" value="${escapeHtml(state.profile.address || '')}" placeholder="مثال: شارع جيهان - عمارة 14 الدور الثالث بجوار الصيدلية" />
            </div>
            <div class="form-grid two-col">
              <div class="field">
                <label for="modalCustomerPhone">رقم الموبايل للتواصل *</label>
                <input type="tel" id="modalCustomerPhone" value="${escapeHtml(state.profile.phone || '')}" placeholder="010xxxxxxxx" dir="ltr" style="text-align:right;" />
              </div>
              <div class="field">
                <label for="modalOrderNote">ملاحظات للمندوب (اختياري)</label>
                <input type="text" id="modalOrderNote" value="${escapeHtml(state.bookingNote || '')}" placeholder="مثال: رن الجرس / بدون شطة" />
              </div>
            </div>
          </div>
        `}

        <!-- Payment Method -->
        <div>
          <div class="fulfillment-picker-title" style="margin-bottom:8px;">
            <span>طريقة الدفع</span>
          </div>
          <div class="payment-pills">
            <button type="button" class="pay-pill ${state.bookingPayment === 'cash' ? 'active' : ''}" data-pay-method="cash">
              <span>💵</span>
              <span>كاش عند الاستلام</span>
            </button>
            <button type="button" class="pay-pill ${state.bookingPayment === 'wallet' ? 'active' : ''}" data-pay-method="wallet">
              <span>📱</span>
              <span>إنستاباي / محفظة</span>
            </button>
            <button type="button" class="pay-pill ${state.bookingPayment === 'card' ? 'active' : ''}" data-pay-method="card">
              <span>💳</span>
              <span>بطاقة بنكية</span>
            </button>
          </div>
        </div>

        <!-- Receipt Breakdown -->
        <div class="summary-box">
          <div class="summary-line">
            <span>سعر الوجبة (${state.bookingQty} × ${offer.newPrice} ج.م)</span>
            <span>${subtotal} ج.م</span>
          </div>
          <div class="summary-line savings">
            <span>خصم لقطة من السعر الأصلي (${origTotal} ج.م)</span>
            <span>- ${savings} ج.م</span>
          </div>
          <div class="summary-line">
            <span>${isDelivery ? 'رسوم توصيل الدليفري' : 'رسوم الاستلام من المحل'}</span>
            <span style="color:${isDelivery ? 'var(--ink)' : 'var(--emerald-dark)'}; font-weight:800;">
              ${isDelivery ? `+ ${deliveryFee} ج.م` : 'مجاني (0 ج.م)'}
            </span>
          </div>
          <div class="summary-line total">
            <span>الإجمالي النهائي</span>
            <span>${grandTotal} ج.م</span>
          </div>
        </div>

        <div class="error-msg" id="bookingErrorMsg"></div>

        <!-- Dual CTA Footer -->
        <div class="modal-cta-row">
          <button type="button" class="btn-primary" id="confirmBookingBtn">
            ${isDelivery
              ? `تأكيد طلب الدليفري &bull; ${grandTotal} ج.م`
              : `تأكيد الاستلام من المحل &bull; ${grandTotal} ج.م`}
          </button>
          <button type="button" class="btn-outline" id="addModalToCartBtn" style="padding: 13px 16px; white-space:nowrap;">
            + للسلة
          </button>
        </div>
      </div>
    `;
  }

  function syncBookingInputsToState() {
    const addr = document.getElementById('modalDeliveryAddress');
    const phone = document.getElementById('modalCustomerPhone');
    const note = document.getElementById('modalOrderNote');
    if (addr) state.profile.address = addr.value;
    if (phone) state.profile.phone = phone.value;
    if (note) state.bookingNote = note.value;
  }

  function confirmSingleBooking() {
    const offer = state.offers.find((o) => o.id === state.activeBookingOfferId);
    if (!offer || offer.bagsAvailable < state.bookingQty) {
      showToast('عذراً، الكمية المطلوبة غير متوفرة الآن.');
      return;
    }

    const isDelivery = state.bookingMode === 'delivery';
    const errEl = document.getElementById('bookingErrorMsg');
    let deliveryAddress = '';
    let customerPhone = '';
    let note = '';

    if (isDelivery) {
      syncBookingInputsToState();
      deliveryAddress = (state.profile.address || '').trim();
      customerPhone = (state.profile.phone || '').trim();
      note = (state.bookingNote || '').trim();

      if (deliveryAddress.length < 5) {
        errEl.textContent = 'من فضلك اكتب عنوان التوصيل بالتفصيل لإرسال المندوب.';
        errEl.classList.add('visible');
        document.getElementById('modalDeliveryAddress')?.focus();
        return;
      }
      if (customerPhone.length < 10) {
        errEl.textContent = 'من فضلك أدخل رقم موبايل صحيح للتواصل معك عند التوصيل.';
        errEl.classList.add('visible');
        document.getElementById('modalCustomerPhone')?.focus();
        return;
      }
    }

    errEl.classList.remove('visible');

    const code = generatePickupCode();
    const subtotal = offer.newPrice * state.bookingQty;
    const deliveryFee = isDelivery ? offer.deliveryFee : 0;
    const totalPrice = subtotal + deliveryFee;
    const savedAmount = (offer.oldPrice - offer.newPrice) * state.bookingQty;
    const timeStr = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });

    const booking = {
      id: 'bk-' + Date.now(),
      offerId: offer.id,
      code,
      storeName: offer.storeName,
      storeAddress: offer.storeAddress,
      title: offer.title,
      image: offer.image || getCategoryDefaultPhoto(offer.category),
      area: offer.area,
      pickupWindow: offer.pickupWindow,
      qty: state.bookingQty,
      mode: state.bookingMode,
      payment: state.bookingPayment,
      deliveryFee,
      totalPrice,
      savedAmount,
      deliveryAddress,
      customerPhone,
      note,
      status: 'confirmed',
      createdAt: 'اليوم ' + timeStr
    };

    offer.bagsAvailable = Math.max(0, offer.bagsAvailable - state.bookingQty);
    state.bookings.unshift(booking);
    saveState();
    renderAll();

    renderBookingConfirmation(booking);
    showToast(`تم تأكيد طلبك بنجاح! كود الاستلام: ${code}`);
  }

  function renderBookingConfirmation(booking) {
    const isDelivery = booking.mode === 'delivery';
    const sheet = document.getElementById('bookingModalSheet');
    sheet.innerHTML = `
      <div class="modal-header">
        <h3 class="modal-title">تم تأكيد طلبك بنجاح! 🎉</h3>
        <button class="modal-close" id="closeBookingModalInner" aria-label="إغلاق">&times;</button>
      </div>
      <div class="modal-body">
        <div class="confirm-box">
          <div class="confirm-check">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <h3 style="font-size:1.25rem; font-weight:900; color:var(--ink);">مبروك! وفّرت ${booking.savedAmount} ج.م في اللقطة دي</h3>
          <p style="font-size:0.86rem; color:var(--ink-2); max-width:420px;">
            ${isDelivery
              ? `طلبك في الطريق للتحضير! مندوب لقطة هيوصلك من <strong>${escapeHtml(booking.storeName)}</strong> لحد باب البيت.`
              : `احتفظ بكود الاستلام وأظهره للكاشير في <strong>${escapeHtml(booking.storeName)}</strong> خلال ميعاد الاستلام.`}
          </p>

          <div class="code-display-card">
            <div style="font-size:0.76rem; color:rgba(255,255,255,0.72);">كود الاستلام الفوري</div>
            <div class="code-display-value">${escapeHtml(booking.code)}</div>
            <svg width="190" height="32" viewBox="0 0 180 32" aria-hidden="true" style="opacity:0.9; margin-bottom:10px;">
              <g fill="#ffbe85">
                <rect x="6" y="2" width="4" height="28"/><rect x="13" y="2" width="2" height="28"/><rect x="18" y="2" width="6" height="28"/>
                <rect x="28" y="2" width="3" height="28"/><rect x="34" y="2" width="5" height="28"/><rect x="43" y="2" width="2" height="28"/>
                <rect x="49" y="2" width="7" height="28"/><rect x="60" y="2" width="3" height="28"/><rect x="67" y="2" width="4" height="28"/>
                <rect x="75" y="2" width="2" height="28"/><rect x="81" y="2" width="6" height="28"/><rect x="91" y="2" width="3" height="28"/>
                <rect x="98" y="2" width="5" height="28"/><rect x="107" y="2" width="2" height="28"/><rect x="113" y="2" width="7" height="28"/>
                <rect x="124" y="2" width="3" height="28"/><rect x="131" y="2" width="4" height="28"/><rect x="139" y="2" width="2" height="28"/>
                <rect x="145" y="2" width="6" height="28"/><rect x="155" y="2" width="3" height="28"/><rect x="162" y="2" width="5" height="28"/><rect x="170" y="2" width="4" height="28"/>
              </g>
            </svg>
            <div>
              <button type="button" class="btn-primary" style="padding:8px 18px; font-size:0.82rem;" data-copy-code="${escapeHtml(booking.code)}">نسخ الكود</button>
            </div>
          </div>

          <div class="tracker-steps">
            <div class="tracker-step done">
              <span class="tracker-dot">✓</span>
              <span>تم التأكيد</span>
            </div>
            <div class="tracker-step active">
              <span class="tracker-dot">2</span>
              <span>${isDelivery ? 'المحل يجهّز الطلب' : 'تجهيز الشنطة'}</span>
            </div>
            <div class="tracker-step">
              <span class="tracker-dot">3</span>
              <span>${isDelivery ? 'في الطريق لبابك' : 'استلام من المحل'}</span>
            </div>
          </div>

          <div class="summary-box" style="width:100%; text-align:right;">
            <div class="summary-line"><span>الطريقة المختارة</span><strong>${isDelivery ? `🛵 دليفري (+${booking.deliveryFee} ج.م)` : '🏪 استلام من المحل (0 ج.م)'}</strong></div>
            <div class="summary-line"><span>طريقة الدفع</span><strong>${escapeHtml(paymentLabel(booking.payment))}</strong></div>
            <div class="summary-line"><span>ميعاد الاستلام</span><strong>${escapeHtml(booking.pickupWindow)}</strong></div>
            <div class="summary-line"><span>${isDelivery ? 'عنوان التوصيل' : 'موقع الفرع'}</span><span style="max-width:62%; text-align:left; font-weight:700;">${escapeHtml(isDelivery ? booking.deliveryAddress : (booking.storeAddress || booking.area))}</span></div>
            <div class="summary-line total"><span>الإجمالي المطلوب</span><span>${booking.totalPrice} ج.م</span></div>
          </div>

          <div style="display:flex; gap:10px; width:100%;">
            <button type="button" class="btn-dark" id="goToMyBookingsBtn" style="flex:1;">متابعة في طلباتي (${state.bookings.length})</button>
            <button type="button" class="btn-outline" id="doneBookingCloseBtn">متابعة التصفح</button>
          </div>
        </div>
      </div>
    `;
  }

  // ================= CART CHECKOUT MODAL =================
  function addToCart(offerId, qty = 1) {
    const offer = state.offers.find((o) => o.id === offerId);
    if (!offer || offer.bagsAvailable <= 0) {
      showToast('نفدت الكمية من هذا العرض.');
      return;
    }
    const existing = state.cart.find((c) => c.offerId === offerId);
    if (existing) {
      if (existing.qty + qty > offer.bagsAvailable) {
        showToast(`الحد الأقصى المتاح من هذا العرض هو ${offer.bagsAvailable} شنط.`);
        existing.qty = offer.bagsAvailable;
      } else {
        existing.qty += qty;
      }
    } else {
      state.cart.push({ offerId, qty: Math.min(qty, offer.bagsAvailable) });
    }
    renderFloatingCart();
    showToast(`✓ تمت إضافة «${offer.storeName}» إلى السلة`);
  }

  function openCartModal() {
    state.cartMode = state.profile.preferredMode || 'pickup';
    renderCartModalBody();
    document.getElementById('cartModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartModal() {
    document.getElementById('cartModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCartModalBody() {
    const body = document.getElementById('cartModalBody');
    const totals = getCartTotals();

    if (totals.items.length === 0) {
      body.innerHTML = `
        <div class="empty-state" style="border:none; padding:26px 10px;">
          <div class="empty-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </div>
          <h3>السلة فارغة حالياً</h3>
          <p style="color:var(--ink-muted);">أضف وجباتك ومخبوزاتك المفضلة باستخدام زر (+) أو اضغط على أي عرض للطلب السريع.</p>
          <button type="button" class="btn-primary" id="closeEmptyCartBtn">تصفح العروض الآن</button>
        </div>
      `;
      return;
    }

    const isDelivery = state.cartMode === 'delivery';
    const deliveryFee = isDelivery ? totals.deliveryFee : 0;
    const grandTotal = totals.subtotal + deliveryFee;

    body.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${totals.items.map(({ offer, qty }) => `
          <div class="cart-item-row">
            <img class="cart-item-img" src="${escapeHtml(offer.image)}" alt="${escapeHtml(offer.title)}" />
            <div class="cart-item-meta">
              <div class="cart-item-title">${escapeHtml(offer.title)}</div>
              <div class="cart-item-store">${escapeHtml(offer.storeName)} &bull; ${offer.newPrice} ج.م</div>
            </div>
            <div class="cart-item-controls">
              <button type="button" class="mini-qty-btn" data-cart-dec="${escapeHtml(offer.id)}">&minus;</button>
              <strong style="font-family:var(--font-display); min-width:18px; text-align:center;">${qty}</strong>
              <button type="button" class="mini-qty-btn" data-cart-inc="${escapeHtml(offer.id)}">+</button>
            </div>
          </div>
        `).join('')}
      </div>

      <div>
        <div class="fulfillment-picker-title">
          <span>اختار طريقة استلام السلة</span>
          <span style="color:var(--brand); font-weight:700;">مهم</span>
        </div>
        <div class="fulfillment-cards-grid">
          <button type="button" class="f-choice-card pickup-card ${!isDelivery ? 'selected' : ''}" data-cart-mode="pickup">
            <div class="f-choice-top">
              <span class="f-choice-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
              </span>
              <span class="f-choice-check">${!isDelivery ? '✓' : ''}</span>
            </div>
            <div class="f-choice-name">استلام من المحل</div>
            <p class="f-choice-desc">استلام ذاتي بكود فوري من المحل</p>
            <span class="f-choice-price-pill free">مجاني &bull; 0 ج.م</span>
          </button>

          <button type="button" class="f-choice-card delivery-card ${isDelivery ? 'selected' : ''}" data-cart-mode="delivery">
            <div class="f-choice-top">
              <span class="f-choice-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
              </span>
              <span class="f-choice-check">${isDelivery ? '✓' : ''}</span>
            </div>
            <div class="f-choice-name">توصيل دليفري</div>
            <p class="f-choice-desc">مندوب لقطة يجمعلك السلة لحد باب البيت</p>
            <span class="f-choice-price-pill paid">+ ${totals.deliveryFee} ج.م توصيل</span>
          </button>
        </div>
      </div>

      ${isDelivery ? `
        <div class="delivery-form-box">
          <div class="field">
            <label for="cartDeliveryAddress">عنوان التوصيل بالتفصيل *</label>
            <input type="text" id="cartDeliveryAddress" value="${escapeHtml(state.profile.address || '')}" placeholder="مثال: شارع المختلط - برج النور الدور 3" />
          </div>
          <div class="field">
            <label for="cartCustomerPhone">رقم الموبايل *</label>
            <input type="tel" id="cartCustomerPhone" value="${escapeHtml(state.profile.phone || '')}" placeholder="010xxxxxxxx" dir="ltr" style="text-align:right;" />
          </div>
        </div>
      ` : ''}

      <div class="payment-pills">
        <button type="button" class="pay-pill ${state.cartPayment === 'cash' ? 'active' : ''}" data-cart-pay="cash"><span>💵</span><span>كاش</span></button>
        <button type="button" class="pay-pill ${state.cartPayment === 'wallet' ? 'active' : ''}" data-cart-pay="wallet"><span>📱</span><span>إنستاباي</span></button>
        <button type="button" class="pay-pill ${state.cartPayment === 'card' ? 'active' : ''}" data-cart-pay="card"><span>💳</span><span>بطاقة</span></button>
      </div>

      <div class="summary-box">
        <div class="summary-line"><span>إجمالي المنتجات (${totals.itemsCount} شنط)</span><span>${totals.subtotal} ج.م</span></div>
        <div class="summary-line savings"><span>إجمالي التوفير</span><span>- ${totals.savings} ج.م</span></div>
        <div class="summary-line"><span>التوصيل</span><span style="color:${isDelivery ? 'var(--ink)' : 'var(--emerald-dark)'}; font-weight:800;">${isDelivery ? `+ ${deliveryFee} ج.م` : 'مجاني (0 ج.م)'}</span></div>
        <div class="summary-line total"><span>الإجمالي النهائي</span><span>${grandTotal} ج.م</span></div>
      </div>

      <div class="error-msg" id="cartErrorMsg"></div>

      <button type="button" class="btn-primary" id="confirmCartCheckoutBtn" style="width:100%; padding:15px; font-size:0.98rem;">
        ${isDelivery ? `تأكيد الدليفري للسلة • ${grandTotal} ج.م` : `تأكيد الاستلام من المحل • ${grandTotal} ج.م`}
      </button>
    `;
  }

  function confirmCartCheckout() {
    const totals = getCartTotals();
    if (totals.items.length === 0) return;

    const isDelivery = state.cartMode === 'delivery';
    const errEl = document.getElementById('cartErrorMsg');
    let deliveryAddress = '';
    let customerPhone = '';

    if (isDelivery) {
      const addr = document.getElementById('cartDeliveryAddress');
      const phone = document.getElementById('cartCustomerPhone');
      deliveryAddress = (addr ? addr.value : '').trim();
      customerPhone = (phone ? phone.value : '').trim();
      if (deliveryAddress.length < 5) {
        errEl.textContent = 'من فضلك اكتب عنوان التوصيل بالتفصيل.';
        errEl.classList.add('visible');
        addr?.focus();
        return;
      }
      if (customerPhone.length < 10) {
        errEl.textContent = 'من فضلك اكتب رقم موبايل صحيح للتواصل.';
        errEl.classList.add('visible');
        phone?.focus();
        return;
      }
      state.profile.address = deliveryAddress;
      state.profile.phone = customerPhone;
    }

    const timeStr = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    let lastBooking = null;

    totals.items.forEach(({ offer, qty }, idx) => {
      const code = generatePickupCode();
      const feeForItem = isDelivery && idx === 0 ? totals.deliveryFee : 0;
      const bk = {
        id: 'bk-' + Date.now() + '-' + idx,
        offerId: offer.id,
        code,
        storeName: offer.storeName,
        storeAddress: offer.storeAddress,
        title: offer.title,
        image: offer.image || getCategoryDefaultPhoto(offer.category),
        area: offer.area,
        pickupWindow: offer.pickupWindow,
        qty,
        mode: state.cartMode,
        payment: state.cartPayment,
        deliveryFee: feeForItem,
        totalPrice: offer.newPrice * qty + feeForItem,
        savedAmount: (offer.oldPrice - offer.newPrice) * qty,
        deliveryAddress,
        customerPhone,
        note: '',
        status: 'confirmed',
        createdAt: 'اليوم ' + timeStr
      };
      offer.bagsAvailable = Math.max(0, offer.bagsAvailable - qty);
      state.bookings.unshift(bk);
      lastBooking = bk;
    });

    state.cart = [];
    saveState();
    closeCartModal();
    renderAll();

    if (lastBooking) {
      document.getElementById('bookingModal').classList.add('open');
      document.body.style.overflow = 'hidden';
      renderBookingConfirmation(lastBooking);
    }
    showToast(`🎉 تم تأكيد طلب السلة بنجاح! وفّرت ${totals.savings} ج.م`);
  }

  // ================= LOCATION MODAL =================
  function openLocationModal() {
    const body = document.getElementById('locationModalBody');
    body.innerHTML = AREAS.map((a) => {
      const count = a.id === 'الكل'
        ? state.offers.length
        : state.offers.filter((o) => o.area === a.id).length;
      return `
        <button type="button" class="location-option ${state.selectedArea === a.id ? 'active' : ''}" data-select-area="${escapeHtml(a.id)}">
          <div>
            <div style="font-family:var(--font-display); font-size:0.96rem; font-weight:800; color:var(--ink);">${escapeHtml(a.label)}</div>
            <div style="font-size:0.78rem; color:var(--ink-muted); font-weight:600;">${escapeHtml(a.city)} &bull; دليفري ${a.defaultDelivery} ج.م (${a.eta})</div>
          </div>
          <span style="background:var(--surface-subtle); color:var(--ink); padding:5px 12px; border-radius:999px; font-family:var(--font-display); font-size:0.76rem; font-weight:800;">${count} عرض</span>
        </button>
      `;
    }).join('');

    document.getElementById('locationModal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLocationModal() {
    document.getElementById('locationModal').classList.remove('open');
    document.body.style.overflow = '';
  }

  // ================= NAVIGATION & MODES =================
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll('.app-view').forEach((v) => {
      v.classList.toggle('active', v.id === 'view-' + viewName);
    });
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    renderFloatingCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setPreferredMode(mode) {
    state.profile.preferredMode = mode;
    state.bookingMode = mode;
    state.cartMode = mode;
    saveState();
    renderAll();
    showToast(mode === 'pickup' ? '🏪 تم اختيار الاستلام من المحل (مجاني 0 ج.م)' : '🛵 تم اختيار التوصيل الدليفري لباب البيت');
  }

  // ================= COUNTDOWN CLOCK =================
  function startFlashCountdown() {
    let totalSec = 2 * 3600 + 44 * 60 + 59;
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMins');
    const sEl = document.getElementById('cdSecs');
    function tick() {
      if (hEl) hEl.textContent = String(Math.floor(totalSec / 3600)).padStart(2, '0');
      if (mEl) mEl.textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
      if (sEl) sEl.textContent = String(totalSec % 60).padStart(2, '0');
      totalSec = totalSec > 0 ? totalSec - 1 : 3 * 3600;
    }
    tick();
    setInterval(tick, 1000);
  }

  // ================= GLOBAL CLICK DELEGATION =================
  document.addEventListener('click', (e) => {
    // 1. View switching
    const viewBtn = e.target.closest('[data-view]');
    if (viewBtn) {
      switchView(viewBtn.dataset.view);
      return;
    }

    // 2. Favorite heart button (prevent opening card modal)
    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) {
      e.stopPropagation();
      const id = favBtn.dataset.favId;
      const idx = state.favorites.indexOf(id);
      if (idx > -1) {
        state.favorites.splice(idx, 1);
        showToast('تمت الإزالة من المفضلة');
      } else {
        state.favorites.push(id);
        showToast('♥ تمت الإضافة إلى المفضلة');
      }
      saveState();
      renderFlashAndAllOffers();
      return;
    }

    // 3. Quick Add (+) button on card
    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) {
      e.stopPropagation();
      addToCart(quickAdd.dataset.quickAdd, 1);
      return;
    }

    // 4. Quick search tag
    const qTag = e.target.closest('[data-quick-search]');
    if (qTag) {
      const val = qTag.dataset.quickSearch;
      const input = document.getElementById('searchInput');
      input.value = val;
      state.searchQuery = val;
      state.selectedArea = 'الكل';
      state.selectedCategory = 'الكل';
      document.getElementById('searchClearBtn').classList.add('visible');
      if (state.activeView !== 'home') switchView('home');
      renderAll();
      document.getElementById('dealsAnchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    // 5. Fulfillment preference toggles
    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn) {
      setPreferredMode(modeBtn.dataset.mode);
      return;
    }

    const prefCard = e.target.closest('[data-pref-mode]');
    if (prefCard) {
      setPreferredMode(prefCard.dataset.prefMode);
      return;
    }

    // 6. Category filter
    const catBtn = e.target.closest('[data-cat]');
    if (catBtn) {
      state.selectedCategory = catBtn.dataset.cat;
      renderCategories();
      renderFlashAndAllOffers();
      renderNearbyStores();
      return;
    }

    // 7. Area quick pills & modal options
    const areaPill = e.target.closest('[data-area-pick]');
    if (areaPill) {
      state.selectedArea = areaPill.dataset.areaPick;
      renderAll();
      return;
    }

    const locOpt = e.target.closest('[data-select-area]');
    if (locOpt) {
      state.selectedArea = locOpt.dataset.selectArea;
      closeLocationModal();
      renderAll();
      showToast(`📍 تم تغيير المنطقة إلى: ${state.selectedArea === 'الكل' ? 'المنصورة ودمياط' : state.selectedArea}`);
      return;
    }

    // 8. Open purchase modal from offer card, hero tile, or nearby store card
    const offerCard = e.target.closest('[data-offer-id]');
    if (offerCard) {
      openBookingModal(offerCard.dataset.offerId);
      return;
    }

    // 9. Inside Purchase Modal
    if (e.target.id === 'closeBookingModalInner' || e.target.id === 'doneBookingCloseBtn') {
      closeBookingModal();
      return;
    }

    if (e.target.id === 'qtyMinusBtn' || e.target.id === 'qtyPlusBtn') {
      const offer = state.offers.find((o) => o.id === state.activeBookingOfferId);
      if (!offer) return;
      syncBookingInputsToState();
      if (e.target.id === 'qtyMinusBtn' && state.bookingQty > 1) state.bookingQty--;
      if (e.target.id === 'qtyPlusBtn' && state.bookingQty < offer.bagsAvailable) state.bookingQty++;
      renderBookingModalContent(offer);
      return;
    }

    const modalModeCard = e.target.closest('[data-modal-mode]');
    if (modalModeCard) {
      const offer = state.offers.find((o) => o.id === state.activeBookingOfferId);
      if (!offer) return;
      syncBookingInputsToState();
      state.bookingMode = modalModeCard.dataset.modalMode;
      renderBookingModalContent(offer);
      return;
    }

    const payBtn = e.target.closest('[data-pay-method]');
    if (payBtn) {
      const offer = state.offers.find((o) => o.id === state.activeBookingOfferId);
      if (!offer) return;
      syncBookingInputsToState();
      state.bookingPayment = payBtn.dataset.payMethod;
      renderBookingModalContent(offer);
      return;
    }

    if (e.target.id === 'confirmBookingBtn') {
      confirmSingleBooking();
      return;
    }

    if (e.target.id === 'addModalToCartBtn') {
      if (state.activeBookingOfferId) {
        addToCart(state.activeBookingOfferId, state.bookingQty);
        closeBookingModal();
      }
      return;
    }

    if (e.target.id === 'goToMyBookingsBtn') {
      closeBookingModal();
      switchView('bookings');
      return;
    }

    // 10. Inside Cart Checkout Modal
    const cartDec = e.target.closest('[data-cart-dec]');
    if (cartDec) {
      const id = cartDec.dataset.cartDec;
      const idx = state.cart.findIndex((c) => c.offerId === id);
      if (idx > -1) {
        state.cart[idx].qty--;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      }
      renderFloatingCart();
      renderCartModalBody();
      return;
    }

    const cartInc = e.target.closest('[data-cart-inc]');
    if (cartInc) {
      addToCart(cartInc.dataset.cartInc, 1);
      renderCartModalBody();
      return;
    }

    const cartModeCard = e.target.closest('[data-cart-mode]');
    if (cartModeCard) {
      const addr = document.getElementById('cartDeliveryAddress');
      const phone = document.getElementById('cartCustomerPhone');
      if (addr) state.profile.address = addr.value;
      if (phone) state.profile.phone = phone.value;
      state.cartMode = cartModeCard.dataset.cartMode;
      renderCartModalBody();
      return;
    }

    const cartPayBtn = e.target.closest('[data-cart-pay]');
    if (cartPayBtn) {
      const addr = document.getElementById('cartDeliveryAddress');
      const phone = document.getElementById('cartCustomerPhone');
      if (addr) state.profile.address = addr.value;
      if (phone) state.profile.phone = phone.value;
      state.cartPayment = cartPayBtn.dataset.cartPay;
      renderCartModalBody();
      return;
    }

    if (e.target.id === 'confirmCartCheckoutBtn') {
      confirmCartCheckout();
      return;
    }

    if (e.target.id === 'closeEmptyCartBtn') {
      closeCartModal();
      return;
    }

    // 11. Merchant Photo Picker
    const photoPick = e.target.closest('[data-pick-photo]');
    if (photoPick) {
      state.merchantSelectedPhoto = photoPick.dataset.pickPhoto;
      renderMerchantPhotoPicker();
      renderMerchantPreview();
      return;
    }

    // 12. Booking ticket actions
    const copyBtn = e.target.closest('[data-copy-code]');
    if (copyBtn) {
      const code = copyBtn.dataset.copyCode;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      showToast(`✓ تم نسخ الكود: ${code}`);
      return;
    }

    const completeBtn = e.target.closest('[data-complete-booking]');
    if (completeBtn) {
      const bk = state.bookings.find((b) => b.id === completeBtn.dataset.completeBooking);
      if (bk) {
        bk.status = 'completed';
        saveState();
        renderBookings();
        showToast('بالهنا والشفا! تم تأكيد الاستلام بنجاح.');
      }
      return;
    }

    const cancelBtn = e.target.closest('[data-cancel-booking]');
    if (cancelBtn) {
      const idx = state.bookings.findIndex((b) => b.id === cancelBtn.dataset.cancelBooking);
      if (idx > -1) {
        const bk = state.bookings[idx];
        const offer = state.offers.find((o) => o.id === bk.offerId);
        if (offer) offer.bagsAvailable += bk.qty;
        state.bookings.splice(idx, 1);
        saveState();
        renderAll();
        showToast('تم إلغاء الطلب وإرجاع الشنط للعرض.');
      }
      return;
    }

    // 13. Empty state helpers
    if (e.target.id === 'showAllAreasBtn') {
      state.selectedArea = 'الكل';
      renderAll();
      return;
    }

    if (e.target.id === 'resetFiltersBtn') {
      state.selectedArea = 'الكل';
      state.selectedCategory = 'الكل';
      state.searchQuery = '';
      document.getElementById('searchInput').value = '';
      document.getElementById('searchClearBtn').classList.remove('visible');
      renderAll();
      return;
    }

    if (e.target.id === 'emptyBookingsExploreBtn' || e.target.id === 'goExploreFromBookings') {
      switchView('home');
      return;
    }
  });

  // Direct listeners
  document.getElementById('brandHomeBtn').addEventListener('click', () => switchView('home'));
  document.getElementById('openLocationBtn').addEventListener('click', openLocationModal);
  document.getElementById('closeLocationModal').addEventListener('click', closeLocationModal);
  document.getElementById('headerCartBtn').addEventListener('click', openCartModal);
  document.getElementById('fcbOpenBtn').addEventListener('click', openCartModal);
  document.getElementById('closeCartModal').addEventListener('click', closeCartModal);
  document.getElementById('heroMerchantBtn').addEventListener('click', () => switchView('merchant'));
  document.getElementById('heroExploreBtn').addEventListener('click', () => {
    document.getElementById('dealsAnchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderFlashAndAllOffers();
    renderNearbyStores();
  });

  // Close modals on backdrop click or Escape
  document.getElementById('bookingModal').addEventListener('click', (e) => {
    if (e.target.id === 'bookingModal') closeBookingModal();
  });
  document.getElementById('cartModal').addEventListener('click', (e) => {
    if (e.target.id === 'cartModal') closeCartModal();
  });
  document.getElementById('locationModal').addEventListener('click', (e) => {
    if (e.target.id === 'locationModal') closeLocationModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeCartModal();
      closeLocationModal();
    }
  });

  // Live Search
  const searchInput = document.getElementById('searchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    searchClearBtn.classList.toggle('visible', searchInput.value.length > 0);
    if (state.activeView !== 'home') switchView('home');
    renderFlashAndAllOffers();
    renderNearbyStores();
  });
  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    searchClearBtn.classList.remove('visible');
    renderFlashAndAllOffers();
    renderNearbyStores();
    searchInput.focus();
  });

  // Saved Profile Form
  document.getElementById('savedAddressForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.profile.name = document.getElementById('profileName').value.trim();
    state.profile.phone = document.getElementById('profilePhone').value.trim();
    state.profile.area = document.getElementById('profileArea').value;
    state.profile.address = document.getElementById('profileAddress').value.trim();
    saveState();
    showToast('✓ تم حفظ بيانات التوصيل بنجاح!');
  });

  // Merchant Form
  document.getElementById('mArea').addEventListener('change', (e) => {
    const areaInfo = AREAS.find((a) => a.id === e.target.value);
    if (areaInfo) document.getElementById('mDeliveryFee').value = areaInfo.defaultDelivery;
    renderMerchantPreview();
  });

  ['mStoreName', 'mTitle', 'mCategory', 'mPickupWindow', 'mOldPrice', 'mNewPrice', 'mBags', 'mDeliveryFee', 'mDesc'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderMerchantPreview);
    document.getElementById(id).addEventListener('change', renderMerchantPreview);
  });

  document.getElementById('quickFillMerchantBtn').addEventListener('click', () => {
    const samples = [
      {
        store: 'حلواني قصر الشام - المختلط',
        area: 'المختلط',
        title: 'بوكس سينابون وتشيز كيك ودوناتس طازج',
        cat: 'مخبوزات وحلواني',
        window: '9:30 م - 11:45 م',
        oldP: 210,
        newP: 105,
        bags: 5,
        fee: 15,
        addr: 'شارع المختلط - بجوار مول الجامعة',
        desc: '4 قطع سينابون ودوناتس بالشوكولاتة + تشيز كيك طازج من إنتاج اليوم.',
        photo: 'assets/cafe-brioche.jpg'
      },
      {
        store: 'مطعم ومشويات جيهان',
        area: 'شارع جيهان',
        title: 'بوكس شاورما سوري وفتة ساخنة بالتومية',
        cat: 'أكل جاهز',
        window: '10:00 م - 12:00 ص',
        oldP: 195,
        newP: 99,
        bags: 4,
        fee: 15,
        addr: 'شارع جيهان - أمام كلية الطب',
        desc: '2 ساندوتش شاورما سوري كبير + فتة شاورما ساخنة وتومية.',
        photo: 'assets/meal-shawarma.jpg'
      },
      {
        store: 'بيتزا الكورنيش - دمياط',
        area: 'دمياط',
        title: '2 بيتزا وسط (رانش + مارجريتا) وبطاطس',
        cat: 'أكل جاهز',
        window: '8:30 م - 11:00 م',
        oldP: 220,
        newP: 110,
        bags: 6,
        fee: 20,
        addr: 'كورنيش النيل - دمياط',
        desc: '2 بيتزا طازجة بالجبنة الموزاريلا + بطاطس ذهبية مقرمشة.',
        photo: 'assets/meal-pizza.jpg'
      }
    ];
    const s = samples[Math.floor(Math.random() * samples.length)];
    document.getElementById('mStoreName').value = s.store;
    document.getElementById('mArea').value = s.area;
    document.getElementById('mTitle').value = s.title;
    document.getElementById('mCategory').value = s.cat;
    document.getElementById('mPickupWindow').value = s.window;
    document.getElementById('mOldPrice').value = s.oldP;
    document.getElementById('mNewPrice').value = s.newP;
    document.getElementById('mBags').value = s.bags;
    document.getElementById('mDeliveryFee').value = s.fee;
    document.getElementById('mAddress').value = s.addr;
    document.getElementById('mDesc').value = s.desc;
    document.getElementById('mIsFlash').checked = true;
    state.merchantSelectedPhoto = s.photo;
    renderMerchantPhotoPicker();
    renderMerchantPreview();
    showToast('✓ تم تعبئة مثال جاهز — اضغط نشر لمشاهدته فوراً!');
  });

  document.getElementById('merchantOfferForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('merchantFormError');
    const storeName = document.getElementById('mStoreName').value.trim();
    const area = document.getElementById('mArea').value;
    const title = document.getElementById('mTitle').value.trim();
    const category = document.getElementById('mCategory').value;
    const pickupWindow = document.getElementById('mPickupWindow').value.trim();
    const oldPrice = Number(document.getElementById('mOldPrice').value);
    const newPrice = Number(document.getElementById('mNewPrice').value);
    const bagsAvailable = Number(document.getElementById('mBags').value);
    const deliveryFee = Number(document.getElementById('mDeliveryFee').value) || 0;
    const storeAddress = document.getElementById('mAddress').value.trim() || `${area} - الشارع الرئيسي`;
    const desc = document.getElementById('mDesc').value.trim() || 'عرض فائض طازج من إنتاج اليوم بسعر مخفّض.';
    const isFlash = document.getElementById('mIsFlash').checked;

    if (!storeName || !title || !pickupWindow || oldPrice <= 0 || newPrice <= 0) {
      err.textContent = 'يرجى إكمال جميع الحقول المطلوبة بشكل صحيح.';
      err.classList.add('visible');
      return;
    }
    if (newPrice >= oldPrice) {
      err.textContent = 'السعر في لقطة يجب أن يكون أقل من السعر الأصلي لإظهار الخصم.';
      err.classList.add('visible');
      return;
    }
    err.classList.remove('visible');

    const newOffer = {
      id: 'off-custom-' + Date.now(),
      storeName,
      title,
      category,
      area,
      storeAddress,
      pickupWindow,
      deliveryEta: '25 - 35 د',
      oldPrice,
      newPrice,
      bagsAvailable: Math.max(1, bagsAvailable),
      rating: 5.0,
      reviewsCount: 1,
      deliveryFee,
      isFlash,
      image: state.merchantSelectedPhoto || getCategoryDefaultPhoto(category),
      items: ['✨ عرض جديد اليوم', `📦 ${bagsAvailable} شنط متاحة`, `📍 ${area}`],
      desc
    };

    state.offers.unshift(newOffer);
    state.selectedArea = area;
    state.selectedCategory = 'الكل';
    state.searchQuery = '';
    searchInput.value = '';
    searchClearBtn.classList.remove('visible');
    saveState();

    e.target.reset();
    document.getElementById('mPickupWindow').value = '9:00 م - 11:30 م';
    document.getElementById('mBags').value = '5';
    document.getElementById('mDeliveryFee').value = '15';
    document.getElementById('mIsFlash').checked = true;

    renderAll();
    switchView('home');
    showToast(`🎉 تم نشر عرض «${storeName}» فوراً في منطقة ${area}!`);
  });

  document.getElementById('resetDemoDataBtn').addEventListener('click', () => {
    state.offers = JSON.parse(JSON.stringify(INITIAL_OFFERS));
    state.bookings = [];
    state.cart = [];
    state.selectedArea = 'المختلط';
    state.selectedCategory = 'الكل';
    saveState();
    renderAll();
    showToast('تمت استعادة العروض الأصلية بنجاح.');
  });

  // ================= INIT =================
  renderAll();
  startFlashCountdown();
})();
