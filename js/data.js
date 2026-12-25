/* ==========================================================================
   YUVADAŞ Demonstration Dataset & Client-Side localStorage Store
   20 Major Turkish Cities · 20 Diverse Pets · Zero Video · No-Sale Policy
   No Firebase / No Backend — pure client-side mock state.
   ========================================================================== */

(function () {
  const TURKEY_CITIES = [
    { city: 'İstanbul', districts: ['Kadıköy', 'Beşiktaş', 'Üsküdar', 'Şişli', 'Bakırköy'] },
    { city: 'Ankara', districts: ['Çankaya', 'Yenimahalle', 'Keçiören', 'Etimesgut'] },
    { city: 'İzmir', districts: ['Menemen', 'Bornova', 'Bayraklı', 'Karşıyaka', 'Konak'] },
    { city: 'Bursa', districts: ['Nilüfer', 'Osmangazi', 'Yıldırım'] },
    { city: 'Antalya', districts: ['Konyaaltı', 'Muratpaşa', 'Kepez'] },
    { city: 'Adana', districts: ['Seyhan', 'Çukurova'] },
    { city: 'Konya', districts: ['Selçuklu', 'Meram'] },
    { city: 'Gaziantep', districts: ['Şehitkamil', 'Şahinbey'] },
    { city: 'Kocaeli', districts: ['İzmit', 'Gebze'] },
    { city: 'Mersin', districts: ['Yenişehir', 'Mezitli'] },
    { city: 'Kayseri', districts: ['Melikgazi', 'Kocasinan'] },
    { city: 'Diyarbakır', districts: ['Kayapınar', 'Yenişehir'] },
    { city: 'Eskişehir', districts: ['Odunpazarı', 'Tepebaşı'] },
    { city: 'Samsun', districts: ['Atakum', 'İlkadım'] },
    { city: 'Denizli', districts: ['Pamukkale', 'Merkezefendi'] },
    { city: 'Şanlıurfa', districts: ['Haliliye', 'Karaköprü'] },
    { city: 'Malatya', districts: ['Battalgazi', 'Yeşilyurt'] },
    { city: 'Sakarya', districts: ['Adapazarı', 'Serdivan'] },
    { city: 'Trabzon', districts: ['Ortahisar', 'Akçaabat'] },
    { city: 'Balıkesir', districts: ['Edremit', 'Altıeylül'] }
  ];

  const RAW_PETS = [
    {
      id: 'pamuk', name: 'Pamuk', kind: 'Cat', breed: { tr: 'Tekir Uzun Tüy', en: 'Domestic Longhair' },
      age: 3, sex: 'Female', city: 'İzmir', district: 'Menemen', updated: '23/12/2026', updatedSort: 20261223,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-35-2026-004812',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/pamuk.jpg',
      behaviorNotes: { tr: 'Evde tek kalabilir, sakin huylu ve kum eğitimlidir.', en: 'Can stay alone, calm temperament, and fully litter-trained.' },
      advertiser: { name: 'Menemen Bld. Barınak', adoptedBefore: 25, phone: '+90 232 832 10 25', email: 'barinak@menemen.bel.tr', hours: { tr: 'Pzt–Cmt · 09:00–17:00', en: 'Mon–Sat · 09:00–17:00' } },
      vetSignOff: 'Vet. Hek. Selin Kaya',
      costProfile: { animal: 'Cat', ageGroup: 'Adult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'faruk', name: 'Faruk', kind: 'Bird', breed: { tr: 'Muhabbet Kuşu', en: 'Budgerigar' },
      age: 5, sex: 'Male', city: 'İstanbul', district: 'Kadıköy', updated: '20/12/2026', updatedSort: 20261220,
      adoptionType: 'volunteer', vaccinated: true, microchipped: false, microchipId: 'Bilezik #IST-2021-89',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/faruk.jpg',
      behaviorNotes: { tr: 'Sosyal, sabahları ötüşüyle neşe katar, apartman ortamına uyumludur.', en: 'Social, cheerful morning singer, adapts easily to apartment rooms.' },
      advertiser: { name: 'Kadıköy Gönüllü Pati Ağı', adoptedBefore: 14, phone: '+90 216 345 22 10', email: 'iletisim@kadikoypati.org.tr', hours: { tr: 'Her gün · 10:00–19:00', en: 'Daily · 10:00–19:00' } },
      vetSignOff: 'Vet. Hek. Emre Demir',
      costProfile: { animal: 'Bird', ageGroup: 'Senior', size: 'Tiny', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'max', name: 'Max', kind: 'Dog', breed: { tr: 'Golden Melezi', en: 'Golden Mixed-Breed' },
      age: 2, sex: 'Male', city: 'Ankara', district: 'Çankaya', updated: '23/12/2026', updatedSort: 20261223,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-06-2026-011904',
      apartmentSuitable: false, canStayAlone: false, image: 'assets/images/max.jpg',
      behaviorNotes: { tr: 'Oyuncu ve enerjiktir; bahçeli ev veya günlük park yürüyüşü ister.', en: 'Playful and energetic; thrives with a garden or daily park walks.' },
      advertiser: { name: 'Çankaya Bld. Pati Bakımevi', adoptedBefore: 31, phone: '+90 312 458 89 00', email: 'patibakimevi@cankaya.bel.tr', hours: { tr: 'Pzt–Cmt · 09:00–17:30', en: 'Mon–Sat · 09:00–17:30' } },
      vetSignOff: 'Vet. Hek. Deniz Arslan',
      costProfile: { animal: 'Dog', ageGroup: 'YoungAdult', size: 'Large', foodLevel: 'Standard', living: 'Garden' }
    },
    {
      id: 'duman', name: 'Duman', kind: 'Dog', breed: { tr: 'Çoban Melezi', en: 'Shepherd Mix' },
      age: 4, sex: 'Male', city: 'Bursa', district: 'Nilüfer', updated: '23/12/2026', updatedSort: 20261223,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-16-2025-008341',
      apartmentSuitable: false, canStayAlone: true, image: 'assets/images/duman.jpg',
      behaviorNotes: { tr: 'Koruyucu, sadık ve tasmayla yürüyüşte dengelidir.', en: 'Protective, loyal, and calm on a leash.' },
      advertiser: { name: 'Menemen Bld. Barınak', adoptedBefore: 25, phone: '+90 224 413 27 00', email: 'veteriner@nilufer.bel.tr', hours: { tr: 'Pzt–Cum · 08:30–17:00', en: 'Mon–Fri · 08:30–17:00' } },
      vetSignOff: 'Vet. Hek. Murat Özkan',
      costProfile: { animal: 'Dog', ageGroup: 'Adult', size: 'Large', foodLevel: 'Standard', living: 'Garden' }
    },
    {
      id: 'inci', name: 'İnci', kind: 'Cat', breed: { tr: 'Krem Tekir Melezi', en: 'Cream Tabby Mix' },
      age: 1, sex: 'Female', city: 'Antalya', district: 'Konyaaltı', updated: '22/12/2026', updatedSort: 20261222,
      adoptionType: 'volunteer', vaccinated: true, microchipped: true, microchipId: 'TR-07-2026-002975',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/inci.jpg',
      behaviorNotes: { tr: 'Meraklı, sevecen ve apartman yaşamına kolayca alışır.', en: 'Curious, gentle, and settles easily into apartments.' },
      advertiser: { name: 'Menemen Bld. Barınak', adoptedBefore: 38, phone: '+90 242 229 44 18', email: 'bilgi@antalyasokakcanlari.org', hours: { tr: 'Sal–Paz · 10:00–18:00', en: 'Tue–Sun · 10:00–18:00' } },
      vetSignOff: 'Vet. Hek. Zeynep Aksoy',
      costProfile: { animal: 'Cat', ageGroup: 'YoungAdult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'zeytin', name: 'Zeytin', kind: 'Dog', breed: { tr: 'Terrier Melezi', en: 'Terrier Mix' },
      age: 2, sex: 'Female', city: 'Eskişehir', district: 'Odunpazarı', updated: '21/12/2026', updatedSort: 20261221,
      adoptionType: 'volunteer', vaccinated: true, microchipped: true, microchipId: 'TR-26-2026-001453',
      apartmentSuitable: true, canStayAlone: false, image: 'assets/images/zeytin.jpg',
      behaviorNotes: { tr: 'Neşeli, küçük-orta boy, yakın ilgiyi ve kısa akşam yürüyüşlerini sever.', en: 'Cheerful, apartment-sized, loves companionship and short strolls.' },
      advertiser: { name: 'Eskişehir Pati Dostları', adoptedBefore: 19, phone: '+90 222 230 14 75', email: 'destek@eskisehirpati.org.tr', hours: { tr: 'Pzt–Cmt · 10:00–18:00', en: 'Mon–Sat · 10:00–18:00' } },
      vetSignOff: 'Vet. Hek. Kaan Yıldırım',
      costProfile: { animal: 'Dog', ageGroup: 'YoungAdult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'tarcin', name: 'Tarçın', kind: 'Cat', breed: { tr: 'Sarman Tekir', en: 'Ginger Tabby' },
      age: 2, sex: 'Male', city: 'Adana', district: 'Çukurova', updated: '19/12/2026', updatedSort: 20261219,
      adoptionType: 'volunteer', vaccinated: true, microchipped: false, microchipId: 'Pending / Bekliyor',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/inci.jpg',
      behaviorNotes: { tr: 'Uysal, çocuklu evlere uyumlu; çip randevusu planlandı.', en: 'Easygoing and kid-friendly; microchip appointment scheduled.' },
      advertiser: { name: 'Çukurova Can Dostları', adoptedBefore: 16, phone: '+90 322 234 11 08', email: 'iletisim@cukurovacan.org', hours: { tr: 'Her gün · 10:00–17:00', en: 'Daily · 10:00–17:00' } },
      vetSignOff: 'Vet. Hek. Ece Yılmaz',
      costProfile: { animal: 'Cat', ageGroup: 'YoungAdult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'kopuk', name: 'Köpük', kind: 'Cat', breed: { tr: 'Van Kedisi Melezi', en: 'Van Cat Mix' },
      age: 1, sex: 'Female', city: 'Konya', district: 'Selçuklu', updated: '18/12/2026', updatedSort: 20261218,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-42-2026-006120',
      apartmentSuitable: true, canStayAlone: false, image: 'assets/images/pamuk.jpg',
      behaviorNotes: { tr: 'Oyuncu genç kedi, evde ilgi görmeyi çok sever.', en: 'Playful young cat who thrives on gentle daily interaction.' },
      advertiser: { name: 'Selçuklu Bld. Barınak', adoptedBefore: 29, phone: '+90 332 248 65 00', email: 'barinak@selcuklu.bel.tr', hours: { tr: 'Pzt–Cmt · 09:00–16:30', en: 'Mon–Sat · 09:00–16:30' } },
      vetSignOff: 'Vet. Hek. Yusuf Aydın',
      costProfile: { animal: 'Cat', ageGroup: 'YoungAdult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'boncuk', name: 'Boncuk', kind: 'Cat', breed: { tr: 'Tekir', en: 'Domestic Tabby' },
      age: 4, sex: 'Female', city: 'Gaziantep', district: 'Şehitkamil', updated: '17/12/2026', updatedSort: 20261217,
      adoptionType: 'municipal', vaccinated: false, microchipped: true, microchipId: 'TR-27-2026-003409',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/inci.jpg',
      behaviorNotes: { tr: 'Sakin, güneşli balkonları sever. İlk rapel aşısı takvimde.', en: 'Calm sun-lover. Booster vaccination scheduled.' },
      advertiser: { name: 'Gaziantep Doğal Yaşam Merkezi', adoptedBefore: 47, phone: '+90 342 360 12 40', email: 'hayvan@gaziantep.bel.tr', hours: { tr: 'Pzt–Cmt · 09:00–17:00', en: 'Mon–Sat · 09:00–17:00' } },
      vetSignOff: 'Vet. Hek. Mert Çelik',
      costProfile: { animal: 'Cat', ageGroup: 'Adult', size: 'Small', foodLevel: 'Economy', living: 'Apartment' }
    },
    {
      id: 'pasa', name: 'Paşa', kind: 'Dog', breed: { tr: 'Anadolu Çoban Melezi', en: 'Anatolian Shepherd Mix' },
      age: 5, sex: 'Male', city: 'Kocaeli', district: 'İzmit', updated: '17/12/2026', updatedSort: 20261217,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-41-2025-009188',
      apartmentSuitable: false, canStayAlone: true, image: 'assets/images/duman.jpg',
      behaviorNotes: { tr: 'Ağırbaşlı, bahçeli müstakil ev için ideal dost.', en: 'Steady, calm guardian best suited for a fenced yard.' },
      advertiser: { name: 'Kocaeli Pati Rehabilitasyon', adoptedBefore: 33, phone: '+90 262 318 10 10', email: 'pati@kocaeli.bel.tr', hours: { tr: 'Pzt–Cum · 08:30–17:00', en: 'Mon–Fri · 08:30–17:00' } },
      vetSignOff: 'Vet. Hek. Onur Şahin',
      costProfile: { animal: 'Dog', ageGroup: 'Adult', size: 'Large', foodLevel: 'Standard', living: 'Garden' }
    },
    {
      id: 'mavis', name: 'Maviş', kind: 'Bird', breed: { tr: 'Muhabbet Kuşu', en: 'Budgerigar' },
      age: 2, sex: 'Female', city: 'Mersin', district: 'Yenişehir', updated: '16/12/2026', updatedSort: 20261216,
      adoptionType: 'volunteer', vaccinated: false, microchipped: false, microchipId: 'Bilezik #MRS-2024-12',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/faruk.jpg',
      behaviorNotes: { tr: 'Ele alışkın, sakin ortamları ve taze yeşillikleri sever.', en: 'Hand-tamed, enjoys quiet rooms and leafy greens.' },
      advertiser: { name: 'Mersin Gönüllü Kanatlar', adoptedBefore: 9, phone: '+90 324 328 77 12', email: 'mersinkanat@example.org', hours: { tr: 'Sal–Paz · 11:00–18:00', en: 'Tue–Sun · 11:00–18:00' } },
      vetSignOff: 'Vet. Hek. Burak Koç',
      costProfile: { animal: 'Bird', ageGroup: 'YoungAdult', size: 'Tiny', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'maya', name: 'Maya', kind: 'Dog', breed: { tr: 'Av Köpeği Melezi', en: 'Hound Mix' },
      age: 3, sex: 'Female', city: 'Kayseri', district: 'Melikgazi', updated: '15/12/2026', updatedSort: 20261215,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-38-2026-005521',
      apartmentSuitable: false, canStayAlone: false, image: 'assets/images/max.jpg',
      behaviorNotes: { tr: 'İnsanlara çok düşkün, günlük yürüyüş rutini gerektirir.', en: 'Very people-oriented; needs a consistent daily walking routine.' },
      advertiser: { name: 'Melikgazi Pati Bakımevi', adoptedBefore: 22, phone: '+90 352 252 16 16', email: 'veteriner@melikgazi.bel.tr', hours: { tr: 'Pzt–Cmt · 09:00–17:00', en: 'Mon–Sat · 09:00–17:00' } },
      vetSignOff: 'Vet. Hek. İrem Karaca',
      costProfile: { animal: 'Dog', ageGroup: 'Adult', size: 'Medium', foodLevel: 'Standard', living: 'Garden' }
    },
    {
      id: 'loki', name: 'Loki', kind: 'Cat', breed: { tr: 'Kısa Tüy Beyaz', en: 'Domestic Shorthair' },
      age: 2, sex: 'Male', city: 'Diyarbakır', district: 'Kayapınar', updated: '14/12/2026', updatedSort: 20261214,
      adoptionType: 'volunteer', vaccinated: true, microchipped: false, microchipId: 'Pending / Bekliyor',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/pamuk.jpg',
      behaviorNotes: { tr: 'Sessiz, pencere kenarında dinlenmeyi sever, apartmana uygun.', en: 'Quiet window-watcher, well suited to indoor apartments.' },
      advertiser: { name: 'Diyarbakır Pati Dayanışma', adoptedBefore: 12, phone: '+90 412 251 33 44', email: 'pati@diyarbakircan.org', hours: { tr: 'Her gün · 10:00–18:00', en: 'Daily · 10:00–18:00' } },
      vetSignOff: 'Vet. Hek. Baran Aktaş',
      costProfile: { animal: 'Cat', ageGroup: 'YoungAdult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'badem', name: 'Badem', kind: 'Dog', breed: { tr: 'Küçük Terrier Melezi', en: 'Small Terrier Mix' },
      age: 6, sex: 'Female', city: 'Samsun', district: 'Atakum', updated: '13/12/2026', updatedSort: 20261213,
      adoptionType: 'volunteer', vaccinated: true, microchipped: true, microchipId: 'TR-55-2025-002310',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/zeytin.jpg',
      behaviorNotes: { tr: 'Olgun ve sakin karakterli; emekli veya sessiz hanelere çok uyumlu.', en: 'Calm mature dog ideal for quiet households.' },
      advertiser: { name: 'Atakum Sahil Patileri', adoptedBefore: 18, phone: '+90 362 437 90 12', email: 'atakumpati@example.org', hours: { tr: 'Pzt–Cmt · 10:00–17:30', en: 'Mon–Sat · 10:00–17:30' } },
      vetSignOff: 'Vet. Hek. Ceren Doğan',
      costProfile: { animal: 'Dog', ageGroup: 'Adult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'pati', name: 'Pati', kind: 'Cat', breed: { tr: 'Krem Tekir', en: 'Cream Tabby' },
      age: 1, sex: 'Male', city: 'Denizli', district: 'Pamukkale', updated: '12/12/2026', updatedSort: 20261212,
      adoptionType: 'municipal', vaccinated: false, microchipped: false, microchipId: 'Pending / Bekliyor',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/inci.jpg',
      behaviorNotes: { tr: 'Enerjik genç kedi; ilk karma aşı ve çip randevusu planlandı.', en: 'Energetic young cat; first booster and microchip pending.' },
      advertiser: { name: 'Pamukkale Bld. Bakımevi', adoptedBefore: 24, phone: '+90 258 213 44 00', email: 'bakimevi@pamukkale.bel.tr', hours: { tr: 'Pzt–Cmt · 09:00–17:00', en: 'Mon–Sat · 09:00–17:00' } },
      vetSignOff: 'Vet. Hek. Hakan Er',
      costProfile: { animal: 'Cat', ageGroup: 'YoungAdult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'limon', name: 'Limon', kind: 'Bird', breed: { tr: 'Muhabbet Kuşu', en: 'Budgerigar' },
      age: 3, sex: 'Male', city: 'Şanlıurfa', district: 'Haliliye', updated: '11/12/2026', updatedSort: 20261211,
      adoptionType: 'volunteer', vaccinated: true, microchipped: false, microchipId: 'Bilezik #URF-2023-41',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/faruk.jpg',
      behaviorNotes: { tr: 'Neşeli ve konuşmaya yatkın; kafes düzeniyle birlikte verilir.', en: 'Cheerful and vocal; accustomed to bright indoor spaces.' },
      advertiser: { name: 'Haliliye Gönüllü Ekip', adoptedBefore: 8, phone: '+90 414 313 08 90', email: 'haliliyepati@example.org', hours: { tr: 'Her gün · 10:00–17:00', en: 'Daily · 10:00–17:00' } },
      vetSignOff: 'Vet. Hek. Fırat Güneş',
      costProfile: { animal: 'Bird', ageGroup: 'Adult', size: 'Tiny', foodLevel: 'Economy', living: 'Apartment' }
    },
    {
      id: 'ruzgar', name: 'Rüzgar', kind: 'Dog', breed: { tr: 'Sarı Melez', en: 'Yellow Mixed-Breed' },
      age: 2, sex: 'Male', city: 'Malatya', district: 'Yeşilyurt', updated: '10/12/2026', updatedSort: 20261210,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-44-2026-004129',
      apartmentSuitable: false, canStayAlone: true, image: 'assets/images/max.jpg',
      behaviorNotes: { tr: 'Koşmayı sever, diğer köpeklerle sosyal ve arkadaş canlısı.', en: 'Loves running and gets along well with other dogs.' },
      advertiser: { name: 'Yeşilyurt Bld. Veteriner Birimi', adoptedBefore: 17, phone: '+90 422 377 11 00', email: 'veteriner@yesilyurt.bel.tr', hours: { tr: 'Pzt–Cum · 08:30–17:00', en: 'Mon–Fri · 08:30–17:00' } },
      vetSignOff: 'Vet. Hek. Tolga Demir',
      costProfile: { animal: 'Dog', ageGroup: 'YoungAdult', size: 'Medium', foodLevel: 'Standard', living: 'Garden' }
    },
    {
      id: 'findik', name: 'Fındık', kind: 'Dog', breed: { tr: 'Orta Boy Melez', en: 'Medium Mixed-Breed' },
      age: 1, sex: 'Female', city: 'Sakarya', district: 'Serdivan', updated: '09/12/2026', updatedSort: 20261209,
      adoptionType: 'volunteer', vaccinated: false, microchipped: true, microchipId: 'TR-54-2026-001872',
      apartmentSuitable: true, canStayAlone: false, image: 'assets/images/zeytin.jpg',
      behaviorNotes: { tr: 'Genç ve öğrenmeye açık; temel itaat eğitimi sürüyor.', en: 'Young and eager to learn; basic leash training in progress.' },
      advertiser: { name: 'Serdivan Gönüllü Barınak', adoptedBefore: 15, phone: '+90 264 211 55 00', email: 'serdivanpati@example.org', hours: { tr: 'Pzt–Cmt · 10:00–18:00', en: 'Mon–Sat · 10:00–18:00' } },
      vetSignOff: 'Vet. Hek. Sema Kurt',
      costProfile: { animal: 'Dog', ageGroup: 'YoungAdult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    },
    {
      id: 'karabas', name: 'Karabaş', kind: 'Dog', breed: { tr: 'Karadeniz Melezi', en: 'Black Sea Mix' },
      age: 4, sex: 'Male', city: 'Trabzon', district: 'Ortahisar', updated: '08/12/2026', updatedSort: 20261208,
      adoptionType: 'municipal', vaccinated: true, microchipped: true, microchipId: 'TR-61-2025-007764',
      apartmentSuitable: false, canStayAlone: true, image: 'assets/images/duman.jpg',
      behaviorNotes: { tr: 'Soğuğa dayanıklı, sakin ve geniş bahçeli evlere uygun.', en: 'Weather-hardy, calm, and ideal for homes with outdoor space.' },
      advertiser: { name: 'Ortahisar Bld. Barınak', adoptedBefore: 21, phone: '+90 462 230 22 00', email: 'pati@ortahisar.bel.tr', hours: { tr: 'Pzt–Cum · 08:30–16:30', en: 'Mon–Fri · 08:30–16:30' } },
      vetSignOff: 'Vet. Hek. Ali Uzun',
      costProfile: { animal: 'Dog', ageGroup: 'Adult', size: 'Large', foodLevel: 'Standard', living: 'Garden' }
    },
    {
      id: 'cakil', name: 'Çakıl', kind: 'Dog', breed: { tr: 'Terrier Melezi', en: 'Terrier Mix' },
      age: 3, sex: 'Male', city: 'Balıkesir', district: 'Edremit', updated: '07/12/2026', updatedSort: 20261207,
      adoptionType: 'volunteer', vaccinated: true, microchipped: true, microchipId: 'TR-10-2026-003018',
      apartmentSuitable: true, canStayAlone: true, image: 'assets/images/zeytin.jpg',
      behaviorNotes: { tr: 'Apartman hayatına uyumlu, sakin ve tasma eğitimi tam.', en: 'Apartment-ready, calm, and fully leash-trained.' },
      advertiser: { name: 'Edremit Körfez Patileri', adoptedBefore: 13, phone: '+90 266 373 41 20', email: 'edremitpati@example.org', hours: { tr: 'Sal–Paz · 10:00–17:30', en: 'Tue–Sun · 10:00–17:30' } },
      vetSignOff: 'Vet. Hek. Zeynep Yalçın',
      costProfile: { animal: 'Dog', ageGroup: 'Adult', size: 'Small', foodLevel: 'Standard', living: 'Apartment' }
    }
  ];

  function hydratePet(raw) {
    const location = `${raw.district}/${raw.city}`;
    const kindTr = raw.kind === 'Cat' ? 'kedi' : raw.kind === 'Dog' ? 'köpek' : 'kuş';
    const kindEn = raw.kind.toLowerCase();
    const carePartsTr = [];
    const carePartsEn = [];
    if (raw.vaccinated) { carePartsTr.push('Aşılı'); carePartsEn.push('Vaccinated'); }
    else { carePartsTr.push('Aşı takvimde'); carePartsEn.push('Vaccines pending'); }
    if (raw.microchipped) { carePartsTr.push('Çipli'); carePartsEn.push('Microchipped'); }
    else { carePartsTr.push('Çip bilgisi ilanda'); carePartsEn.push('Chip pending'); }

    const vaccineRecords = raw.kind === 'Bird'
      ? [
          { name: { tr: 'Kuş Sağlık Kontrolü', en: 'Avian Wellness Check' }, date: '10/11/2026', status: raw.vaccinated ? 'Completed' : 'Pending', nextDue: { tr: '10/05/2027', en: '10/05/2027' } },
          { name: { tr: 'Parazit Kontrolü', en: 'Parasite & Mite Check' }, date: '10/11/2026', status: 'Completed', nextDue: { tr: '10/02/2027', en: '10/02/2027' } }
        ]
      : [
          { name: { tr: 'Kuduz Aşısı', en: 'Rabies Vaccine' }, date: '14/09/2026', status: raw.vaccinated ? 'Completed' : 'Pending', nextDue: { tr: '14/09/2027', en: '14/09/2027' } },
          { name: { tr: raw.kind === 'Cat' ? 'Karma Aşı (FVRCP)' : 'Karma Aşı (DHPPi-L)', en: raw.kind === 'Cat' ? 'FVRCP Combination' : 'DHPPi-L Combination' }, date: '02/08/2026', status: raw.vaccinated ? 'Completed' : 'Pending', nextDue: { tr: '02/08/2027', en: '02/08/2027' } },
          { name: { tr: 'İç ve Dış Parazit', en: 'Internal & External Parasite' }, date: '05/12/2026', status: 'Completed', nextDue: { tr: '05/03/2027', en: '05/03/2027' } },
          { name: { tr: 'Mikroçip Kaydı (PetVet)', en: 'Microchip Registration (PetVet)' }, date: raw.microchipped ? '14/09/2026' : '—', status: raw.microchipped ? 'Registered' : 'Pending', nextDue: { tr: 'Ömür boyu', en: 'Lifetime' } }
        ];

    return {
      ...raw,
      location,
      status: raw.status || 'Active',
      ageLabel: { tr: `${raw.age} yaş`, en: raw.age === 1 ? '1 year' : `${raw.age} years` },
      careNotes: { tr: carePartsTr.join(' · '), en: carePartsEn.join(' · ') },
      alt: {
        tr: `${raw.name}, ${location} konumunda yuva bekleyen ${raw.age} yaşında ${kindTr}`,
        en: `${raw.name}, a ${raw.age}-year-old ${kindEn} seeking adoption in ${location}`
      },
      gallery: [
        {
          src: raw.image,
          alt: { tr: `${raw.name} — ${location} portre fotoğrafı`, en: `${raw.name} portrait photo in ${location}` },
          caption: { tr: `${raw.advertiser.name} bakım alanından güncel fotoğraf.`, en: `Current photo from ${raw.advertiser.name}.` }
        },
        {
          src: raw.image,
          alt: { tr: `${raw.name} — yakın plan fotoğraf`, en: `${raw.name} close-up view` },
          caption: raw.behaviorNotes
        }
      ],
      vaccineRecords
    };
  }

  const BASE_PETS = RAW_PETS.map(hydratePet);

  const KEYS = {
    FAVS: 'yuvadas_favourites_v2',
    LOC: 'yuvadas_location_v3',
    LANG: 'yuvadas_lang_v2',
    THEME: 'yuvadas_theme_v1',
    SESSION: 'yuvadas_session_v1',
    APPS: 'yuvadas_applications_v1',
    CUSTOM_PETS: 'yuvadas_custom_pets_v1',
    STATUS_MAP: 'yuvadas_status_map_v1',
    APPLICANTS: 'yuvadas_shelter_applicants_v1'
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch { /* ignore */ }
  }

  const DEFAULT_APPLICANTS = {
    pamuk: [
      { name: 'Arda Gülmez', note: 'Apartman · Arkadaşla yaşıyor', date: '23/12/2026' },
      { name: 'Selin Demir', note: 'Apartman · Aileyle yaşıyor', date: '22/12/2026' },
      { name: 'Emre Kaya', note: 'Müstakil · Tek yaşıyor', date: '21/12/2026' },
      { name: 'Zeynep Aydın', note: 'Apartman · Evden çalışıyor', date: '20/12/2026' }
    ],
    duman: [
      { name: 'Kerem Şahin', note: 'Bahçeli Ev · Aile', date: '23/12/2026' },
      { name: 'Deniz Öz', note: 'Bahçeli Ev · Tek', date: '21/12/2026' },
      { name: 'Ece Yurt', note: 'Çiftlik Evi · Aile', date: '19/12/2026' },
      { name: 'Mert Kara', note: 'Bahçeli Ev · Partner', date: '18/12/2026' }
    ],
    inci: [
      { name: 'Elif Akın', note: 'Apartman · Tek yaşıyor', date: '22/12/2026' },
      { name: 'Bora Tunç', note: 'Apartman · Evden çalışıyor', date: '21/12/2026' },
      { name: 'Ayşe Bal', note: 'Apartman · Aile', date: '20/12/2026' },
      { name: 'Caner Koç', note: 'Apartman · Arkadaş', date: '19/12/2026' }
    ]
  };

  const DEFAULT_SESSION = {
    loggedIn: true,
    role: 'adopter',
    user: {
      name: 'Arda Gülmez',
      email: 'arda.gulmez@example.com',
      dob: '18/05/2000',
      phone: '544 578 44 56',
      verified: true
    }
  };

  const DEMO_USERS = {
    adopter: {
      name: 'Arda Gülmez',
      email: 'arda.gulmez@example.com',
      dob: '18/05/2000',
      phone: '544 578 44 56',
      verified: true
    },
    shelter: {
      name: 'Menemen Bld. Barınak',
      email: 'barinak@menemen.bel.tr',
      dob: '01/01/1996',
      phone: '531 567 55 55',
      verified: true
    }
  };

  function getAllPets() {
    const custom = readJson(KEYS.CUSTOM_PETS, []);
    const statusMap = readJson(KEYS.STATUS_MAP, {});
    const merged = [...BASE_PETS, ...custom];
    return merged.map((p) => ({
      ...p,
      status: statusMap[p.id] || p.status || 'Active'
    }));
  }

  window.YUVADAS_DATA = {
    cities: TURKEY_CITIES,
    pets: BASE_PETS,
    demoUsers: DEMO_USERS,
    getAllPets,
    getPetById(id) {
      const all = getAllPets();
      return all.find((p) => p.id === id) || all[0];
    }
  };

  window.YUVADAS_STORE = {
    getLanguage() {
      const params = new URLSearchParams(window.location.search);
      const qp = params.get('lang');
      if (qp === 'en' || qp === 'tr') return qp;
      try {
        const v = localStorage.getItem(KEYS.LANG);
        return v === 'en' ? 'en' : 'tr'; // Default Turkish
      } catch {
        return 'tr';
      }
    },
    setLanguage(lang) {
      const valid = lang === 'en' ? 'en' : 'tr';
      try { localStorage.setItem(KEYS.LANG, valid); } catch { /* ignore */ }
      return valid;
    },
    getTheme() {
      const params = new URLSearchParams(window.location.search);
      const qp = params.get('theme');
      if (qp === 'dark' || qp === 'light') return qp;
      try {
        const v = localStorage.getItem(KEYS.THEME);
        if (v === 'dark' || v === 'light') return v;
      } catch { /* ignore */ }
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
      return 'light';
    },
    setTheme(theme) {
      const valid = theme === 'dark' ? 'dark' : 'light';
      try { localStorage.setItem(KEYS.THEME, valid); } catch { /* ignore */ }
      return valid;
    },
    getFavourites() {
      const raw = localStorage.getItem(KEYS.FAVS);
      if (raw === null) {
        const seed = ['pamuk', 'inci', 'zeytin'];
        writeJson(KEYS.FAVS, seed);
        return seed;
      }
      const parsed = readJson(KEYS.FAVS, []);
      return Array.isArray(parsed) ? parsed : [];
    },
    isFavourite(id) {
      return this.getFavourites().includes(id);
    },
    toggleFavourite(id) {
      const favs = new Set(this.getFavourites());
      let added = false;
      if (favs.has(id)) favs.delete(id);
      else { favs.add(id); added = true; }
      writeJson(KEYS.FAVS, Array.from(favs));
      return { added, count: favs.size };
    },
    getLocation() {
      return readJson(KEYS.LOC, { city: 'all', district: 'all' });
    },
    setLocation(city, district) {
      const next = { city: city || 'all', district: district || 'all' };
      writeJson(KEYS.LOC, next);
      return next;
    },
    getSession() {
      return readJson(KEYS.SESSION, DEFAULT_SESSION);
    },
    login(role) {
      const validRole = role === 'shelter' ? 'shelter' : 'adopter';
      const next = { loggedIn: true, role: validRole, user: DEMO_USERS[validRole] };
      writeJson(KEYS.SESSION, next);
      return next;
    },
    logout() {
      const next = { loggedIn: false, role: null, user: null };
      writeJson(KEYS.SESSION, next);
      return next;
    },
    getApplications() {
      const raw = localStorage.getItem(KEYS.APPS);
      if (raw === null) {
        const seed = [{ petId: 'pamuk', applicantName: 'Arda Gülmez', phone: '544 578 44 56', status: 'waiting', date: '23/12/2026' }];
        writeJson(KEYS.APPS, seed);
        return seed;
      }
      return readJson(KEYS.APPS, []);
    },
    addApplication(app) {
      const list = this.getApplications();
      list.unshift(app);
      writeJson(KEYS.APPS, list);

      const map = readJson(KEYS.APPLICANTS, {});
      if (!Array.isArray(map[app.petId])) map[app.petId] = [];
      map[app.petId].unshift({ name: app.applicantName, note: app.houseType || 'Başvuru / Application', date: app.date });
      writeJson(KEYS.APPLICANTS, map);
    },
    addCustomPet(form) {
      const id = `custom-${Date.now()}`;
      const newPet = hydratePet({
        id,
        name: form.name,
        kind: form.kind,
        breed: { tr: form.breed || 'Karma / Melez', en: form.breed || 'Mixed Breed' },
        age: Number(form.age) || 1,
        sex: form.sex || 'Female',
        city: form.city || 'İzmir',
        district: form.district || 'Menemen',
        updated: '25/12/2026',
        updatedSort: 20261225,
        adoptionType: form.adoptionType || 'municipal',
        vaccinated: Boolean(form.vaccinated),
        microchipped: Boolean(form.microchipped),
        microchipId: form.microchipped ? `TR-2026-${String(Date.now()).slice(-6)}` : 'Pending / Bekliyor',
        apartmentSuitable: Boolean(form.apartmentSuitable),
        canStayAlone: Boolean(form.canStayAlone),
        image: form.image || 'assets/images/pamuk.jpg',
        behaviorNotes: {
          tr: form.notes || 'Doğrulanmış barınak/gönüllü tarafından eklendi.',
          en: form.notes || 'Added by verified shelter / volunteer.'
        },
        advertiser: {
          name: DEMO_USERS.shelter.name,
          adoptedBefore: 25,
          phone: '+90 531 567 55 55',
          email: 'barinak@menemen.bel.tr',
          hours: { tr: 'Pzt–Cmt · 09:00–17:00', en: 'Mon–Sat · 09:00–17:00' }
        },
        vetSignOff: 'Vet. Hek. Selin Kaya',
        costProfile: { animal: form.kind, ageGroup: 'YoungAdult', size: form.kind === 'Bird' ? 'Tiny' : 'Small', foodLevel: 'Standard', living: form.apartmentSuitable ? 'Apartment' : 'Garden' }
      });
      const existing = readJson(KEYS.CUSTOM_PETS, []);
      existing.unshift(newPet);
      writeJson(KEYS.CUSTOM_PETS, existing);
      return newPet;
    },
    setPetStatus(id, status) {
      const map = readJson(KEYS.STATUS_MAP, {});
      map[id] = status === 'Adopted' ? 'Adopted' : 'Active';
      writeJson(KEYS.STATUS_MAP, map);
      return map[id];
    },
    getShelterApplicants(petId) {
      const customMap = readJson(KEYS.APPLICANTS, {});
      const extras = Array.isArray(customMap[petId]) ? customMap[petId] : [];
      const base = DEFAULT_APPLICANTS[petId] || [
        { name: 'Arda Gülmez', note: 'Apartman · Evden çalışıyor', date: '24/12/2026' },
        { name: 'Nisa Yılmaz', note: 'Apartman · Aile', date: '22/12/2026' }
      ];
      return [...extras, ...base];
    }
  };
})();
