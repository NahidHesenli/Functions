function cemle(a){
    s=0
    for(let i=1;i<=a;i++){
        if(i%2===0){
            s=s+i
        }
    }
    return s
}
let eded=+prompt("Ededi daxil edin:")
alert(`1 den daxil etdiyiniz edede qeder olan cut ededlerin cemi ${cemle(eded)}`)