// import start
import ChildComponent from "./ChildComponent"
import './App.css'
import { useState } from "react";

// component start
// component 一定要大寫
function MyComponent() {
  return (
    <>
      <h3>你好</h3>
    </>
  )
}

// parent start
function App() {
  // js start
  const text = 'hello felicia';
  // useState是用來建立響應式狀態的工具 就像vue的ref
  // 只要useState內容有更新就會自動觸發更新渲染html
  // 陣列中的第一個值是代表內容 後面第二個是代表取用值的函式
  const [clicks, setClicks] = useState(0);
  // 可以在這裡寫回調函數
  const handleClick = (e) => {
    console.log(e);
    // 要用函式寫法
    setClicks(clicks + 1);
  };

  // array使用
  const listArray = [
    { item: '11' },
    { item: '22' },
    { item: '33' },
  ];

  // filter使用
  const filterArray = listArray.filter((i) => {
    if (i.item !== '22') {
      return true;
    }
  });

  // if else start
  const ifSet = true;
  let content;
  if (ifSet) {
    content = <h1>true11</h1>;
  } else {
    content = <h1>false11</h1>;
  };
  // html start
  // return 一定要有括號
  return (
    <>
      {/* 空元素如 input 一定要加上/ */}
      <input type='text' placeholder={text} />

      {/* class一定要成className 因為是jsx */}
      <h1 className="h1-tag" >{text}</h1>

      {/* style要寫在jsx裡面要加上{{}}雙刮號 裡面的屬性寫法也要改成駝峰 */}
      <div style={{ backgroundColor: 'red' }}>hello world</div>

      {/* click點擊事件寫成onClick={function()} */}
      <button onClick={function () { alert("hello") }}>click</button>

      {/* onClick也可以直接包一個回調函數 記住不能加()因為瀏覽器會直接執行*/}
      <button onClick={handleClick}>點擊次數:{clicks}</button>

      {/* 有兩種寫法一個是{return} 另一個是直接加() */}
      {/* - 小括號 () 表示這個函式會直接回傳裡面的內容（這裡是 JSX） */}
      <div>
        {listArray.map((i, index) => (
          // 記得一定要加上key
          <div key={index + 'array1'}>{i.item}</div>
        ))}
      </div>
      {/* - 大括號 {} 表示寫一個完整的函式主體 */}
      <div>
        {filterArray.map((i, index) => {
          return <div key={index + 'array2'}>{i.item}</div>
        })}
      </div>

      {/* if start  */}
      <div className={'notice' + `${ifSet ? '_true' : '_false'}`}>
        {/* 三源運算子 */}
        {ifSet ? <h1>true</h1> : <h1>false</h1>}
        {/* && 左邊是true 則右邊成立  */}
        {/* && 左邊是false 則右邊不成立 會自動把undefined 忽略  */}
        {ifSet && <h1>true22</h1>}
      </div>
      <div>
        {content}
      </div>

      {/* component */}
      <div><MyComponent /></div>
      {/* props start */}
      <div><ChildComponent a="hello world22" b="我是肥寶" c={() => { console.log(123) }} /></div>
    </>
  )
}

export default App
