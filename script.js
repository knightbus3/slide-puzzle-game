let ch = new Array(17).fill(0);
let panel = new Array(16).fill(0);
let vacant = 0;
let index = 0;


window.onload = function() {
    document.getElementById("shuffle_btn").onclick = function() {
        on_click();
    };
    for(var i=1;i<=16;i++){
        let tile=this.document.getElementById("no"+i);
        tile.onclick=function(){
            panel_click(this);
        };
    }
};

//シャッフルボタンで数値をパネルに表示する
/*function on_click(){
    let btn_name=document.getElementById("shuffle_btn");
    let panel_name=document.getElementById("add_div");

    if(btn_name[0].name=="shuffle_btn"){
        for(var i=0;i<16;i++){
            ch[i]=0;
            ch[16]=0;
        }
    }
    for(var i=0;i<16;i++){
        do{
            j=Math.floor(Math.random()*16)+1;//1~16の乱数の発生
        }while(ch[j]!=0);
    }
    ch[j]=1;
    //乱数の数値をパネルに表示し、乱数を配列のpanel[i]=jに保存
    //乱数16のパネルに空白を表示し、空白部分のインデックス位置を保存

    div_no = "no"+(i+1);
    document.getElementById(div_no).innerHTML = ""+ j;

    panel[i]=j;

    if(panel[i]==16){
        document.getElementById(div_no).innerHTML="";//空白を表示
        panel[i]="";//配列16を空白で保存
        vacant=i;//空白部分のインデックス位置を保存
    }
}*/
function on_click(){
    let used = new Array(17).fill(false);
    for(let i=0;i<16;i++){
        let num;
        do{
            num = Math.floor(Math.random()*16)+1;
        }while(used[num]);
        used[num] = true;

        let div_no = "no"+(i+1);
        let tile = document.getElementById(div_no);

        if(num===16){
            tile.innerHTML = "";
            panel[i]=16;
            vacant = i;
        }else{
            tile.innerHTML = ""+num;
            panel[i]=num;
        }
        /*
        document.getElementById(div_no).innerHTML = (num==16) ? "" : num;
        panel[i] = (num==16) ? "" : num;
        if(num==16) vacant = i;*/
    }
}

//panel[0]をクリックしたときはindex=0
//panel[15]をクリックしたときはindex=15
//indexはpanel[index]


//パネルをクリックしたときの挙動
//1. どのパネルがクリックされたか判定し、そのパネルの数値を保存
/*
function panel_click(obj){
    let get_div=document.getElementsByClassName("add_div");
    //パネル要素の配列を取得

    for(var i=0;i<get_div.length;i++){
        //どのパネルがクリックされたか調べる
        if(obj==get_div[i]){
            break;
        }
    }

    clicked_div_no="no"+i;
    index=i;//クリックされたパネルの保存
    panel_click_check();
}*/

function panel_click(obj){
    // パネルのIDからインデックス取得
    let id = obj.id; // 例: "no5"
    index = parseInt(id.replace("no","")) - 1;
    panel_click_check();
}

//2. クリックされたパネルが移動できるか判定
function panel_click_check(){
    let agari=1;//クリア判定用変数 1=クリア 0=未クリア

    if (index==vacant-4){//空白の上の数字をクリック
        change_panel();
    }else if(index==vacant+4){//空白の下の数字をクリック
        change_panel();
    }else if(index==vacant-1 && vacant%4!=0){//空白の左の数字をクリック
        change_panel();
    }else if(index==vacant+1 && index%4!=0){//空白の右の数字をクリック
        change_panel();
    }

    for (var i=0;i<15;i++){
        if(panel[i]!=i+1){
            agari=0;
            break;
        }
    }

    if(agari==1){
        alert("クリア~~!!");
    }
}
//3. クリックされたパネルと空白部分を入れ替える
function change_panel(){
    panel[vacant]=panel[index];//空白パネルにクリックされたパネルの数値をセット
    let change_no="no"+(vacant+1);
    document.getElementById(change_no).innerHTML=panel[vacant];//空白パネルにクリックされたパネルの数値を表示

    let change_vacant="no"+(index+1);//クリックにより移動した元のパネル
    document.getElementById(change_vacant).innerHTML="";//元のパネルを空白にする

    panel[index]="";
    vacant=index;//空白部分のインデックス位置を更新
}
