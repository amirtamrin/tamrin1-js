
function fun1() {
    count=0;
    for(let i=0;i<=100;i++){
        n3=i%3;
        n7=i%7;
        if(n3!==0 && n7!==0){
            count++;
        }
    }
    window.alert(" تعداد اعدادی بین 0 تا 100 که بهه 3 یا 7 بخش پیر نیستند" +"  "+count);
}


fun1();


