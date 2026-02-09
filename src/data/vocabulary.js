/**
 * 小学英语词库
 * 按年级和主题分类
 */

export const vocabulary = {
  grade1: {
    name: '一年级',
    words: [
      { id: 'g1_001', word: 'apple', meaning: '苹果', phonetic: '/ˈæpl/', example: 'I eat an apple.' },
      { id: 'g1_002', word: 'book', meaning: '书', phonetic: '/bʊk/', example: 'This is my book.' },
      { id: 'g1_003', word: 'cat', meaning: '猫', phonetic: '/kæt/', example: 'The cat is cute.' },
      { id: 'g1_004', word: 'dog', meaning: '狗', phonetic: '/dɒɡ/', example: 'I have a dog.' },
      { id: 'g1_005', word: 'red', meaning: '红色', phonetic: '/red/', example: 'The apple is red.' },
      { id: 'g1_006', word: 'blue', meaning: '蓝色', phonetic: '/bluː/', example: 'The sky is blue.' },
      { id: 'g1_007', word: 'one', meaning: '一', phonetic: '/wʌn/', example: 'I have one pen.' },
      { id: 'g1_008', word: 'two', meaning: '二', phonetic: '/tuː/', example: 'Two cats are playing.' },
      { id: 'g1_009', word: 'sun', meaning: '太阳', phonetic: '/sʌn/', example: 'The sun is bright.' },
      { id: 'g1_010', word: 'moon', meaning: '月亮', phonetic: '/muːn/', example: 'The moon is round.' },
    ]
  },
  grade2: {
    name: '二年级',
    words: [
      { id: 'g2_001', word: 'school', meaning: '学校', phonetic: '/skuːl/', example: 'I go to school.' },
      { id: 'g2_002', word: 'teacher', meaning: '老师', phonetic: '/ˈtiːtʃə(r)/', example: 'My teacher is nice.' },
      { id: 'g2_003', word: 'friend', meaning: '朋友', phonetic: '/frend/', example: 'Tom is my friend.' },
      { id: 'g2_004', word: 'happy', meaning: '开心的', phonetic: '/ˈhæpi/', example: 'I am happy today.' },
      { id: 'g2_005', word: 'family', meaning: '家庭', phonetic: '/ˈfæməli/', example: 'I love my family.' },
      { id: 'g2_006', word: 'water', meaning: '水', phonetic: '/ˈwɔːtə(r)/', example: 'Drink some water.' },
      { id: 'g2_007', word: 'food', meaning: '食物', phonetic: '/fuːd/', example: 'This food is good.' },
      { id: 'g2_008', word: 'big', meaning: '大的', phonetic: '/bɪɡ/', example: 'The elephant is big.' },
      { id: 'g2_009', word: 'small', meaning: '小的', phonetic: '/smɔːl/', example: 'The mouse is small.' },
      { id: 'g2_010', word: 'play', meaning: '玩', phonetic: '/pleɪ/', example: 'Let\'s play together.' },
    ]
  },
  grade3: {
    name: '三年级',
    words: [
      { id: 'g3_001', word: 'beautiful', meaning: '美丽的', phonetic: '/ˈbjuːtɪfl/', example: 'The flower is beautiful.' },
      { id: 'g3_002', word: 'favorite', meaning: '最喜欢的', phonetic: '/ˈfeɪvərɪt/', example: 'Red is my favorite color.' },
      { id: 'g3_003', word: 'subject', meaning: '科目', phonetic: '/ˈsʌbdʒɪkt/', example: 'Math is my favorite subject.' },
      { id: 'g3_004', word: 'homework', meaning: '家庭作业', phonetic: '/ˈhəʊmwɜːk/', example: 'I finish my homework.' },
      { id: 'g3_005', word: 'weekend', meaning: '周末', phonetic: '/ˌwiːkˈend/', example: 'I play on the weekend.' },
      { id: 'g3_006', word: 'weather', meaning: '天气', phonetic: '/ˈweðə(r)/', example: 'The weather is nice.' },
      { id: 'g3_007', word: 'season', meaning: '季节', phonetic: '/ˈsiːzn/', example: 'Spring is a warm season.' },
      { id: 'g3_008', word: 'animal', meaning: '动物', phonetic: '/ˈænɪml/', example: 'The zoo has many animals.' },
      { id: 'g3_009', word: 'country', meaning: '国家', phonetic: '/ˈkʌntri/', example: 'China is a big country.' },
      { id: 'g3_010', word: 'language', meaning: '语言', phonetic: '/ˈlæŋɡwɪdʒ/', example: 'English is a language.' },
    ]
  }
}

/**
 * 根据ID获取单词
 */
export function getWordById(id) {
  for (const grade of Object.values(vocabulary)) {
    const word = grade.words.find(w => w.id === id)
    if (word) return word
  }
  return null
}

/**
 * 获取所有单词
 */
export function getAllWords() {
  const all = []
  for (const grade of Object.values(vocabulary)) {
    all.push(...grade.words)
  }
  return all
}
