function Header({ $target }) {
  const $header = document.createElement("h1");
  $target.appendChild($header);

  this.state = "오늘 할일";

  this.setState = (nextState) => {
    this.state = nextState;
    // setState는 상태를 업데이트하는 메서드입니다.
    this.render();
  };

  this.render = () => {
    $header.textContent = this.state;
  };

  this.render();
}

export default Header;
