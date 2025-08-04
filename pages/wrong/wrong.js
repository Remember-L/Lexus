const storage = require('../../utils/storage')
Page({
  data: { wrongList: [] },
  onShow() {
    this.setData({ wrongList: storage.getWrong() })
  }
})