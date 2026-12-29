Page({
  data: {},
  openTool: function (e) {
    const tab = e.currentTarget.dataset.tab;
    const app = getApp();
    const url = `${app.globalData.h5Url}?tab=${tab}`;
    wx.navigateTo({
      url: `/pages/webview/webview?url=${encodeURIComponent(url)}`
    });
  },
  onShareAppMessage: function () {
    return {
      title: "家长减负作业盒：免费生成人教版字帖、口算100题与报听写！",
      path: "/pages/index/index"
    };
  }
});
