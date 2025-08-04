const words = require('../../data/words')
const storage = require('../../utils/storage')
Page({
  data: { current: {}, input: '', correct: 0, wrong: 0, feedback: '' },
  onLoad() { this.nextWord() },
  nextWord() {
    const i = Math.floor(Math.random() * words.length)
    this.setData({ current: words[i], input: '', feedback: '' })
  },
  onInput(e) { this.setData({ input: e.detail.value }) },
  submit() {
    const user = this.data.input.trim().toLowerCase()
    const correct = this.data.current.en.toLowerCase()
    if (user === correct) {
      this.setData({ correct: this.data.correct + 1, feedback: '✅ Correct!' })
    } else {
      this.setData({ wrong: this.data.wrong + 1, feedback: `❌ Wrong! ${correct}` })
      storage.addWrong(this.data.current)
    }
    setTimeout(() => this.nextWord(), 1000)
  }
})