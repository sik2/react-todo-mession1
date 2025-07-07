import App from "./App.js";

const $root = document.getElementById("root");
// 이 코드는 HTML 문서에서 id="root"인 요소(예: <div id="root">)를 찾아서
//  $root라는 변수에 저장
// getElementById는 헷갈리지 않기 위해 변수 앞에 $를 붙임
new App({ $target: $root });
// App 컴포넌트를 사용하여 $root에 렌더링
