const STRINGS = {
  en: {
    soundOn: 'Turn sound on', soundOff: 'Turn sound off',
    guide: 'How to explore', guideStart: 'Start exploring',
    guideSpinTitle: 'Spin your globe', guideSpinText: 'Drag to turn it. Scroll or pinch to zoom.',
    guideAddTitle: 'Add a place', guideAddText: 'Add photos, search for a city, or click on land.',
    guideOpenTitle: 'Open a memory', guideOpenText: 'Click a landmark to see its photos and write notes.',
    guideFindTitle: 'Find a place you’ve been', guideFindText: 'Search, and its landmark lights up on the globe.',
    signUp: 'Sign up', logIn: 'Log in', logOut: 'Log out', account: 'Account', username: 'Username', password: 'Password',
    showPassword: 'Show password', passwordRule: 'Use at least 8 characters.', haveAccount: 'Already have an account? Log in',
    needAccount: 'New here? Sign up', asGuest: 'Look around without an account', signedInAs: n => `Signed in as ${n}`, welcome: n => `Welcome, ${n}!`, loggedOut: 'You are logged out.',
    demoAccount: 'Demo account: it works in this browser only and does not sync to other computers yet. Please don’t use a real password.',
    badUsername: 'Use 2–20 letters, numbers, - or _ for your username.', shortPassword: 'Your password needs at least 8 characters.',
    usernameTaken: 'That username is taken.', wrongLogin: 'That username or password is not right.',
    tagline: ['A PERSONAL', 'TRAVEL JOURNAL'], addPhotos: 'Add photos', myPlaces: 'My places', findPlace: 'Find a place you’ve been',
    noPlaces: 'No places yet. Add your first one!', noPlaceMatch: 'Not on your globe yet.', language: '中文', backup: 'Backup',
    search: 'Add a place', sample: 'Try a sample trip', searchTitle: 'Add a place', searchHint: 'Search for a city or town',
    noResults: 'No match. Try the nearest bigger city.', album: 'TRAVEL ALBUM', photos: n => `${n} photo${n === 1 ? '' : 's'}`,
    note: 'About this place', noteHint: 'Write a few words about this trip…', upload: 'Add photos from this device', uploadHint: 'or drop them here',
    removePlace: 'Remove this place', confirmPlace: n => `Remove ${n} and all of its photos?`, removePhoto: 'Remove photo',
    confirmPhoto: 'Remove this photo?', caption: 'Write a caption…', addHere: n => `Add ${n}`, review: 'Check the locations',
    reviewText: 'Locations come from your photos. Change any that look wrong.', unknown: 'No location found', choose: 'Choose place',
    change: 'Change', save: 'Add to my globe', skipped: n => `${n} photo(s) without a place were not added.`,
    saved: n => `${n} photo(s) added`, reading: (i, n) => `Reading photo ${i} of ${n}…`,
    unreadable: n => `${n} file(s) couldn’t be opened. For iPhone HEIC photos, use Safari or export as JPEG.`,
    saveFailed: 'Couldn’t save. Your browser storage may be full or blocked.', export: 'Download backup', import: 'Restore a backup',
    clearSample: 'Remove sample places', imported: 'Backup restored', importFailed: 'That file isn’t a Brick Atlas backup.',
    privacy: 'Your photos stay in this browser. Only city-search text is sent to a public place-name service.',
    close: 'Close', prev: 'Previous photo', next: 'Next photo',
  },
  zh: {
    soundOn: '打开声音', soundOff: '关闭声音',
    guide: '怎么玩', guideStart: '开始探索',
    guideSpinTitle: '转动地球', guideSpinText: '拖动旋转，滚轮或双指缩放。',
    guideAddTitle: '添加地点', guideAddText: '上传照片、搜索城市，或直接点击陆地。',
    guideOpenTitle: '打开回忆', guideOpenText: '点击地标，看照片、写笔记。',
    guideFindTitle: '找到去过的地方', guideFindText: '搜索后，它的地标会在地球上亮起来。',
    signUp: '注册', logIn: '登录', logOut: '退出登录', account: '账号', username: '用户名', password: '密码',
    showPassword: '显示密码', passwordRule: '至少 8 个字符。', haveAccount: '已有账号？去登录',
    needAccount: '还没有账号？去注册', asGuest: '先不注册，随便看看', signedInAs: n => `已登录：${n}`, welcome: n => `欢迎，${n}！`, loggedOut: '已退出登录。',
    demoAccount: '演示账号：只在这个浏览器里有效，还不能同步到其他电脑。请不要使用真实密码。',
    badUsername: '用户名请用 2–20 个文字、数字、- 或 _。', shortPassword: '密码至少需要 8 个字符。',
    usernameTaken: '这个用户名已经有人用了。', wrongLogin: '用户名或密码不正确。',
    tagline: ['我的私人', '旅行手账'], addPhotos: '添加照片', myPlaces: '我的足迹', findPlace: '搜索去过的地方',
    noPlaces: '还没有地点，先添加一个吧！', noPlaceMatch: '你的地球上还没有这个地方。', language: 'EN', backup: '备份',
    search: '添加地点', sample: '看看示例旅程', searchTitle: '添加地点', searchHint: '搜索城市或小镇',
    noResults: '没有找到，试试附近的大城市（可用英文）。', album: '旅行相册', photos: n => `${n} 张照片`,
    note: '关于这个地方', noteHint: '写下这次旅行的回忆…', upload: '从本地上传照片', uploadHint: '或拖到这里',
    removePlace: '删除这个地点', confirmPlace: n => `删除 ${n} 和里面的所有照片？`, removePhoto: '删除照片',
    confirmPhoto: '删除这张照片？', caption: '写一句说明…', addHere: n => `添加 ${n}`, review: '确认拍摄地点',
    reviewText: '地点是从照片信息里读取的，不对可以修改。', unknown: '未找到位置信息', choose: '选择地点',
    change: '修改', save: '放到我的地球上', skipped: n => `${n} 张没有选择地点的照片未添加。`,
    saved: n => `已添加 ${n} 张照片`, reading: (i, n) => `正在读取第 ${i} / ${n} 张…`,
    unreadable: n => `${n} 个文件无法打开。iPhone 的 HEIC 照片请用 Safari，或先导出为 JPEG。`,
    saveFailed: '保存失败，浏览器存储空间可能已满或被禁用。', export: '下载备份', import: '恢复备份',
    clearSample: '删除示例地点', imported: '备份已恢复', importFailed: '这不是 Brick Atlas 的备份文件。',
    privacy: '照片只保存在你的浏览器里，只有城市搜索文字会发送给公共地名服务。',
    close: '关闭', prev: '上一张', next: '下一张',
  },
};

let lang = 'en';
try { lang = localStorage.getItem('lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en'); } catch { /* storage blocked */ }

export const getLang = () => lang;
export const t = (key, ...args) => {
  const value = STRINGS[lang][key];
  return typeof value === 'function' ? value(...args) : value;
};
export function toggleLang() {
  lang = lang === 'en' ? 'zh' : 'en';
  try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
}
export const placeName = p => (lang === 'zh' && p.zh) || p.name;
export function countryName(cc) {
  try { return new Intl.DisplayNames([lang], { type: 'region' }).of(cc); } catch { return cc || ''; }
}
