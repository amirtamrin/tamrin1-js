


function sum(n) {
    s=0
    for (let  i= 0; i<=n;i++) {
        s=s+i;
    }
    return s;
}





var x=window.prompt("لطفا یک عدد را وارد کنید؟");
window.alert("جمع اعداد:" + sum(x));