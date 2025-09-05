// 랜덤번호 지정
// 유저가 번호를 입력한다. 그리고 go 라는 버튼을 누름
// 만약에 유저가 랜덤번호를 맞추면, 맞췄다고 피드백
// 랜덤번호가 < 유저번호 : 다운
// 랜덤번호가 > 유저번호 : 업
// rest버튼을 누르면 게임이 리셋된다
// 5번의 기회를 다 쓰면 게임이 끝난다 (더이상 입력불가)
// 유저가 1~100 범위 밖에 숫자를 입력하면 알려주고, 기회를 깍지 않는다
// 유저가 이미 입력한 숫자를 또 입력하면 알려주고, 기회를 깍지 않는다

let playBtn = document.getElementById("play-button");
playBtn.addEventListener("click", play);

let userInput = document.getElementById("user-Input");

let resultArea = document.getElementById("result");

// 랜덤번호 지정
let computerNum = 0 ;
function pickRandomNum(){
  // Math.random() : 0~1 사이 랜덤한 숫자 뽑기 (1은 뽑지 않기 때문에 마지막에 +1)
  // Math.floor() : 정수만 반환
  computerNum = Math.floor(Math.random()*100)+1;
  console.log(computerNum);
}
pickRandomNum();

// 시작 버튼
function play(){
  // console.log("시작");
  let userValue = userInput.value;
  if(userValue < computerNum){
    resultArea.textContent = "UP";
  }else if(userValue > computerNum){
    resultArea.textContent = "DOWN";
  }else resultArea.textContent = "정답";
}

