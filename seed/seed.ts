import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Car, Variant, CarColor, CarImage } from '../entities';

const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL || 'postgresql://tesla_user:secret@localhost:5432/tesla_db',
  synchronize: true,
  logging: false,
  entities: [Car, Variant, CarColor, CarImage],
});

// Wikimedia Commons base URL helper (1280px thumbnails)
const wiki = (hash: string, filename: string) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash}/${filename}/1280px-${filename}`;

// URL-encoded Wikimedia Commons helper for filenames with special chars
const wikiEnc = (hash: string, filename: string, encodedFilename: string) =>
  `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash}/${encodedFilename}/1280px-${filename}`;

const cars = [
  {
    slug: 'model-s',
    name: 'Model S',
    tagline: 'Plaid. Beyond Ludicrous.',
    description:
      'Model S is built for speed and range, with dual motor all-wheel drive, adaptive air suspension, and the longest range of any electric vehicle. The refreshed interior features a 17-inch cinematic display, gaming-grade computing power, and premium materials throughout.',
    basePrice: 74990,
    range: 405,
    topSpeed: 149,
    acceleration: 3.1,
    category: 'sedan' as const,
    featured: true,
    variants: [
      { name: 'Model S', price: 74990, range: 405, topSpeed: 149, acceleration: 3.1, isDefault: true },
      { name: 'Model S Plaid', price: 89990, range: 396, topSpeed: 200, acceleration: 1.99, isDefault: false },
    ],
    colors: [
      {
        name: 'Pearl White Multi-Coat',
        hex: '#F2F2F2',
        imageUrl: wiki('5/51', '2024_Tesla_Model_S.jpg'),
        isDefault: true,
        priceAddon: 0,
      },
      {
        name: 'Midnight Silver Metallic',
        hex: '#393C41',
        imageUrl: wiki('7/7b', 'Tesla_Model_S_AMS_12_2016_0230.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Deep Blue Metallic',
        hex: '#1B3A6B',
        imageUrl: wiki('8/8b', 'Tesla_Model_S_2024_Blue.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Solid Black',
        hex: '#000000',
        imageUrl: wiki('1/11', 'Black_Tesla_Model_S_on_N_Jones_Blvd.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Ultra Red',
        hex: '#A82E2E',
        imageUrl: wiki('3/35', 'Tesla_Model_S_-_rot.jpg'),
        isDefault: false,
        priceAddon: 2500,
      },
    ],
    images: [
      { url: wiki('8/8b', 'Tesla_Model_S_2024_Blue.jpg'), alt: 'Model S front view', isPrimary: true, sortOrder: 0 },
      { url: wiki('7/7b', 'Tesla_Model_S_AMS_12_2016_0230.jpg'), alt: 'Model S side view', isPrimary: false, sortOrder: 1 },
    ],
  },
  {
    slug: 'model-3',
    name: 'Model 3',
    tagline: 'The Standard for Electric.',
    description:
      'Model 3 comes with the option of dual motor all-wheel drive, 20" performance wheels, and a low center of gravity for incredible handling. The minimalist interior is centered around a 15.4-inch touchscreen with over-the-air updates.',
    basePrice: 38990,
    range: 358,
    topSpeed: 140,
    acceleration: 5.8,
    category: 'sedan' as const,
    featured: true,
    variants: [
      { name: 'Model 3', price: 38990, range: 272, topSpeed: 140, acceleration: 5.8, isDefault: true },
      { name: 'Model 3 Long Range', price: 45990, range: 358, topSpeed: 145, acceleration: 4.2, isDefault: false },
      { name: 'Model 3 Performance', price: 50990, range: 315, topSpeed: 162, acceleration: 3.1, isDefault: false },
    ],
    colors: [
      {
        name: 'Pearl White Multi-Coat',
        hex: '#F2F2F2',
        imageUrl: wikiEnc('9/9c', 'Tesla_Model_3_Highland_Pearl_White_Multi-Coat_(1).jpg', 'Tesla_Model_3_Highland_Pearl_White_Multi-Coat_%281%29.jpg'),
        isDefault: true,
        priceAddon: 0,
      },
      {
        name: 'Midnight Silver Metallic',
        hex: '#393C41',
        imageUrl: wiki('5/55', 'Tesla_Model_3_Highland_RWD_Stealth_Grey.jpg'),
        isDefault: false,
        priceAddon: 1000,
      },
      {
        name: 'Deep Blue Metallic',
        hex: '#1B3A6B',
        imageUrl: wiki('5/55', 'Tesla_Model_3_Highland_Performance_Quicksilver_01.jpg'),
        isDefault: false,
        priceAddon: 1000,
      },
      {
        name: 'Solid Black',
        hex: '#000000',
        imageUrl: wikiEnc('7/7c', 'Tesla_Model_3_Highland_Diamond_Black_(1).jpg', 'Tesla_Model_3_Highland_Diamond_Black_%281%29.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Ultra Red',
        hex: '#A82E2E',
        imageUrl: wiki('7/7c', 'Tesla_Model_3_Performance_Facelift_Ultra_Red_-_front.jpg'),
        isDefault: false,
        priceAddon: 2000,
      },
    ],
    images: [
      {
        url: wikiEnc('9/9c', 'Tesla_Model_3_Highland_Pearl_White_Multi-Coat_(1).jpg', 'Tesla_Model_3_Highland_Pearl_White_Multi-Coat_%281%29.jpg'),
        alt: 'Model 3 front view',
        isPrimary: true,
        sortOrder: 0,
      },
      {
        url: wikiEnc('b/b1', 'Tesla_Model_3_Highland_Pearl_White_Multi-Coat_(2).jpg', 'Tesla_Model_3_Highland_Pearl_White_Multi-Coat_%282%29.jpg'),
        alt: 'Model 3 side view',
        isPrimary: false,
        sortOrder: 1,
      },
    ],
  },
  {
    slug: 'model-x',
    name: 'Model X',
    tagline: 'The SUV Reimagined.',
    description:
      'Model X is built from the ground up as an electric vehicle — with 1,020 horsepower in the Plaid variant, falcon wing doors for easy access, and room for up to seven. Premium interior with second-row captain seats and a massive panoramic windshield.',
    basePrice: 79990,
    range: 348,
    topSpeed: 155,
    acceleration: 3.8,
    category: 'suv' as const,
    featured: true,
    variants: [
      { name: 'Model X', price: 79990, range: 348, topSpeed: 155, acceleration: 3.8, isDefault: true },
      { name: 'Model X Plaid', price: 94990, range: 326, topSpeed: 163, acceleration: 2.5, isDefault: false },
    ],
    colors: [
      {
        name: 'Pearl White Multi-Coat',
        hex: '#F2F2F2',
        imageUrl: wiki('e/e9', '2024_Tesla_Model_X.jpg'),
        isDefault: true,
        priceAddon: 0,
      },
      {
        name: 'Midnight Silver Metallic',
        hex: '#393C41',
        imageUrl: wiki('0/0b', 'Tesla_Model_X_Plaid_Shadow_Grey_01.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Deep Blue Metallic',
        hex: '#1B3A6B',
        imageUrl: wiki('c/cb', 'Tesla_Model_X_in_Munich.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Solid Black',
        hex: '#000000',
        imageUrl: wiki('0/0b', '2018_Tesla_Model_X_75D.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Ultra Red',
        hex: '#A82E2E',
        imageUrl: wiki('b/b6', '2023_Tesla_Model_X_Plaid.jpg'),
        isDefault: false,
        priceAddon: 2500,
      },
    ],
    images: [
      { url: wiki('8/8a', 'Tesla_Model_X_Plaid_Front.jpg'), alt: 'Model X front view', isPrimary: true, sortOrder: 0 },
      { url: wiki('0/0b', 'Tesla_Model_X_Plaid_Shadow_Grey_01.jpg'), alt: 'Model X side view', isPrimary: false, sortOrder: 1 },
    ],
  },
  {
    slug: 'model-y',
    name: 'Model Y',
    tagline: 'The Versatile Electric SUV.',
    description:
      'Model Y provides maximum versatility — a full-size cargo area, optional third row seating, and the range to take you anywhere. Standard all-wheel drive and the highest active safety ratings of any SUV.',
    basePrice: 44990,
    range: 310,
    topSpeed: 135,
    acceleration: 5.0,
    category: 'suv' as const,
    featured: true,
    variants: [
      { name: 'Model Y', price: 44990, range: 260, topSpeed: 135, acceleration: 5.0, isDefault: true },
      { name: 'Model Y Long Range', price: 49990, range: 310, topSpeed: 135, acceleration: 4.8, isDefault: false },
      { name: 'Model Y Performance', price: 54990, range: 285, topSpeed: 155, acceleration: 3.5, isDefault: false },
    ],
    colors: [
      {
        name: 'Pearl White Multi-Coat',
        hex: '#F2F2F2',
        imageUrl: wiki('a/a5', 'Tesla_Model_Y_Juniper_Performance_White_Pearl_01.jpg'),
        isDefault: true,
        priceAddon: 0,
      },
      {
        name: 'Quicksilver',
        hex: '#C0C0C8',
        imageUrl: wiki('f/f1', 'Tesla_Model_Y_2025_RWD_Quicksilver_-_front.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Midnight Cherry Red',
        hex: '#5C0A0A',
        imageUrl: wiki('a/a1', 'Tesla_Model_Y_2025_AWD_Ultra_Red_-_front.jpg'),
        isDefault: false,
        priceAddon: 2000,
      },
      {
        name: 'Solid Black',
        hex: '#000000',
        imageUrl: wikiEnc('0/0b', 'Tesla_Model_Y_Juniper_Stealth_Grey_(1).jpg', 'Tesla_Model_Y_Juniper_Stealth_Grey_%281%29.jpg'),
        isDefault: false,
        priceAddon: 1500,
      },
      {
        name: 'Ultra White',
        hex: '#FFFFFF',
        imageUrl: wikiEnc('5/5e', '2023_Tesla_Model_Y_Long_Range_All-Wheel_Drive_in_Pearl_White_Multi-Coat,_front_right,_2024-09-25.jpg', '2023_Tesla_Model_Y_Long_Range_All-Wheel_Drive_in_Pearl_White_Multi-Coat%2C_front_right%2C_2024-09-25.jpg'),
        isDefault: false,
        priceAddon: 1000,
      },
    ],
    images: [
      { url: wiki('f/f1', 'Tesla_Model_Y_2025_RWD_Quicksilver_-_front.jpg'), alt: 'Model Y front view', isPrimary: true, sortOrder: 0 },
      { url: wikiEnc('a/ab', 'Tesla_Model_Y_Juniper_Stealth_Grey_(2).jpg', 'Tesla_Model_Y_Juniper_Stealth_Grey_%282%29.jpg'), alt: 'Model Y side view', isPrimary: false, sortOrder: 1 },
    ],
  },
  {
    slug: 'cybertruck',
    name: 'Cybertruck',
    tagline: 'Built Tough. Built Different.',
    description:
      'Cybertruck is designed to have the utility of a truck with sports car performance. Built with an exoskeleton of ultra-hard 30X cold-rolled stainless steel, Tesla armor glass, and up to 11,000 lbs of towing capacity.',
    basePrice: 60990,
    range: 340,
    topSpeed: 130,
    acceleration: 6.5,
    category: 'truck' as const,
    featured: true,
    variants: [
      { name: 'Cybertruck', price: 60990, range: 250, topSpeed: 110, acceleration: 6.5, isDefault: true },
      { name: 'Cybertruck All-Wheel Drive', price: 79990, range: 340, topSpeed: 120, acceleration: 4.1, isDefault: false },
      { name: 'Cybertruck Cyberbeast', price: 99990, range: 320, topSpeed: 130, acceleration: 2.6, isDefault: false },
    ],
    colors: [
      {
        name: 'Stainless Steel',
        hex: '#C0C0C0',
        imageUrl: wiki('a/af', '2024_Tesla_Cybertruck_Foundation_Series_IMG_0620.jpg'),
        isDefault: true,
        priceAddon: 0,
      },
      {
        name: 'Satin Black',
        hex: '#1A1A1A',
        imageUrl: wikiEnc('c/c2', '2024_Tesla_Cybertruck_(black).jpg', '2024_Tesla_Cybertruck_%28black%29.jpg'),
        isDefault: false,
        priceAddon: 6500,
      },
      {
        name: 'Satin White',
        hex: '#E8E8E8',
        imageUrl: wiki('2/24', '2024_Tesla_Cybertruck.jpg'),
        isDefault: false,
        priceAddon: 6500,
      },
    ],
    images: [
      { url: wiki('2/24', '2024_Tesla_Cybertruck.jpg'), alt: 'Cybertruck front view', isPrimary: true, sortOrder: 0 },
      { url: wiki('a/af', '2024_Tesla_Cybertruck_Foundation_Series_IMG_0620.jpg'), alt: 'Cybertruck side view', isPrimary: false, sortOrder: 1 },
    ],
  },
  {
    slug: 'roadster',
    name: 'Roadster',
    tagline: 'The Quickest Car in the World.',
    description:
      'The next generation Roadster will be the quickest car in the world, with record-setting acceleration, range, and performance. A convertible with removable glass roof, featuring a 200 kWh battery pack.',
    basePrice: 200000,
    range: 620,
    topSpeed: 250,
    acceleration: 1.9,
    category: 'roadster' as const,
    featured: true,
    variants: [
      { name: 'Roadster', price: 200000, range: 620, topSpeed: 250, acceleration: 1.9, isDefault: true },
      { name: 'Roadster SpaceX Package', price: 250000, range: 620, topSpeed: 250, acceleration: 1.1, isDefault: false },
    ],
    colors: [
      {
        name: 'Red Multi-Coat',
        hex: '#C41E3A',
        imageUrl: wikiEnc('e/ec', 'Tesla_Roadster,_Grand_Basel_2018_01.jpg', 'Tesla_Roadster%2C_Grand_Basel_2018_01.jpg'),
        isDefault: true,
        priceAddon: 0,
      },
      {
        name: 'Pearl White',
        hex: '#F2F2F2',
        imageUrl: wikiEnc('8/89', 'NextGenTeslaRoadster_(cropped).jpg', 'NextGenTeslaRoadster_%28cropped%29.jpg'),
        isDefault: false,
        priceAddon: 2500,
      },
      {
        name: 'Obsidian Black',
        hex: '#0A0A0A',
        imageUrl: wikiEnc('c/c4', 'Tesla_Roadster_2.0_(47619421652).jpg', 'Tesla_Roadster_2.0_%2847619421652%29.jpg'),
        isDefault: false,
        priceAddon: 2500,
      },
      {
        name: 'Silver Metallic',
        hex: '#8C8C8C',
        imageUrl: wiki('8/8d', 'NextGenTeslaRoadster.jpg'),
        isDefault: false,
        priceAddon: 2500,
      },
    ],
    images: [
      { url: wiki('0/0c', '2017_Tesla_Roadster_2.0_Petersen_Automotive_Museum.jpg'), alt: 'Roadster front view', isPrimary: true, sortOrder: 0 },
      { url: wikiEnc('2/22', 'Tesla_Roadster,_Grand_Basel_2018_03.jpg', 'Tesla_Roadster%2C_Grand_Basel_2018_03.jpg'), alt: 'Roadster side view', isPrimary: false, sortOrder: 1 },
    ],
  },
];

async function seed() {
  const ds = await AppDataSource.initialize();
  const carRepo = ds.getRepository(Car);

  console.log('Seeding database...');

  for (const carData of cars) {
    const existing = await carRepo.findOne({ where: { slug: carData.slug } });
    if (existing) {
      console.log(`Skipping ${carData.name} (already exists)`);
      continue;
    }

    const { variants, colors, images, ...carFields } = carData;

    const car = carRepo.create({
      ...carFields,
      variants: variants.map((v) => Object.assign(new Variant(), v)),
      colors: colors.map((c) => Object.assign(new CarColor(), c)),
      images: images.map((i) => Object.assign(new CarImage(), i)),
    });

    await carRepo.save(car);
    console.log(`Seeded: ${car.name}`);
  }

  await ds.destroy();
  console.log('Seeding complete!');
}

seed().catch(console.error);
