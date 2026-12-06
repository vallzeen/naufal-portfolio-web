// Data portfolio Naufal Zanuar Fadlillah
// Sumber data tunggal untuk seluruh komponen

import { Project, Category, ContactInfo } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 'wsn-iot',
    title: 'Wireless Sensor Network IoT',
    description: 'Sistem monitoring lingkungan berbasis IoT dengan node sensor nirkabel yang mengumpulkan data suhu, kelembaban, dan kualitas udara secara real-time.',
    category: 'iot',
    technologies: ['ESP32', 'MQTT', 'Node-RED', 'React', 'Tailwind CSS'],
    thumbnail: '/assets/wsn-iot-thumbnail.jpg',
    images: [
      '/assets/wsn-iot-1.jpg',
      '/assets/wsn-iot-2.jpg',
      '/assets/wsn-iot-3.jpg',
      '/assets/wsn-iot-4.jpg'
    ],
    specifications: [
      { label: 'Durasi', value: '6 bulan' },
      { label: 'Team', value: '5 orang' },
      { label: 'Status', value: 'Selesai' }
    ]
  },
  {
    id: 'transduser',
    title: 'Transduser Pemadam Api',
    description: 'Transduser tekanan dan suhu otomatis untuk sistem pemadam api mobile yang mampu mendeteksi dan merespons kebakaran secara cepat dan akurat.',
    category: 'hardware',
    technologies: ['STM32', 'C++', 'PCB Design', 'Fusion 360'],
    thumbnail: '/assets/transduser-thumbnail.jpg',
    images: [
      '/assets/transduser-1.jpg',
      '/assets/transduser-2.jpg',
      '/assets/transduser-3.jpg'
    ],
    hkiCertified: true,
    hkiPdf: '/assets/sertifikat-hki-transduser.pdf',
    specifications: [
      { label: 'Durasi', value: '4 bulan' },
      { label: 'Team', value: '3 orang' },
      { label: 'Status', value: 'Selesai' }
    ]
  },
  {
    id: 'magang',
    title: 'Magang Industri Robotika',
    description: 'Pengalaman magang industri di perusahaan robotika terkemuka, terlibat dalam pengembangan dan pemeliharaan sistem robot otomatis.',
    category: 'internship',
    technologies: ['ROS', 'Python', 'C++', 'ROS2'],
    thumbnail: '/assets/magang-thumbnail.jpg',
    images: [
      '/assets/magang-1.jpg',
      '/assets/magang-2.jpg',
      '/assets/magang-3.jpg',
      '/assets/magang-4.jpg'
    ],
    specifications: [
      { label: 'Durasi', value: '3 bulan' },
      { label: 'Company', value: 'Robotika Indonesia' },
      { label: 'Status', value: 'Selesai' }
    ]
  },
  {
    id: 'pemrograman-peralatan',
    title: 'Pemrograman Peralatan Medis',
    description: 'Pengembangan sistem kontrol dan pemrograman untuk peralatan medis diagnostic yang akurat dan handal.',
    category: 'programming',
    technologies: ['Embedded C', 'ARM Cortex', 'Keil MDK', 'Oscilloscope'],
    thumbnail: '/assets/pemrograman-thumbnail.jpg',
    images: [
      '/assets/pemrograman-1.jpg',
      '/assets/pemrograman-2.jpg',
      '/assets/pemrograman-3.jpg'
    ],
    specifications: [
      { label: 'Durasi', value: '2 bulan' },
      { label: 'Team', value: '2 orang' },
      { label: 'Status', value: 'Selesai' }
    ]
  },
  {
    id: 'kkn',
    title: 'Kuliah Kerja Nyata IoT',
    description: 'Program KKN yang menerapkan IoT untuk monitoring irigasi dan cuaca di wilayah pedesaan.',
    category: 'community',
    technologies: ['Arduino', 'Blynk', 'Solar Panel', 'Soil Sensor'],
    thumbnail: '/assets/kkn-thumbnail.jpg',
    images: [
      '/assets/kkn-1.jpg',
      '/assets/kkn-2.jpg',
      '/assets/kkn-3.jpg',
      '/assets/kkn-4.jpg'
    ],
    specifications: [
      { label: 'Durasi', value: '1 bulan' },
      { label: 'Team', value: '12 orang' },
      { label: 'Lokasi', value: 'Desa Cihanjuang' }
    ]
  }
];

export const contactInfo: ContactInfo = {
  github: 'https://github.com/naufalzf',
  instagram: 'https://instagram.com/naufalzf',
  email: 'naufal.zf@example.com'
};
