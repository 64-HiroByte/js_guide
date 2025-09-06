"use strict";

console.log("chap5.jsが読み込まれました！");

// 同期処理と非同期処理
console.log("1. 処理を開始しました");

// 2秒（2000ミリ秒）後に実行される非同期処理をセット
setTimeout(() => {
  console.log("3. 2秒経過しました（非同期処理）");
}, 2000);

console.log("2. 処理を終了しました");

// --- コールバック地獄の例 ---
console.log("コールバック地獄の開始...");
setTimeout(() => {
  console.log("A: 1秒経過");
  setTimeout(() => {
    console.log("B: さらに1秒経過");
    setTimeout(() => {
      console.log("C: さらに1経過");
      console.log("...処理完了");
    }, 1000);
  }, 1000);
}, 1000);

// --- Promise を使った非同期処理 ---
// 1秒後に成功または失敗する非同期処理をシュミレートする関数を定義
// この関数は 「Promiseオブジェクト」を返す
const wait = (seconds) => {
  return new Promise((resolve, reject) => {
    // resolve: 処理が成功した時に呼び出す関数
    // reject: 処理が失敗した時に呼び出す関数

    const isSuccess = Math.random() > 0.3;

    setTimeout(() => {
      if (false) {
        // 成功した場合、resolveを呼び出して結果を返す
        // これにより Promise は fulfilled 状態になる
        resolve(`${seconds}秒経ちました！（成功）`);
      } else {
        // 失敗した場合、reject を呼び出してエラー情報を渡す
        // これにより Promise は rejeced 状態になる
        reject(new Error("エラーが発生しました（失敗）"));
      }
    }, seconds * 1000);
  });
};
console.log("--- Promiseの処理を開始 ---");

wait(5)
  .then((successMessage) => {
    // wait(5)の Promise が fulfilled になったら（resolveが呼ばれたら）、この処理が実行される
    console.log("then が実行されました");
    console.log(successMessage);
  })
  .catch((errorMessage) => {
    // wait(5)の Promise が rejected になったら(rejectが呼ばれたら）、この処理が実行される
    console.log("catch が実行されました");
    console.error(errorMessage.message);
  })
  .finally(() => {
    // 成功、失敗に関わらず必ず実行される
    console.log("finally が実行されました");
  });

// 実行したい処理を async関数として定義する
const execAsync = async () => {
  console.log("--- async/awaitの処理を開始 ---");
  try {
    const result = await wait(5);
    console.log(result);
  } catch (error) {
    console.log("catchブロックが実行されました");
    console.log(error.message);
  }
  console.log("execAsyncの処理が終了");
};

console.log("execAsync 呼び出し前");
execAsync();
console.log("execAsync 呼び出し後");

// fetch APIによるデータ取得
// Promiseチェーンで書く場合
fetch("https://dummyjson.com/users")
  .then((res) => res.json())
  .then(console.log); // ((data) => console.log(data)) と (console.log) は同じ意味

// async/await で書く場合（こちらが主流）
const fetchUsers = async () => {
  console.log("--- async/awaitで fetchを開始 ---");
  try {
    const response = await fetch("https://dummyjson.com/users");
    const users = await response.json();
    console.log("async/await で取得したユーザー一覧: ", users);
  } catch (error) {
    console.error("エラーが発生しました: ", error);
  }
};

fetchUsers();
