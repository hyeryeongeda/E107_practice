// src/data/photos.js

// ✅ Wikimedia Commons 헬퍼
// - 파일명에 공백이 있으면 자동으로 언더스코어(_)로 변환하여 에러 방지
const commons = (fileName, width) => {
  const safeName = fileName.split(' ').join('_');
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    safeName
  )}?width=${width}`;
};

// 1. 데이터 목록 내보내기 (검증된 고화질 파일명 적용)
export const PHOTOS = [
  {
    id: "classic-1",
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    year: "c. 1503–1506",
    museum: "Musée du Louvre",
    userName: "userA",
    // 실제 파일명: Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg
    thumbUrl: commons("Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg", 800),
    fullUrl: commons("Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg", 2000),
    tags: ["Renaissance", "Portrait"],
  },
  {
    id: "classic-2",
    title: "The Last Supper",
    artist: "Leonardo da Vinci",
    year: "1495–1498",
    museum: "Santa Maria delle Grazie",
    userName: "userB",
    // 고화질 버전 파일명
    thumbUrl: commons("The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg", 1000),
    fullUrl: commons("The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg", 2500),
    tags: ["Renaissance", "Religious"],
  },
  {
    id: "classic-3",
    title: "The School of Athens",
    artist: "Raphael",
    year: "1509–1511",
    museum: "Apostolic Palace",
    userName: "userC",
    thumbUrl: commons("Raphael_School_of_Athens.jpg", 1000),
    fullUrl: commons("Raphael_School_of_Athens.jpg", 2500),

    tags: ["Renaissance", "Fresco"],
  },
  {
    id: "classic-4",
    title: "The Birth of Venus",
    artist: "Sandro Botticelli",
    year: "c. 1485–1486",
    museum: "Uffizi Gallery",
    userName: "userD",
    thumbUrl: commons("Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg", 1000),
    fullUrl: commons("Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg", 2500),
    tags: ["Early Renaissance", "Mythology"],
  },
  {
    id: "classic-5",
    title: "The Creation of Adam",
    artist: "Michelangelo",
    year: "c. 1511–1512",
    museum: "Sistine Chapel",
    userName: "userE",
    thumbUrl: commons("Michelangelo_-_Creation_of_Adam_(cropped).jpg", 1000),
    fullUrl: commons("Michelangelo_-_Creation_of_Adam_(cropped).jpg", 2500),
    tags: ["High Renaissance", "Fresco"],
  },
  {
    id: "classic-6",
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    year: "c. 1665",
    museum: "Mauritshuis",
    userName: "userF",
    thumbUrl: commons("Johannes_Vermeer_(1632-1675)_-_The_Girl_With_The_Pearl_Earring_(1665).jpg", 800),
    fullUrl: commons("Johannes_Vermeer_(1632-1675)_-_The_Girl_With_The_Pearl_Earring_(1665).jpg", 2000),
    tags: ["Baroque", "Portrait"],
  },
  {
    id: "classic-7",
    title: "Las Meninas",
    artist: "Diego Velázquez",
    year: "1656",
    museum: "Museo del Prado",
    userName: "userG",
    thumbUrl: commons("Las_Meninas,_by_Diego_Velázquez,_from_Prado_in_Google_Earth.jpg", 1000),
    fullUrl: commons("Las_Meninas,_by_Diego_Velázquez,_from_Prado_in_Google_Earth.jpg", 2500),
    tags: ["Baroque", "Court Painting"],
  },
  {
    id: "classic-8",
    title: "The Night Watch",
    artist: "Rembrandt",
    year: "1642",
    museum: "Rijksmuseum",
    userName: "userH",
    // classic-8
    thumbUrl: commons("The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg", 1000),
    fullUrl: commons("The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg", 2500),

    tags: ["Dutch Golden Age", "Group Portrait"],
  },
  {
    id: "classic-9",
    title: "Liberty Leading the People",
    artist: "Eugène Delacroix",
    year: "1830",
    museum: "Musée du Louvre",
    userName: "userI",
    thumbUrl: commons("Eugène_Delacroix_-_Le_28_Juillet._La_Liberté_guidant_le_peuple.jpg", 1000),
    fullUrl: commons("Eugène_Delacroix_-_Le_28_Juillet._La_Liberté_guidant_le_peuple.jpg", 2500),
    tags: ["Romanticism", "History Painting"],
  },
  {
    id: "classic-10",
    title: "The Arnolfini Portrait",
    artist: "Jan van Eyck",
    year: "1434",
    museum: "The National Gallery",
    userName: "userJ",
    thumbUrl: commons("Van_Eyck_-_Arnolfini_Portrait.jpg", 900),
    fullUrl: commons("Van_Eyck_-_Arnolfini_Portrait.jpg", 2200),
    tags: ["Northern Renaissance", "Portrait"],
  },
];

// 2. 인덱스 순환 함수 (이전/다음 버튼용)
export const clampIndex = (index, total) => {
  if (index < 0) return total - 1;
  if (index >= total) return 0;
  return index;
};

// 3. ID로 인덱스 찾기 함수 (필수)
export const getPhotoIndexById = (id) => {
  return PHOTOS.findIndex((p) => p.id === id);
};