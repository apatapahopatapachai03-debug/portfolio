
            'use strict';

// ↓↓カード1-13の数字を作る自作関数
function card_Numbers_Make() {
    let i =0;
    let cards=[];
    while(i < 13){
    cards.push(i+1);
    i++;
    }
    return cards;
}
// ↓↓1-13の数字を配列に簡単バージョン
// const card_Number = Array.from({ length: 13 }, (_, i) => i + 1);


// image_page、put_cards_page共通部分-トランプの配列 //
const card_Mark = ["spade", "heart", "diamond", "club"];
const card_Number = card_Numbers_Make();

// 二ページだけ画像プリロード
if (document.getElementById('image_page') || document.getElementById('put_cards_page')) {

   // プリロード用画像配列作成
    const images = [];
    for (let a = 0; a < card_Mark.length; a++){
        for (let b = 1; b <= card_Number.length; b++){
            const mark = card_Mark[a];
            const numStrPre = String(b).padStart(2, "0");
            const preLoadimgpath = `card_${mark}_${numStrPre}.png`;
            images.push(preLoadimgpath);
        }
    }
    console.log(images);
    // プリロード実行
    for (let j = 0; j < images.length; j++){
        const preImg = new Image();
        preImg.src = `img/Img_cardDeck/${images[j]}`;
    }
    const preBackimg = new Image();
    preBackimg.src = `img/Img_cardDeck/card_back.png`; // 裏面画像もプリロード
    const preJokerimg = new Image();
    preJokerimg.src = `img/Img_cardDeck/card_joker.png`; // ジョーカー画像もプリロード
    console.log("プリロード完了");
}

// ↓-----------簡潔＆関数バージョン-----------↓
// // ===== 共通定数・関数 =====
// const card_Mark = ['spade', 'heart', 'diamond', 'club'];
// 1-13配列作成関数↓
// function card_Numbers_Make() {
//     return Array.from({ length: 13 }, (_, i) => i + 1);
// }
// プリロード実行関数↓
// function preloadImages(fileList) {
//     fileList.forEach(file => {
//         const img = new Image();
//         img.src = `img/Img_cardDeck/${file}`;
//     });
// }

// // ===== 共通プリロード =====
// const cardNumbers = card_Numbers_Make();
// const cardImages = [];

// for (const mark of card_Mark) {
//     for (const num of cardNumbers) {
//         cardImages.push(
//             `card_${mark}_${String(num).padStart(2, '0')}.png`
//         );
//     }
// }

// preloadImages(cardImages);
// preloadImages(['card_back.png']);

// // ===== ページ別単体処理 =====
// if (document.getElementById('top_page')) {
//     console.log('topページ初期化');
        //～処理の内容をここに書く～//
// }

// if (document.getElementById('game_page')) {
//     console.log('gameページ初期化');
        //～処理の内容をここに書く～//
// }
// 簡潔・関数バージョンここまで↑-----------↑




// ↓他のページには存在しない要素(htmlのタグ)を指定している処理が
// あるため、初めに該当処理を実行するかを対象の要素が存在しているか
// チェックし、存在しているときのみ実行するためifで条件を指定している↓
const image_page = document.getElementById('image_page');
if (image_page){

// ランダムに1枚選ぶ
const mark = card_Mark[Math.floor(Math.random() * card_Mark.length)];
const number = card_Number[Math.floor(Math.random() * card_Number.length)];

// 数字を2桁にする（例：8 → "08"）
const numStr = String(number).padStart(2, "0");

// ファイル名を組み立てる
const fileName = `card_${mark}_${numStr}.png`;

// 画像タグを作成
const img = document.createElement("img");
console.log(img.src);

img.src = `img/Img_cardDeck/${fileName}`;   // ←フォルダ名は環境に合わせて変更
console.log(img);
// HTMLに追加
document.getElementById("card-area").appendChild(img);

// ↓imgタグのファイルパス部分を上書きする版
// document.getElementById("aaa").src = img.src;
}

