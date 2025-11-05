

function fun1(n) {
    for(let i=1;i<=n;i++){
        for(let j=1;j<=i;j++){
            document.write("*");
        }
        document.write("<br>");
    }
    
}







var x=Number(window.prompt("لطفا یک عدد وارد کنید ؟"));
fun1(x);