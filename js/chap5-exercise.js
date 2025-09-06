"use strict";

// Q1. Promiseの作成と利用
// const delayMessage = (mSeconds) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (mSeconds >= 0) {
//         resolve(`${mSeconds} ms 待機しました`);
//       } else {
//         reject(new Error("負の時間は待機できません"));
//       }
//     }, mSeconds);
//   });
// };

// delayMessage(1500)
//   .then((successMessage) => {
//     console.log(successMessage);
//   })
//   .catch((errorMessage) => {
//     console.log(successMessage);
//   });

// delayMessage(-100)
//   .then((successMessage) => {
//     console.log(successMessage);
//   })
//   .catch((errorMessage) => {
//     console.error(errorMessage.message);
//   });

const delayMessage = (milliseconds) => {
  return new Promise((resolve, reject) => {
    if (milliseconds < 0) {
      // 負の数が渡されたら、即座に失敗させる
      reject(new Error("負の時間は待機できません"));
      return; // rejectを呼び出した後は処理を終了
    }
    // 指定された時間だけ待機
    setTimeout(() => {
      // 時間が来たら成功させる
      resolve(`${milliseconds}ミリ秒待機しました！`);
    }, milliseconds);
  });
};

// 成功するケース
delayMessage(1500)
  .then((message) => console.log("成功:", message))
  .catch((error) => console.error("失敗:", error.message));

// 失敗するケース
delayMessage(-100)
  .then((message) => console.log("成功:", message))
  .catch((error) => console.error("失敗:", error.message));

console.log("---");

// Q2. async/awaitとfetchを使ったデータ表示
const fetchTodo = async () => {
  const API_URL = "https://jsonplaceholder.typicode.com/todos/5";
  console.log("Todoデータの取得を開始します...");
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`サーバーエラーが発生しました: ${response.status}`);
    }
    const todo = await response.json();
    console.log(`取得したTodoタイトル: ${todo.title}`);
  } catch (error) {
    console.error("データを取得できませんでした: ", error.message);
  }
};

fetchTodo();

// 解答例
// const fetchTodo = async () => {
//   const API_URL = "https://jsonplaceholder.typicode.com/todos/5";
//   console.log("ToDoデータの取得を開始します...");
//   try {
//     const response = await fetch(API_URL);

//     // response.ok はHTTPステータスコードが200番台(成功)かどうかを示すBoolean
//     if (!response.ok) {
//       // 200番台以外のステータスコードが返ってきた場合、エラーを投げる
//       throw new Error(`サーバーエラーが発生しました: ${response.status}`);
//     }

//     const todo = await response.json();

//     console.log(`取得したToDoタイトル: ${todo.title}`);
//   } catch (error) {
//     console.error("データの取得に失敗しました:", error.message);
//   }
// };

// fetchTodo();