if(document.getElementById("put_cards_page")){

const pokerHand = [
{name: "ワンペア", cards:[1,1,3,5,7], description: "同じ数字のペア１組"},
{name: "ツーペア", cards:[1,1,2,2,3], description: "同じ数字のペア２組"},
{name: "スリーカード", cards:[1,1,1,5,7], description: "同じ数字３枚"},
{name: "ストレート", cards:[1,2,3,4,5], description: "５枚の連続する数字"},
{name: "フラッシュ", cards:[1,3,5,7,10], description: "すべて同じマーク"},
{name: "フルハウス", cards:[1,1,1,3,3], description: "スリーカード＋ワンペア"},
{name: "フォーカード", cards:[1,1,1,1,3], description: "同じ数字４枚"},
{name: "ストレートフラッシュ", cards:[1,2,3,4,5], description: "すべて同じマークで連続する数字５枚"},
{name: "ロイヤルフラッシュ", cards:[1,10,"J","Q","K"], description: "すべて同じマークでA,K,Q,J,10"},
{name: "ブタ", cards:[1,5,7,"J","Q"], description: "役なし"}
];
const randomIndex = Math.floor(Math.random()* pokerHand.length);
const selectedHand = pokerHand[randomIndex];

console.log(pokerHand[0].description);
if(randomIndex < 5) {
    document.getElementById("handInfo").textContent =`役の説明： この役は ${pokerHand[0].description} で成立します`;
}














// onePair
// twoPair
// threeCard
// straight
// flush
// fullHouse
// fourCard
// straightFlush
// royalFlush
// noPair

}









///↓↓↓テーブルページ↓↓↓///
// tbodyタグを探し、存在していれば九九表を作成する
// tbodyタグが存在しない場合、tbodyはnullとなるため、if文の条件はfalseとなり、
// if文処理は実行されない
if (document.querySelector('tbody')) {
    
    for(let o=1; o <= 9; o++ ){
        let row = `<tr><td>${o}</td>`;
            
        for(let i=1; i <= 9; i++) {
            row += `<td>${o * i}</td>`;
        }

        row += "</tr>"
        // ↓行の挿入
        document.querySelector('tbody').insertAdjacentHTML('beforeend', row);
    }
}
// テーブルページ↑ここまで
    

// テーマ・クッキーここから
// ===== 設定 =====
const THEMES = ['normal', 'light', 'dark'];
const DEFAULT_THEME = 'normal';
const COOKIE_NAME = 'theme';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30日

// ===== Cookie取得 =====
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

// ===== Cookie保存 =====
function setCookie(name, value) {
  document.cookie =
    `${name}=${encodeURIComponent(value)}; max-age=${COOKIE_MAX_AGE}; path=/`;
}

// ===== テーマ適用 =====
function applyTheme(theme) {
  const body = document.body;

  THEMES.forEach(t => {
    body.classList.remove(`theme-${t}`);
  });

  body.classList.add(`theme-${theme}`);
}

// ===== 初期処理 =====
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = getCookie(COOKIE_NAME);
  const theme = THEMES.includes(savedTheme) ? savedTheme : DEFAULT_THEME;

  applyTheme(theme);

  // index.html に select がある場合のみ
  const select = document.getElementById('themeSelect');
  if (select) {
    select.value = theme;

    select.addEventListener('change', () => {
      const selectedTheme = select.value;
      applyTheme(selectedTheme);
      setCookie(COOKIE_NAME, selectedTheme);
    });
  }
});
// テーマ・クッキーここまで


// トップページ
const top_page = document.getElementById('top_page');
if (top_page){


    // 現在の日時を取得
    const now = new Date();
    console.log(now);
    // フォーマットを指定して表示
    const formattedDate = now.getFullYear() + '年' +
        String(now.getMonth() + 1).padStart(2, '0') + '月' +
        String(now.getDate()).padStart(2, '0') + '日 ' +
        String(now.getHours()).padStart(2, '0') + '時' +
        String(now.getMinutes()).padStart(2, '0') + '分' +
        String(now.getSeconds()).padStart(2, '0') + '秒';
    document.getElementById('current_datetime').textContent = formattedDate;

    // 時間帯によってメッセージ＆背景色を変更
    // ※↓↓背景テーマ切り替えシステム追加のため背景色だけ無効化↓↓
    let hour = now.getHours();
    let color;
    const p = document.querySelector('.greeting');
    if(hour < 10){
        // top_page.style.backgroundColor = '#19d2ef'; // レモン色 
        p.textContent = 'Good morning!';
        p.style.color = '#1ac225'; // 文字色を#1ac225に変更
    } else if(hour < 12 ){
        // top_page.style.backgroundColor = '#6988f9'; // ライトイエロー
        p.textContent = 'Good noon!';
        p.style.color = '#f3b90a';
    } else if(hour < 15 ){
        // top_page.style.backgroundColor = '#e49a23'; // ライトグレー
        p.textContent = 'Good afternoon!';
        p.style.color = '#cfe40d';
    } else if(hour <= 23 ){
        // top_page.style.backgroundColor = '#2c3a67'; // ネイビーブルー
        p.textContent = 'Good night!';
        p.style.color = '#121111';
    }


}