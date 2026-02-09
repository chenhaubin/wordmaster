/**
 * 语音合成工具
 */

const synth = window.speechSynthesis

/**
 * 朗读单词
 * @param {string} text - 要朗读的文本
 * @param {string} lang - 语言代码 (默认美式英语)
 */
export function speak(text, lang = 'en-US') {
  if (!synth) {
    console.warn('浏览器不支持语音合成')
    return
  }
  
  // 取消之前的朗读
  synth.cancel()
  
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.rate = 0.8  // 慢一点，适合儿童
  utterance.pitch = 1.1 // 稍高的音调，更友好
  
  synth.speak(utterance)
}

/**
 * 获取可用语音列表
 */
export function getVoices() {
  return synth?.getVoices() || []
}
