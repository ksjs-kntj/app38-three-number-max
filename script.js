/*---- DOM参照 ---------------------------*/
const htmlAEl = document.getElementById('a');
const htmlBEl = document.getElementById('b');
const htmlCEl = document.getElementById('c');
const btnEl = document.getElementById('btn');
const resultEl = document.getElementById('result');


/*---- 入力チェック(準備) ---------------------------*/
const inputCheckFunc = (textAValue, textBValue, textCValue) => {
  // 文字を数値に変換
  const numAValue = Number(textAValue);
  const numBValue = Number(textBValue);
  const numCValue = Number(textCValue);

  // それぞれが有限な数値かチェック
  const isValidAFlag = Number.isFinite(numAValue);
  const isValidBFlag = Number.isFinite(numBValue);
  const isValidCFlag = Number.isFinite(numCValue);

  // 3つともOKなら true を返す
  const isValidInputFlag = isValidAFlag && isValidBFlag && isValidCFlag;
  return isValidInputFlag;
};


/*---- メイン処理 ---------------------------*/
const maxValueFunc = () => {
  // 1) 入力取得
  const textAValue = htmlAEl.value;
  const textBValue = htmlBEl.value;
  const textCValue = htmlCEl.value;

  // 2) 入力チェック（不正ならメッセージ表示して return）
  const isValidInputFlag = inputCheckFunc(textAValue, textBValue, textCValue);
  if (!isValidInputFlag) {
    resultEl.textContent = "⚠️ 3つとも「数値」を入力してください";
    return;
  }

  // 3) 数値化
  const numAValue = Number(textAValue);
  const numBValue = Number(textBValue);
  const numCValue = Number(textCValue);

  // 4) 判定（最大値の決定）
  let maxValue = numAValue;

  if (maxValue < numBValue) {
    maxValue = numBValue;
  }

  if (maxValue < numCValue) {
    maxValue = numCValue;
  }

  // 5) 表示
  resultEl.textContent = `最大値: ${maxValue}`;
};


/*---- クリックイベント ---------------------------*/
btnEl.addEventListener('click', () => {
  maxValueFunc();
});

/*
[自分で定義した関数]
inputCheckFunc => 入力チェックする関数
maxNumFunc => 最大値を判定する関数
maxValueFunc => 最大値をする関数

[判定]
isValidAFlag => 有限な数字かチェック：A
isValidBFlag
isValidCFlag
isValidInputFlag => 3つとも有効な数値か

[処理の途中でだけ使う定数]
textAValue => テキスト化：A
textBValue
textCValue
numAValue => 数値化：A
numBValue
numCValue
maxValue => 最大値(仮定から確定)

[DOM要素]HTML要素そのもの（document.getElementById で取得）
htmlAEl => HTML要素を抽出：A
htmlBEl
htmlCEl
btnEl => 最大値ボタン
resultEl => 結果
*/
