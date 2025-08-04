const key = 'wrong_words'
function getWrong() {
  return wx.getStorageSync(key) || []
}
function addWrong(word) {
  const list = getWrong()
  if (!list.find(item => item.en === word.en)) {
    list.push(word)
    wx.setStorageSync(key, list)
  }
}
module.exports = { getWrong, addWrong }