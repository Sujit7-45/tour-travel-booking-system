// Destination slug -> display name
var DESTINATION_NAMES = {
  'rajasthan': 'Rajasthan',
  'kerala': 'Kerala',
  'sikkim-darjeeling': 'Sikkim & Darjeeling',
  'andaman-nicobar': 'Andaman & Nicobar',
  'north-east': 'North East',
  'goa': 'Goa',
  'himachal-pradesh': 'Himachal Pradesh',
  'leh-ladakh': 'Leh Ladakh',
  'jammu-kashmir': 'Jammu & Kashmir',
  'gujarat': 'Gujarat',
  'uttar-pradesh': 'Uttar Pradesh',
  'nainital-mussoorie-corbett': 'Nainital Mussoorie Corbett',
  'tamil-nadu': 'Tamil Nadu',
  'maharashtra': 'Maharashtra'
};

var TOURS_DATA = [
  {
    slug: 'shimla-manali',
    name: 'Shimla Manali',
    destination: 'himachal-pradesh',
    days: 6,
    price: 39000,
    image: 'images/ShimlaManali.jpg',
    badge: 'Best Seller',
    description: 'Experience the magic of the Himalayas with this classic combo of Shimla and Manali. Snow-capped peaks, lush valleys, and colonial charm await.',
    itinerary: [
      { day: 1, title: 'Arrival in Shimla', desc: 'Transfer to Shimla. Check-in at hotel. Evening at leisure at Mall Road.' },
      { day: 2, title: 'Shimla Sightseeing', desc: 'Visit Jakhoo Temple, Christ Church, Ridge, and Mall Road.' },
      { day: 3, title: 'Shimla to Manali', desc: 'Drive to Manali via Kullu Valley. En route visit Kullu and Naggar.' },
      { day: 4, title: 'Manali Local', desc: 'Visit Hadimba Temple, Vashisht Village, Tibetan Monastery, and Mall Road.' },
      { day: 5, title: 'Solang Valley', desc: 'Excursion to Solang Valley. Optional activities: cable car, zorbing, paragliding.' },
      { day: 6, title: 'Departure', desc: 'Check-out and transfer to drop point. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals (Breakfast, Lunch, Dinner)', 'Transport', 'Tour Manager', 'Sightseeing as per itinerary', 'Hotel taxes']
  },
  {
    slug: 'highlights-of-kerala',
    name: 'Highlights of Kerala',
    destination: 'kerala',
    days: 6,
    price: 39000,
    image: 'images/HighlightsOfKerala.jpg',
    badge: 'Popular',
    description: 'Backwaters, hills, and beaches — the best of God\'s Own Country in one tour. Houseboat stay, tea gardens, and coastal charm.',
    itinerary: [
      { day: 1, title: 'Cochin Arrival', desc: 'Arrive Cochin. Visit Fort Kochi, Chinese fishing nets, St Francis Church.' },
      { day: 2, title: 'Cochin to Munnar', desc: 'Drive to Munnar. En route visit Cheeyappara & Valara waterfalls. Tea plantation visit.' },
      { day: 3, title: 'Munnar Sightseeing', desc: 'Eravikulam National Park, Mattupetty Dam, Echo Point, Tea Museum.' },
      { day: 4, title: 'Munnar to Thekkady', desc: 'Drive to Thekkady. Boat ride on Periyar Lake. Spice plantation visit.' },
      { day: 5, title: 'Thekkady to Alleppey', desc: 'Drive to Alleppey. Houseboat check-in. Overnight on houseboat.' },
      { day: 6, title: 'Alleppey & Departure', desc: 'Disembark houseboat. Transfer to Cochin for departure.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Houseboat stay', 'Transport', 'Tour Manager', 'Sightseeing', 'Boat ride at Periyar']
  },
  {
    slug: 'highlights-of-rajasthan',
    name: 'Highlights of Rajasthan',
    destination: 'rajasthan',
    days: 6,
    price: 39000,
    image: 'images/HighlightsOFRajsthan.jpg',
    badge: 'Heritage',
    description: 'Royal forts, palaces, and desert vibes. Jaipur, Udaipur, and Pushkar in one unforgettable Rajasthan tour.',
    itinerary: [
      { day: 1, title: 'Jaipur Arrival', desc: 'Arrive Jaipur. Visit Birla Temple. Evening at leisure.' },
      { day: 2, title: 'Jaipur Sightseeing', desc: 'Amber Fort, City Palace, Jantar Mantar, Hawa Mahal.' },
      { day: 3, title: 'Jaipur to Pushkar', desc: 'Drive to Pushkar. Visit Brahma Temple, Pushkar Lake. Camel safari (optional).' },
      { day: 4, title: 'Pushkar to Udaipur', desc: 'Drive to Udaipur. En route visit Ranakpur Jain Temple.' },
      { day: 5, title: 'Udaipur Sightseeing', desc: 'City Palace, Lake Pichola boat ride, Saheliyon ki Bari, Jagdish Temple.' },
      { day: 6, title: 'Departure', desc: 'Check-out. Transfer to Udaipur airport/railway. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing', 'Boat ride on Lake Pichola']
  },
  {
    slug: 'jaipur-udaipur',
    name: 'Jaipur Udaipur',
    destination: 'rajasthan',
    days: 5,
    price: 29000,
    image: 'images/Jaipur-Udaypur.jpg',
    badge: '',
    description: 'Two iconic cities — the Pink City and the City of Lakes. Palaces, forts, and lakes in 5 days.',
    itinerary: [
      { day: 1, title: 'Jaipur Arrival', desc: 'Arrive Jaipur. Check-in. Visit Birla Temple.' },
      { day: 2, title: 'Jaipur', desc: 'Amber Fort, City Palace, Jantar Mantar, Hawa Mahal.' },
      { day: 3, title: 'Jaipur to Udaipur', desc: 'Drive to Udaipur. En route Ranakpur. Check-in Udaipur.' },
      { day: 4, title: 'Udaipur', desc: 'City Palace, Lake Pichola boat ride, Saheliyon ki Bari.' },
      { day: 5, title: 'Departure', desc: 'Check-out. Transfer to airport/railway.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'rajasthan-mewad',
    name: 'Rajasthan Mewad',
    destination: 'rajasthan',
    days: 8,
    price: 49000,
    image: 'images/Rajasthan Mewad.jpg',
    badge: '',
    description: 'Deep dive into Mewar region: Udaipur, Chittorgarh, Kumbhalgarh, and Ranakpur. Forts and lakes.',
    itinerary: [
      { day: 1, title: 'Udaipur Arrival', desc: 'Arrive Udaipur. Check-in. Rest.' },
      { day: 2, title: 'Udaipur', desc: 'City Palace, Lake Pichola, Saheliyon ki Bari.' },
      { day: 3, title: 'Udaipur to Chittorgarh', desc: 'Drive to Chittorgarh. Visit Chittorgarh Fort.' },
      { day: 4, title: 'Chittorgarh to Kumbhalgarh', desc: 'Drive to Kumbhalgarh. Visit Kumbhalgarh Fort and wildlife sanctuary.' },
      { day: 5, title: 'Kumbhalgarh to Ranakpur', desc: 'Visit Ranakpur Jain Temple. Drive to Ranakpur area.' },
      { day: 6, title: 'Ranakpur to Udaipur', desc: 'Return to Udaipur. Evening at leisure.' },
      { day: 7, title: 'Udaipur', desc: 'Jagdish Temple, local markets. Optional: Bagore ki Haveli.' },
      { day: 8, title: 'Departure', desc: 'Check-out. Transfer to airport/railway.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'munnar-cochin',
    name: 'Munnar Cochin',
    destination: 'kerala',
    days: 4,
    price: 25000,
    image: 'images/Munnar Cochin.jpg',
    badge: '',
    description: 'Short escape to tea country and historic Cochin. Perfect weekend getaway.',
    itinerary: [
      { day: 1, title: 'Cochin Arrival', desc: 'Arrive Cochin. Fort Kochi, Chinese nets, St Francis Church.' },
      { day: 2, title: 'Cochin to Munnar', desc: 'Drive to Munnar. Tea gardens. Check-in.' },
      { day: 3, title: 'Munnar', desc: 'Eravikulam, Mattupetty, Echo Point. Tea Museum.' },
      { day: 4, title: 'Munnar to Cochin & Departure', desc: 'Drive back to Cochin. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'sikkim-darjeeling-gangtok',
    name: 'Sikkim Darjeeling Gangtok',
    destination: 'sikkim-darjeeling',
    days: 7,
    price: 69000,
    image: 'images/Sikkim Darjeeling Gangtok.jpg',
    badge: '',
    description: 'Queen of the Hills and the gateway to the East. Tea gardens, monasteries, and mountain views.',
    itinerary: [
      { day: 1, title: 'Bagdogra/NJP to Darjeeling', desc: 'Transfer to Darjeeling. Check-in. Evening at Mall.' },
      { day: 2, title: 'Darjeeling', desc: 'Early morning Tiger Hill (sunrise), Ghoom Monastery, Batasia Loop, Himalayan Railway.' },
      { day: 3, title: 'Darjeeling to Gangtok', desc: 'Drive to Gangtok. En route visit Rumtek Monastery. Check-in Gangtok.' },
      { day: 4, title: 'Gangtok', desc: 'Tsomgo Lake, Baba Mandir. Full day excursion.' },
      { day: 5, title: 'Gangtok Local', desc: 'Hanuman Tok, Ganesh Tok, Do Drul Chorten, Institute of Tibetology.' },
      { day: 6, title: 'Gangtok', desc: 'Optional: Nathula Pass (permit required). Or local markets.' },
      { day: 7, title: 'Departure', desc: 'Transfer to Bagdogra/NJP. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing', 'Permits for Tsomgo']
  },
  {
    slug: 'best-of-andaman',
    name: 'Best of Andaman',
    destination: 'andaman-nicobar',
    days: 7,
    price: 79000,
    image: 'images/Highlights of Andaman.jpg',
    badge: '',
    description: 'Port Blair, Havelock, and Neil Island. Beaches, cellular jail, and water activities.',
    itinerary: [
      { day: 1, title: 'Port Blair Arrival', desc: 'Arrive Port Blair. Cellular Jail (light & sound show in evening).' },
      { day: 2, title: 'Port Blair', desc: 'Ross Island, North Bay (optional snorkelling).' },
      { day: 3, title: 'Port Blair to Havelock', desc: 'Ferry to Havelock. Radhanagar Beach. Check-in.' },
      { day: 4, title: 'Havelock', desc: 'Elephant Beach (optional water sports). Kalapathar Beach.' },
      { day: 5, title: 'Havelock to Neil', desc: 'Ferry to Neil Island. Bharatpur, Laxmanpur beaches.' },
      { day: 6, title: 'Neil to Port Blair', desc: 'Ferry back to Port Blair. Chidiya Tapu (sunset).' },
      { day: 7, title: 'Departure', desc: 'Transfer to airport. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Ferry transfers', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'varanasi-ayodhya-lucknow',
    name: 'Varanasi Ayodhya Lucknow',
    destination: 'uttar-pradesh',
    days: 8,
    price: 62000,
    image: 'images/Varanasi Ayodhya Lucknow.jpg',
    badge: '',
    description: 'Spiritual and cultural trail: Varanasi ghats, Ayodhya temples, and Lucknow heritage.',
    itinerary: [
      { day: 1, title: 'Varanasi Arrival', desc: 'Arrive Varanasi. Evening Ganga Aarti at Dashashwamedh Ghat.' },
      { day: 2, title: 'Varanasi', desc: 'Morning boat ride on Ganges. Sarnath. Temples.' },
      { day: 3, title: 'Varanasi to Ayodhya', desc: 'Drive to Ayodhya. Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan.' },
      { day: 4, title: 'Ayodhya to Lucknow', desc: 'Drive to Lucknow. Check-in. Bara Imambara, Chota Imambara.' },
      { day: 5, title: 'Lucknow', desc: 'British Residency, Rumi Darwaza, Hazratganj. Local cuisine.' },
      { day: 6, title: 'Lucknow', desc: 'Optional: Nawabi heritage walk. Shopping.' },
      { day: 7, title: 'Lucknow', desc: 'Relaxed day. Optional sightseeing.' },
      { day: 8, title: 'Departure', desc: 'Check-out. Transfer to airport/railway.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing', 'Boat ride']
  },
  {
    slug: 'dwarka-somnath',
    name: 'Dwarka Somnath',
    destination: 'gujarat',
    days: 5,
    price: 29000,
    image: 'images/Dwarka Somnath.jpg',
    badge: '',
    description: 'Char Dham spiritual tour: Dwarka and Somnath temples. Coastal Gujarat.',
    itinerary: [
      { day: 1, title: 'Arrival', desc: 'Arrive at starting point. Drive to Dwarka. Check-in.' },
      { day: 2, title: 'Dwarka', desc: 'Dwarkadhish Temple, Nageshwar Jyotirlinga, Rukmini Temple.' },
      { day: 3, title: 'Dwarka to Somnath', desc: 'Drive to Somnath. Somnath Temple, Triveni Sangam.' },
      { day: 4, title: 'Somnath', desc: 'Gir Forest (optional), Diu visit. Return Somnath.' },
      { day: 5, title: 'Departure', desc: 'Check-out. Transfer to airport/railway.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'highlights-of-gujarat',
    name: 'Highlights of Gujarat',
    destination: 'gujarat',
    days: 7,
    price: 39000,
    image: 'images/Highlights of Gujarat.jpg',
    badge: '',
    description: 'Ahmedabad, Modhera, Patan, Statue of Unity, and more. Heritage and modern Gujarat.',
    itinerary: [
      { day: 1, title: 'Ahmedabad Arrival', desc: 'Arrive Ahmedabad. Adalaj Stepwell, Sabarmati Ashram.' },
      { day: 2, title: 'Ahmedabad to Modhera', desc: 'Sun Temple Modhera, Rani ki Vav at Patan.' },
      { day: 3, title: 'Statue of Unity', desc: 'Visit Statue of Unity, Sardar Sarovar Dam. Valley of Flowers.' },
      { day: 4, title: 'Statue of Unity to Ahmedabad', desc: 'Return to Ahmedabad. Evening at leisure.' },
      { day: 5, title: 'Ahmedabad', desc: 'Sidi Saiyyed Mosque, Bhadra Fort, local markets.' },
      { day: 6, title: 'Ahmedabad', desc: 'Optional: Akshardham. Or rest.' },
      { day: 7, title: 'Departure', desc: 'Check-out. Transfer to airport/railway.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'nainital-mussoorie-haridwar',
    name: 'Nainital Mussoorie Haridwar',
    destination: 'nainital-mussoorie-corbett',
    days: 6,
    price: 39000,
    image: 'images/Nainital Mussoorie Haridwar.jpg',
    badge: '',
    description: 'Hill stations and holy town: Nainital, Mussoorie, and Haridwar in one tour.',
    itinerary: [
      { day: 1, title: 'Haridwar Arrival', desc: 'Arrive Haridwar. Evening Ganga Aarti at Har Ki Pauri.' },
      { day: 2, title: 'Haridwar to Nainital', desc: 'Drive to Nainital. Naini Lake, Mall Road.' },
      { day: 3, title: 'Nainital', desc: 'Naina Peak, Snow View, Eco Cave Gardens, Tiffin Top.' },
      { day: 4, title: 'Nainital to Mussoorie', desc: 'Drive to Mussoorie. Gun Hill, Mall Road.' },
      { day: 5, title: 'Mussoorie', desc: 'Kempty Falls, Lal Tibba, Company Garden.' },
      { day: 6, title: 'Mussoorie to Haridwar & Departure', desc: 'Drive to Haridwar. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'highlights-of-andaman',
    name: 'Highlights of Andaman',
    destination: 'andaman-nicobar',
    days: 5,
    price: 49000,
    image: 'images/Highlights of Andaman.jpg',
    badge: '',
    description: 'Short Andaman tour: Port Blair and Havelock. Beaches and history.',
    itinerary: [
      { day: 1, title: 'Port Blair', desc: 'Arrive. Cellular Jail, Corbyn\'s Cove.' },
      { day: 2, title: 'Port Blair', desc: 'Ross Island, North Bay.' },
      { day: 3, title: 'Port Blair to Havelock', desc: 'Ferry to Havelock. Radhanagar Beach.' },
      { day: 4, title: 'Havelock to Port Blair', desc: 'Elephant Beach (optional). Return to Port Blair.' },
      { day: 5, title: 'Departure', desc: 'Transfer to airport. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Ferry', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'sikkim-darjeeling-pelling',
    name: 'Sikkim Darjeeling Pelling',
    destination: 'sikkim-darjeeling',
    days: 9,
    price: 79000,
    image: 'images/Sikkim Darjeeling Pelling.jpg',
    badge: '',
    description: 'Extended Sikkim and Darjeeling: Gangtok, Darjeeling, and Pelling with Kanchenjunga views.',
    itinerary: [
      { day: 1, title: 'Bagdogra to Darjeeling', desc: 'Transfer to Darjeeling. Check-in.' },
      { day: 2, title: 'Darjeeling', desc: 'Tiger Hill, Ghoom, Batasia Loop, Himalayan Railway.' },
      { day: 3, title: 'Darjeeling to Gangtok', desc: 'Drive to Gangtok. Rumtek. Check-in.' },
      { day: 4, title: 'Gangtok', desc: 'Tsomgo Lake, Baba Mandir.' },
      { day: 5, title: 'Gangtok', desc: 'Hanuman Tok, Ganesh Tok, Do Drul Chorten.' },
      { day: 6, title: 'Gangtok to Pelling', desc: 'Drive to Pelling. Check-in. Pemayangtse Monastery.' },
      { day: 7, title: 'Pelling', desc: 'Khecheopalri Lake, Rabdentse ruins, Sky Walk.' },
      { day: 8, title: 'Pelling', desc: 'Optional: Yuksom. Or relax.' },
      { day: 9, title: 'Departure', desc: 'Transfer to Bagdogra/NJP. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing', 'Permits']
  },
  {
    slug: 'best-of-arunachal',
    name: 'Best of Arunachal',
    destination: 'north-east',
    days: 9,
    price: 89000,
    image: 'images/Best of Arunachal.jpg',
    badge: '',
    description: 'Explore Arunachal Pradesh: Tawang, Bomdila, Dirang. Monasteries and mountain passes.',
    itinerary: [
      { day: 1, title: 'Guwahati to Bhalukpong', desc: 'Drive to Bhalukpong. Check-in.' },
      { day: 2, title: 'Bhalukpong to Dirang', desc: 'Drive to Dirang. Dirang Valley, hot springs.' },
      { day: 3, title: 'Dirang to Tawang', desc: 'Drive via Sela Pass to Tawang. Check-in.' },
      { day: 4, title: 'Tawang', desc: 'Tawang Monastery, War Memorial, local market.' },
      { day: 5, title: 'Tawang', desc: 'Bum La Pass (optional, permit), Madhuri Lake.' },
      { day: 6, title: 'Tawang to Bomdila', desc: 'Drive to Bomdila. Buddha Temple, craft centre.' },
      { day: 7, title: 'Bomdila to Guwahati', desc: 'Drive back to Guwahati. En route Tezpur.' },
      { day: 8, title: 'Guwahati', desc: 'Kamakhya Temple, Umananda. River cruise (optional).' },
      { day: 9, title: 'Departure', desc: 'Transfer to airport. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing', 'Inner Line Permit']
  },
  {
    slug: 'goa-beaches',
    name: 'Goa Beaches & Heritage',
    destination: 'goa',
    days: 5,
    price: 35000,
    image: 'images/goa-beaches.jpg',
    badge: '',
    description: 'North and South Goa: beaches, churches, forts, and Portuguese heritage.',
    itinerary: [
      { day: 1, title: 'Goa Arrival', desc: 'Arrive Goa. Check-in. Calangute or Baga Beach.' },
      { day: 2, title: 'North Goa', desc: 'Aguada Fort, Sinquerim, Candolim. Evening at beach.' },
      { day: 3, title: 'South Goa', desc: 'Old Goa churches, Margao, Colva Beach.' },
      { day: 4, title: 'Goa', desc: 'Dudhsagar (optional), Spice plantation. Or relax at beach.' },
      { day: 5, title: 'Departure', desc: 'Check-out. Transfer to airport/railway.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'leh-ladakh',
    name: 'Leh Ladakh',
    destination: 'leh-ladakh',
    days: 7,
    price: 85000,
    image: 'images/leh-ladakh.jpg',
    badge: '',
    description: 'High-altitude adventure: Leh, Nubra Valley, Pangong Lake. Monasteries and landscapes.',
    itinerary: [
      { day: 1, title: 'Leh Arrival', desc: 'Arrive Leh. Rest for acclimatisation. Short walk.' },
      { day: 2, title: 'Leh', desc: 'Hemis, Thiksey, Shey Palace. Local market.' },
      { day: 3, title: 'Leh to Nubra', desc: 'Drive via Khardung La to Nubra. Sand dunes, double-hump camels.' },
      { day: 4, title: 'Nubra to Pangong', desc: 'Drive to Pangong Lake via Shyok. Overnight at Pangong.' },
      { day: 5, title: 'Pangong to Leh', desc: 'Return to Leh. En route Hemis (if missed).' },
      { day: 6, title: 'Leh', desc: 'Magnetic Hill, Gurudwara Pathar Sahib, Hall of Fame.' },
      { day: 7, title: 'Departure', desc: 'Transfer to airport. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing', 'Inner Line Permit']
  },
  {
    slug: 'kashmir-valley',
    name: 'Kashmir Valley',
    destination: 'jammu-kashmir',
    days: 6,
    price: 72000,
    image: 'images/kashmir-valley.jpg',
    badge: '',
    description: 'Srinagar, Gulmarg, Pahalgam. Dal Lake, gardens, and meadows.',
    itinerary: [
      { day: 1, title: 'Srinagar Arrival', desc: 'Arrive Srinagar. Shikara on Dal Lake. Check-in houseboat/hotel.' },
      { day: 2, title: 'Srinagar to Gulmarg', desc: 'Drive to Gulmarg. Gondola (Phase 1). Meadows.' },
      { day: 3, title: 'Gulmarg to Pahalgam', desc: 'Drive to Pahalgam. Betaab Valley, Aru Valley.' },
      { day: 4, title: 'Pahalgam', desc: 'Chandanwari, local sightseeing. Or rest.' },
      { day: 5, title: 'Pahalgam to Srinagar', desc: 'Return to Srinagar. Mughal Gardens: Shalimar, Nishat, Chashme Shahi.' },
      { day: 6, title: 'Departure', desc: 'Transfer to airport. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing', 'Shikara ride']
  },
  {
    slug: 'temples-of-tamil-nadu',
    name: 'Temples of Tamil Nadu',
    destination: 'tamil-nadu',
    days: 6,
    price: 45000,
    image: 'images/Temples of Tamil Nadu.jpg',
    badge: '',
    description: 'Madurai, Rameswaram, Thanjavur, Chidambaram. Classic temple circuit.',
    itinerary: [
      { day: 1, title: 'Madurai Arrival', desc: 'Arrive Madurai. Meenakshi Temple, Thirumalai Nayak Palace.' },
      { day: 2, title: 'Madurai to Rameswaram', desc: 'Drive to Rameswaram. Ramanathaswamy Temple, Dhanushkodi.' },
      { day: 3, title: 'Rameswaram to Thanjavur', desc: 'Drive to Thanjavur. Brihadeeswarar Temple, Palace.' },
      { day: 4, title: 'Thanjavur to Chidambaram', desc: 'Chidambaram Nataraja Temple. Drive to Chidambaram.' },
      { day: 5, title: 'Chidambaram to Chennai', desc: 'Drive to Chennai. Kapaleeshwarar, Marina Beach.' },
      { day: 6, title: 'Departure', desc: 'Transfer to airport. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  },
  {
    slug: 'great-maratha-trail',
    name: 'The Great Maratha Trail',
    destination: 'maharashtra',
    days: 8,
    price: 55000,
    image: 'images/The Great Maratha Trail.jpg',
    badge: '',
    description: 'Maharashtra heritage: Mumbai, Pune, Raigad, Pratapgad, Shaniwar Wada, and Ajanta (optional).',
    itinerary: [
      { day: 1, title: 'Mumbai Arrival', desc: 'Arrive Mumbai. Gateway of India, Marine Drive.' },
      { day: 2, title: 'Mumbai to Pune', desc: 'Drive to Pune. Shaniwar Wada, Aga Khan Palace.' },
      { day: 3, title: 'Pune', desc: 'Sinhagad Fort, Osho Garden, local markets.' },
      { day: 4, title: 'Pune to Raigad', desc: 'Raigad Fort (ropeway). Stay at base.' },
      { day: 5, title: 'Raigad to Mahabaleshwar', desc: 'Pratapgad, Mahabaleshwar. Panchgani view points.' },
      { day: 6, title: 'Mahabaleshwar', desc: 'Mapro Garden, Wilson Point, Venna Lake.' },
      { day: 7, title: 'Mahabaleshwar to Mumbai', desc: 'Return to Mumbai. Evening at leisure.' },
      { day: 8, title: 'Departure', desc: 'Transfer to airport/railway. Tour ends.' }
    ],
    inclusions: ['Accommodation', 'All meals', 'Transport', 'Tour Manager', 'Sightseeing']
  }
];
