function necereq(a){
    let s=0
    while(a>0){
        s++
        a=parseInt(a/10)
    }
    return s
}
let eded=+prompt("Reqemleri sayini tapmaq istediyiniz ededi daxil edin:")
alert(`Daxil etdiyiniz ededin reqemleri sayi ${necereq(eded)}`)