import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    },
  });

  // Create viewer user
  const viewerPassword = await bcrypt.hash('viewer123', 10);
  await prisma.user.upsert({
    where: { username: 'viewer' },
    update: {},
    create: {
      username: 'viewer',
      password: viewerPassword,
      role: 'viewer',
    },
  });

  // Create floors
  const floor1 = await prisma.floor.upsert({
    where: { number: 1 },
    update: {},
    create: {
      number: 1,
      name: 'Первый этаж',
      description: 'Древнее искусство и археология',
    },
  });

  const floor2 = await prisma.floor.upsert({
    where: { number: 2 },
    update: {},
    create: {
      number: 2,
      name: 'Второй этаж',
      description: 'Искусство средневековья и возрождения',
    },
  });

  const floor3 = await prisma.floor.upsert({
    where: { number: 3 },
    update: {},
    create: {
      number: 3,
      name: 'Третий этаж',
      description: 'Современное искусство',
    },
  });

  // Create halls
  const hall1 = await prisma.hall.create({
    data: {
      name: 'Зал античного искусства',
      description: 'Экспозиция древнегреческого и древнеримского искусства',
      floorId: floor1.id,
    },
  });

  const hall2 = await prisma.hall.create({
    data: {
      name: 'Зал египтологии',
      description: 'Древнеегипетские артефакты и мумии',
      floorId: floor1.id,
    },
  });

  const hall3 = await prisma.hall.create({
    data: {
      name: 'Зал живописи Ренессанса',
      description: 'Работы мастеров эпохи Возрождения',
      floorId: floor2.id,
    },
  });

  const hall4 = await prisma.hall.create({
    data: {
      name: 'Зал современного искусства',
      description: 'Произведения искусства XX-XXI веков',
      floorId: floor3.id,
    },
  });

  const hall5 = await prisma.hall.create({
    data: {
      name: 'Зал скульптуры',
      description: 'Современная скульптура и инсталляции',
      floorId: floor3.id,
    },
  });

  // Create exhibitions
  const exhibition1 = await prisma.exhibition.create({
    data: {
      name: 'Сокровища Эллады',
      description: 'Коллекция древнегреческой керамики и скульптуры',
      hallId: hall1.id,
      startDate: new Date('2024-01-15'),
    },
  });

  const exhibition2 = await prisma.exhibition.create({
    data: {
      name: 'Тайны фараонов',
      description: 'Уникальная коллекция предметов из гробниц египетских фараонов',
      hallId: hall2.id,
      startDate: new Date('2024-02-01'),
    },
  });

  const exhibition3 = await prisma.exhibition.create({
    data: {
      name: 'Мастера Флоренции',
      description: 'Живопись и скульптура эпохи Возрождения',
      hallId: hall3.id,
      startDate: new Date('2024-03-10'),
    },
  });

  const exhibition4 = await prisma.exhibition.create({
    data: {
      name: 'Авангард XXI века',
      description: 'Современные направления в искусстве',
      hallId: hall4.id,
      startDate: new Date('2024-04-01'),
    },
  });

  // Create exhibits
  const exhibits = [
    {
      name: 'Амфора чёрнофигурная',
      description: 'Древнегреческая амфора VI века до н.э. с изображением сцены из мифа о Геракле. Сохранность отличная.',
      year: 'VI в. до н.э.',
      origin: 'Афины, Древняя Греция',
      material: 'Глина, чёрный лак',
      dimensions: '45 x 28 см',
      status: 'ON_DISPLAY' as const,
      exhibitionId: exhibition1.id,
    },
    {
      name: 'Маска фараона',
      description: 'Погребальная маска из позолоченного дерева с инкрустацией из лазурита и сердолика.',
      year: 'XV в. до н.э.',
      origin: 'Долина Царей, Египет',
      material: 'Дерево, золото, лазурит',
      dimensions: '35 x 25 x 20 см',
      status: 'ON_DISPLAY' as const,
      exhibitionId: exhibition2.id,
    },
    {
      name: 'Портрет молодой дамы',
      description: 'Масляная живопись на холсте. Приписывается мастерской Боттичелли. Реставрирована в 2023 году.',
      year: '1485 г.',
      origin: 'Флоренция, Италия',
      material: 'Холст, масло',
      dimensions: '72 x 54 см',
      status: 'RESTORATION' as const,
      exhibitionId: exhibition3.id,
    },
    {
      name: 'Композиция №7',
      description: 'Абстрактная композиция в стиле супрематизма. Одна из ключевых работ коллекции.',
      year: '1998 г.',
      origin: 'Москва, Россия',
      material: 'Холст, акрил',
      dimensions: '150 x 150 см',
      status: 'ON_LOAN' as const,
      exhibitionId: exhibition4.id,
    },
    {
      name: 'Статуэтка Исиды',
      description: 'Бронзовая статуэтка богини Исиды с характерным головным убором.',
      year: 'VII в. до н.э.',
      origin: 'Мемфис, Египет',
      material: 'Бронза',
      dimensions: '32 x 12 x 10 см',
      status: 'IN_STORAGE' as const,
      exhibitionId: exhibition2.id,
    },
    {
      name: 'Краснофигурная гидрия',
      description: 'Гидрия с изображением женской процессии. Краснофигурная техника.',
      year: 'V в. до н.э.',
      origin: 'Аттика, Греция',
      material: 'Глина',
      dimensions: '38 x 25 см',
      status: 'ON_DISPLAY' as const,
      exhibitionId: exhibition1.id,
    },
  ];

  for (const exhibitData of exhibits) {
    await prisma.exhibit.create({ data: exhibitData });
  }

  // Create restoration record
  await prisma.restoration.create({
    data: {
      reason: 'Обнаружены повреждения красочного слоя, требуется укрепление грунта и реставрация утрат',
      startDate: new Date('2024-06-01'),
      cost: 150000,
      notes: 'Работа ведётся мастерской "Аврора"',
      exhibitId: 3,
    },
  });

  // Create loan record
  await prisma.loan.create({
    data: {
      museumName: 'Государственная Третьяковская галерея',
      contactPerson: 'Иванова М.А.',
      startDate: new Date('2024-05-15'),
      endDate: new Date('2024-09-30'),
      notes: 'Выставка "Авангард. Перезагрузка"',
      exhibitId: 4,
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log('');
  console.log('📋 Test accounts:');
  console.log('   Admin:  username=admin, password=admin123');
  console.log('   Viewer: username=viewer, password=viewer123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
