window.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('camera');
  const canvas = document.getElementById('photo');
  const context = canvas.getContext('2d');
  const snapBtn = document.getElementById('snap');
  const downloadLink = document.getElementById('download');
  const filterSelect = document.getElementById('filter');

  // 啟動相機
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      video.srcObject = stream;
    })
    .catch(err => {
      console.error('無法存取相機：', err);
      alert('請允許使用相機！');
    });

  // 拍照
  snapBtn.addEventListener('click', () => {
    // 設定濾鏡
    context.filter = filterSelect.value;

    // 畫影像到 canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // 加上簡單邊框（可換成圖片貼紙）
    context.lineWidth = 10;
    context.strokeStyle = 'pink';
    context.strokeRect(0, 0, canvas.width, canvas.height);

    // 更新下載連結
    downloadLink.href = canvas.toDataURL('image/png');
  });
});
