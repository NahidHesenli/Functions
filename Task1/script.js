function edters(a){
    let s=0
    while(a>0){
        s=s*10+a%10
        a=parseInt(a/10)
    }
    return s
}
let eded=+prompt("Tersini tapmaq istediyiniz ededi daxil edin:")
alert(`Daxil etdiyiniz ededin tersi ${edters(eded)}`)