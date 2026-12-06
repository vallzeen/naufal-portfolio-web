/**
 * Data portofolio terpusat untuk Naufal Zanuar Fadlillah.
 * Semua informasi faktual bersumber dari spesifikasi proyek.
 */
import type { ContactInfo, PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Naufal Zanuar Fadlillah',
    role: 'Mahasiswa S1 Teknik Elektro',
    institution: 'Institut Teknologi Kalimantan (ITK)',
    focusAreas: [
      'Embedded Systems',
      'IoT',
      'Power System Maintenance',
      'Robotics',
    ],
    bio: 'Mahasiswa Teknik Elektro dengan minat mendalam pada sistem tertanam, Internet of Things, pemeliharaan sistem tenaga listrik, dan robotika. Berpengalaman mengembangkan proyek-proyek nyata mulai dari sistem monitoring berbasis LoRa, robot pemadam api cerdas, hingga alat pengolahan madu otomatis untuk masyarakat.',
    contact: {
      github: {
        label: '@vallzeen',
        url: 'https://github.com/vallzeen',
        icon: 'github',
      },
      instagram: {
        label: '@naufal_zan',
        url: 'https://www.instagram.com/naufal_zan',
        icon: 'instagram',
      },
      email: {
        label: 'naufalzanuar911@gmail.com',
        url: 'mailto:naufalzanuar911@gmail.com',
        icon: 'email',
      },
      avatar: '/assets/profile/avatar.jpg',
    },
  },
  internship: {
    title: 'Analisis Permasalahan Kebocoran dan Kualitas Oli serta Rekomendasi Perawatan Berkala pada Trafo 02-TR-321 11/0.525 kV di Pabrik 4 PT. Pupuk Kalimantan Timur',
    period: 'Juli – September 2025',
    department: 'Dept. Maintenance & Operation 2 / Pemeliharaan Listrik Pabrik 4',
    company: 'PT. Pupuk Kalimantan Timur',
    technicalDetails:
      'Investigasi rembesan oli trafo akibat degradasi seal karet bushing sisi sekunder (wear-out failure). Pengujian Breakdown Voltage (BDV) oli rembes rata-rata 9,8 kV (kategori "Buruk" / kontaminasi parah menurut standar IEC 60422), dibandingkan oli hasil purifikasi sebesar 53,8 kV (kategori "Baik").',
    bdvResults: {
      leakedOil: 9.8,
      leakedOilCategory: 'Buruk (kontaminasi parah)',
      purifiedOil: 53.8,
      purifiedOilCategory: 'Baik',
      standard: 'IEC 60422',
    },
    recommendation:
      'Peralihan strategi maintenance dari reaktif ke proaktif melalui penggantian seal terjadwal untuk mencegah kegagalan berulang.',
    assets: {
      poster: '/assets/magang/poster-kp-trafo.jpg',
      certificate: '/assets/magang/sertifikat-kp-pkt.pdf',
    },
  },
  projects: [
    {
      id: 'robot-pemadam-api',
      title: 'Robot Pintar Pemadam Api Kebakaran Berbasis Multi Sensor',
      category: 'hardware',
      categoryLabel: 'Robotics & Hardware',
      year: 2025,
      achievements: [
        'Terdaftar Hak Kekayaan Intelektual (HKI) Kemenkumham No. EC002026066073 (Nomor Pencatatan 001235301, Pemegang Hak Cipta: LPPM ITK)',
      ],
      description:
        'Robot pemadam api otomatis untuk proteksi ruang tertutup, panel listrik, dan dapur. Dilengkapi multi-sensor api yang mendeteksi kebakaran dan mengarahkan semprotan air secara presisi.',
      technicalStack: [
        'Mikrokontroler Arduino Uno (C++)',
        '3× Flame Sensor (pin A0–A2)',
        'Pompa air dengan Relay (pin digital 4)',
        'Motor Servo MG90S untuk mengarahkan semprotan',
        'Driver Motor L298N',
        'Suplai Baterai Ganda 12V',
      ],
      technologies: [
        'Mikrokontroler Arduino Uno (C++)',
        '3× Flame Sensor (pin A0–A2)',
        'Pompa air dengan Relay (pin digital 4)',
        'Motor Servo MG90S untuk mengarahkan semprotan',
        'Driver Motor L298N',
        'Suplai Baterai Ganda 12V',
      ],
      assets: {
        main: '/assets/transduser/robot-pemadam-api.jpg',
        documents: ['/assets/transduser/sertifikat-hki-robot.pdf'],
      },
      thumbnail: '/assets/transduser/robot-pemadam-api.jpg',
      images: ['/assets/transduser/robot-pemadam-api.jpg'],
      hkiCertified: true,
      hkiPdf: '/assets/transduser/sertifikat-hki-robot.pdf',
      specifications: [{ label: 'Tahun', value: '2025' }],
      featured: true,
    },
    {
      id: 'nectadry',
      title: 'Nectadry — Alat Penurun Kadar Air Madu Otomatis',
      category: 'community',
      categoryLabel: 'Embedded & KKN',
      year: 2025,
      description:
        'Dikembangkan untuk Kelompok 7J KKN Kampung Lebah Madu Madsant. Alat berdimensi 25×25×50 cm dengan rangka besi dan tutup kaca akrilik transparan. Menurunkan kadar air madu hingga kisaran ideal 18–20% (terukur via honey refractometer) tanpa merusak enzim dan nutrisi madu.',
      technicalStack: [
        'Mikrokontroler Arduino',
        'Sensor Suhu & Kelembapan',
        'Heater Pad',
        'Kipas DC',
        'Dehumidifier',
        'Layar LCD Digital Real-time',
        'Rangka Besi + Tutup Kaca Akrilik Transparan (25×25×50 cm)',
      ],
      technologies: [
        'Mikrokontroler Arduino',
        'Sensor Suhu & Kelembapan',
        'Heater Pad',
        'Kipas DC',
        'Dehumidifier',
        'Layar LCD Digital Real-time',
        'Rangka Besi + Tutup Kaca Akrilik Transparan (25×25×50 cm)',
      ],
      assets: {
        gallery: [
          '/assets/kkn/nectadry-1.jpg',
          '/assets/kkn/nectadry-2.jpg',
          '/assets/kkn/nectadry-3.jpg',
          '/assets/kkn/nectadry-4.jpg',
        ],
      },
      thumbnail: '/assets/kkn/nectadry-1.jpg',
      images: [
        '/assets/kkn/nectadry-1.jpg',
        '/assets/kkn/nectadry-2.jpg',
        '/assets/kkn/nectadry-3.jpg',
        '/assets/kkn/nectadry-4.jpg',
      ],
      specifications: [{ label: 'Tahun', value: '2025' }],
      featured: true,
    },
    {
      id: 'wsn-iot-forest-fire',
      title: 'Sistem Deteksi Dini Kebakaran Hutan Berbasis WSN dan IoT',
      category: 'iot',
      categoryLabel: 'IoT & Telemetry',
      year: 2025,
      description:
        'Node sensor jarak jauh berbasis LoRa dengan sensor DHT22 (suhu & kelembapan) dan MQ-2 (asap/gas), terhubung ke gateway ESP32 yang mengirim data via protokol MQTT ke dashboard ThingsBoard secara real-time.',
      technicalStack: [
        'LoRa (Long Range) untuk komunikasi jarak jauh',
        'Sensor DHT22 (Suhu & Kelembapan)',
        'Sensor MQ-2 (Asap/Gas)',
        'Gateway ESP32',
        'Protokol MQTT',
        'Dashboard ThingsBoard (Real-time)',
      ],
      technologies: [
        'LoRa (Long Range) untuk komunikasi jarak jauh',
        'Sensor DHT22 (Suhu & Kelembapan)',
        'Sensor MQ-2 (Asap/Gas)',
        'Gateway ESP32',
        'Protokol MQTT',
        'Dashboard ThingsBoard (Real-time)',
      ],
      assets: {
        dashboard: '/assets/wsn-iot/dashboard-thingsboard.jpg',
      },
      thumbnail: '/assets/wsn-iot/dashboard-thingsboard.jpg',
      images: ['/assets/wsn-iot/dashboard-thingsboard.jpg'],
      specifications: [{ label: 'Tahun', value: '2025' }],
      featured: true,
    },
    {
      id: 'smart-door-lock',
      title: 'Sistem Kendali Pintu Otomatis Berbasis Solenoid Door Lock & Google Assistant',
      category: 'iot',
      categoryLabel: 'Smart Home & IoT',
      year: 2024,
      description:
        'Sistem kendali pintu berbasis suara dengan logging aktivitas real-time. Terintegrasi dengan Google Assistant untuk perintah suara, serta mencatat buka-tutup pintu ke Telegram dan Google Spreadsheets.',
      technicalStack: [
        'Mikrokontroler ESP32/NodeMCU',
        'Relay',
        'Solenoid Door Lock',
        'Push Button',
        'LED & Buzzer',
        'Google Assistant (Voice Control)',
        'Telegram Bot (Logging)',
        'Google Spreadsheets (Logging)',
      ],
      technologies: [
        'Mikrokontroler ESP32/NodeMCU',
        'Relay',
        'Solenoid Door Lock',
        'Push Button',
        'LED & Buzzer',
        'Google Assistant (Voice Control)',
        'Telegram Bot (Logging)',
        'Google Spreadsheets (Logging)',
      ],
      assets: {
        main: '/assets/pemrograman-peralatan/smart-door-lock.jpg',
      },
      thumbnail: '/assets/pemrograman-peralatan/smart-door-lock.jpg',
      images: ['/assets/pemrograman-peralatan/smart-door-lock.jpg'],
      specifications: [{ label: 'Tahun', value: '2024' }],
      featured: false,
    },
  ],
};

export const projects = portfolioData.projects;
export const contactInfo: ContactInfo = {
  github: portfolioData.profile.contact.github.url,
  instagram: portfolioData.profile.contact.instagram.url,
  email: portfolioData.profile.contact.email.label,
};
